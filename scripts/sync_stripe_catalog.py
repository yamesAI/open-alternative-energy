#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Idempotent Stripe Product, Price & Payment Link sync for OpenSourceAlternativeEnergy kits.

Safety Guardrails:
- Works zero-dependency using Python stdlib + $STRIPE_SECRET_KEY.
- Automatically detects TEST (sk_test_) vs LIVE (sk_live_) mode.
- Refuses to touch a LIVE Stripe account unless --confirm-live is explicitly passed.
- Never prints or logs any part of $STRIPE_SECRET_KEY.
"""

from __future__ import annotations

import argparse
import base64
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CATALOG_TS = ROOT / "src" / "shopCatalog.ts"
OUT_JSON = ROOT / "src" / "stripeLinks.json"
API_BASE = "https://api.stripe.com/v1"


def parse_catalog_skus() -> list[dict]:
    """Extract SKU metadata directly from src/shopCatalog.ts so one file stays canonical."""
    text = CATALOG_TS.read_text(encoding="utf-8")
    blocks = re.findall(r"\{\s*sku:\s*'([^']+)'(.*?)\n  \},", text, flags=re.S)
    skus: list[dict] = []
    for sku_code, body in blocks:
        name_m = re.search(r"name:\s*'([^']+)'", body)
        tag_m = re.search(r"shortTagline:\s*'([^']+)'", body)
        img_m = re.search(r"image:\s*'([^']+)'", body)
        retail_m = re.search(r"retailUsd:\s*(\d+)", body)
        ngo_m = re.search(r"netToNgoUsd:\s*(\d+)", body)
        if not (name_m and retail_m and ngo_m):
            continue
        img_rel = img_m.group(1).lstrip("./") if img_m else "images/agro-3-modules-overview.jpg"
        skus.append({
            "sku": sku_code,
            "name": name_m.group(1),
            "description": tag_m.group(1) if tag_m else "",
            "image_url": f"https://open-alternative-energy.yamesai.workers.dev/{img_rel}",
            "retail_usd": int(retail_m.group(1)),
            "net_to_ngo_usd": int(ngo_m.group(1)),
        })
    return skus


def stripe_request(key: str, method: str, path: str, form: dict | None = None) -> dict:
    url = f"{API_BASE}{path}"
    auth = base64.b64encode(f"{key}:".encode("utf-8")).decode("ascii")
    data = urllib.parse.urlencode(form, doseq=True).encode("utf-8") if form else None
    req = urllib.request.Request(
        url,
        data=data,
        method=method,
        headers={
            "Authorization": f"Basic {auth}",
            "Content-Type": "application/x-www-form-urlencoded",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        err = e.read().decode("utf-8", "replace")
        raise RuntimeError(f"Stripe {method} {path} failed ({e.code}): {err[:300]}") from e


def main() -> int:
    parser = argparse.ArgumentParser(description="Sync OSAE kit catalog to Stripe Payment Links.")
    parser.add_argument("--confirm-live", action="store_true", help="Required when $STRIPE_SECRET_KEY is sk_live_")
    args = parser.parse_args()

    key = os.environ.get("STRIPE_SECRET_KEY", "").strip()
    if not key:
        print("ERROR: STRIPE_SECRET_KEY is not set.")
        return 1

    if key.startswith("sk_live_"):
        mode = "live"
        if not args.confirm_live:
            print("REFUSED: STRIPE_SECRET_KEY is LIVE mode. Pass --confirm-live only after PBC & insurance launch.")
            return 2
    elif key.startswith("sk_test_"):
        mode = "test"
    else:
        print("ERROR: Unrecognized STRIPE_SECRET_KEY format (expected sk_test_ or sk_live_).")
        return 1

    skus = parse_catalog_skus()
    print(f"Syncing {len(skus)} SKUs to Stripe ({mode.upper()} mode)...")

    existing_products = stripe_request(key, "GET", "/products?limit=100").get("data", [])
    by_sku_prod = {p.get("metadata", {}).get("osae_sku"): p for p in existing_products if p.get("active")}

    existing_links = stripe_request(key, "GET", "/payment_links?limit=100").get("data", [])
    by_sku_link = {l.get("metadata", {}).get("osae_sku"): l for l in existing_links if l.get("active")}

    out_links: dict[str, dict] = {}
    for item in skus:
        sku = item["sku"]
        prod = by_sku_prod.get(sku)
        if not prod:
            prod = stripe_request(
                key,
                "POST",
                "/products",
                {
                    "name": item["name"],
                    "description": f"{item['description']} | 100% Net Proceeds (${item['net_to_ngo_usd']}/unit est.) -> 501(c)(3) NGO. Open-source maker kit (zero lithium battery shipped).",
                    "images[0]": item["image_url"],
                    "metadata[osae_sku]": sku,
                    "metadata[net_to_ngo_usd]": str(item["net_to_ngo_usd"]),
                },
            )
            print(f"  + Created product {sku}: {prod['id']}")
        else:
            print(f"  = Reusing product {sku}: {prod['id']}")

        link = by_sku_link.get(sku)
        if not link:
            price = stripe_request(
                key,
                "POST",
                "/prices",
                {
                    "product": prod["id"],
                    "unit_amount": str(item["retail_usd"] * 100),
                    "currency": "usd",
                    "metadata[osae_sku]": sku,
                },
            )
            link = stripe_request(
                key,
                "POST",
                "/payment_links",
                {
                    "line_items[0][price]": price["id"],
                    "line_items[0][quantity]": "1",
                    "line_items[0][adjustable_quantity][enabled]": "true",
                    "line_items[0][adjustable_quantity][minimum]": "1",
                    "line_items[0][adjustable_quantity][maximum]": "25",
                    "shipping_address_collection[allowed_countries][0]": "US",
                    "shipping_address_collection[allowed_countries][1]": "CA",
                    "shipping_address_collection[allowed_countries][2]": "GB",
                    "shipping_address_collection[allowed_countries][3]": "DE",
                    "shipping_address_collection[allowed_countries][4]": "FR",
                    "shipping_address_collection[allowed_countries][5]": "ES",
                    "shipping_address_collection[allowed_countries][6]": "AU",
                    "shipping_address_collection[allowed_countries][7]": "MX",
                    "after_completion[type]": "redirect",
                    "after_completion[redirect][url]": "https://open-alternative-energy.yamesai.workers.dev/shop?order=thanks",
                    "metadata[osae_sku]": sku,
                },
            )
            print(f"  + Created Payment Link {sku}: {link['url']}")
        else:
            print(f"  = Reusing Payment Link {sku}: {link['url']}")

        out_links[sku] = {
            "productId": prod["id"],
            "paymentLinkUrl": link["url"],
            "retailUsd": item["retail_usd"],
        }

    sponsor_tiers = [
        ("SPONSOR-35", "Sponsor 1 Rural Open-Source Brain Kit + Waterproof Shopkeeper Cards ($35)", 35),
        ("SPONSOR-145", "Sponsor 1 Local 12V Solar Panel + LiFePO4 Battery Stipend ($145)", 145),
        ("SPONSOR-250", "Sponsor 1 Village Spare-Parts & Coliform Water-Lab Safety Bank ($250)", 250),
        ("SPONSOR-1200", "Sponsor 1 Full Community Solar Crop/Seed Dryer Build (10-15 Families) ($1,200)", 1200),
    ]
    sponsor_links: dict[str, dict] = {}
    for code, title, amt in sponsor_tiers:
        prod = by_sku_prod.get(code)
        if not prod:
            prod = stripe_request(
                key,
                "POST",
                "/products",
                {
                    "name": title,
                    "description": "TEST MODE SANDBOX — OpenSourceAlternativeEnergy Field Deployment Micro-Sponsor Tier (zero live charges until 501(c)(3)/fiscal sponsor activates).",
                    "metadata[osae_sku]": code,
                },
            )
            print(f"  + Created sponsor tier {code}: {prod['id']}")
        else:
            print(f"  = Reusing sponsor tier {code}: {prod['id']}")

        link = by_sku_link.get(code)
        if not link:
            price = stripe_request(
                key,
                "POST",
                "/prices",
                {
                    "product": prod["id"],
                    "unit_amount": str(amt * 100),
                    "currency": "usd",
                    "metadata[osae_sku]": code,
                },
            )
            link = stripe_request(
                key,
                "POST",
                "/payment_links",
                {
                    "line_items[0][price]": price["id"],
                    "line_items[0][quantity]": "1",
                    "after_completion[type]": "redirect",
                    "after_completion[redirect][url]": "https://open-alternative-energy.yamesai.workers.dev/deploy?sponsor=thanks",
                    "metadata[osae_sku]": code,
                },
            )
            print(f"  + Created Sponsor Link {code}: {link['url']}")
        else:
            print(f"  = Reusing Sponsor Link {code}: {link['url']}")

        sponsor_links[code] = {
            "productId": prod["id"],
            "paymentLinkUrl": link["url"],
            "amountUsd": amt,
        }

    payload = {
        "mode": mode,
        "generatedFrom": "scripts/sync_stripe_catalog.py",
        "note": "TEST mode sandbox links — zero real card charges. Re-run with sk_live_ + --confirm-live when PBC launches."
        if mode == "test"
        else "LIVE Stripe checkout links.",
        "links": out_links,
        "sponsorLinks": sponsor_links,
    }
    OUT_JSON.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")
    print(f"Saved {len(out_links)} SKU links + {len(sponsor_links)} sponsor links ({mode.upper()}) to {OUT_JSON}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
