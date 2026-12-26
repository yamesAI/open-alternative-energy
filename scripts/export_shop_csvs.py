#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Export ready-to-upload Shopify CSV, Etsy CSV, and Tindie/Lectronz/GroupGets listings from src/shopCatalog.ts."""

from __future__ import annotations

import csv
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CATALOG_TS = ROOT / "src" / "shopCatalog.ts"
OUT_DIR = ROOT / "shop-exports"
BASE_URL = "https://open-alternative-energy.yamesai.workers.dev"


def parse_catalog() -> list[dict]:
    text = CATALOG_TS.read_text(encoding="utf-8")
    blocks = re.findall(r"\{\s*sku:\s*'([^']+)'(.*?)\n  \},", text, flags=re.S)
    items: list[dict] = []
    for sku, body in blocks:
        def grab(field: str, default: str = "") -> str:
            m = re.search(rf"{field}:\s*'([^']*)'", body)
            return m.group(1) if m else default

        def grab_int(field: str) -> int:
            m = re.search(rf"{field}:\s*(\d+)", body)
            return int(m.group(1)) if m else 0

        box_m = re.search(r"whatsInBox:\s*\[(.*?)\]", body, flags=re.S)
        box_items = re.findall(r"'([^']+)'", box_m.group(1)) if box_m else []

        shops_m = re.search(r"shops:\s*\[(.*?)\]", body, flags=re.S)
        shops = re.findall(r"'([^']+)'", shops_m.group(1)) if shops_m else []

        img_rel = grab("image", "images/agro-3-modules-overview.jpg").lstrip("./")
        items.append({
            "sku": sku,
            "name": grab("name"),
            "tagline": grab("shortTagline"),
            "wave": grab("wave"),
            "image_url": f"{BASE_URL}/{img_rel}",
            "sim_url": grab("simUrl"),
            "repo_url": grab("repoUrl"),
            "whats_in_box": box_items,
            "buy_locally": grab("buyLocallyNote"),
            "compliance": grab("complianceBadge"),
            "hs_code": grab("hsCode"),
            "weight_g": grab_int("weightGrams"),
            "retail_usd": grab_int("retailUsd"),
            "net_ngo_usd": grab_int("netToNgoUsd"),
            "shops": shops,
        })
    return items


def main() -> int:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    items = parse_catalog()

    # 1. Shopify Product Import CSV
    shopify_path = OUT_DIR / "shopify_products.csv"
    with shopify_path.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow([
            "Handle", "Title", "Body (HTML)", "Vendor", "Product Category", "Type", "Tags",
            "Published", "Variant SKU", "Variant Grams", "Variant Inventory Policy",
            "Variant Fulfillment Service", "Variant Price", "Variant Requires Shipping",
            "Variant Taxable", "Image Src", "SEO Title", "SEO Description", "Status",
        ])
        for it in items:
            handle = it["sku"].lower()
            bullets = "".join(f"<li>{b}</li>" for b in it["whats_in_box"])
            html = (
                f"<p><strong>{it['tagline']}</strong></p>"
                f"<h3>What's in the Box</h3><ul>{bullets}</ul>"
                f"<p><strong>Local Parts Note:</strong> {it['buy_locally']}</p>"
                f"<p><strong>100% Net Proceeds → 501(c)(3) NGO:</strong> Est. ${it['net_ngo_usd']} net per kit funds rural open-hardware builds &amp; water testing.</p>"
                f"<p><strong>Safety &amp; Maker-Kit Notice:</strong> {it['compliance']}. Open-source MIT plans &amp; simulator at {it['sim_url']}.</p>"
            )
            w.writerow([
                handle, it["name"], html, "OpenSourceAlternativeEnergy",
                "Electronics > Circuit Components > Educational Kits", "Open-Source Hardware Kit",
                "open-source, regenerative-agriculture, permaculture, agroforestry, solar, esp32, mit-license",
                "TRUE", it["sku"], it["weight_g"], "continue", "manual", f"{it['retail_usd']}.00",
                "TRUE", "TRUE", it["image_url"], f"{it['name']} | OpenSourceAlternativeEnergy",
                it["tagline"][:155], "draft",
            ])

    # 2. Etsy Listing Upload Sheet CSV
    etsy_path = OUT_DIR / "etsy_listings.csv"
    with etsy_path.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["SKU", "Title (<=140 chars)", "Price USD", "Weight g", "HS Code", "Tags (13 max)", "Description", "Primary Image URL"])
        for it in items:
            if "Etsy" not in it["shops"]:
                continue
            title = f"{it['name']} | Off-Grid Solar Permaculture & Agroecology DIY Kit"[:140]
            desc = (
                f"{it['tagline']}\n\nWHAT'S IN THE BOX:\n"
                + "\n".join(f"- {b}" for b in it["whats_in_box"])
                + f"\n\nWHY BUY FROM US:\n- 100% of net profits (~${it['net_ngo_usd']}/kit) go to our 501(c)(3) NGO mission.\n"
                + f"- Ships worldwide with ZERO lithium batteries (no hazmat delays).\n"
                + f"- Free interactive browser simulator: {it['sim_url']}\n"
                + f"- Local parts note: {it['buy_locally']}\n"
                + f"\nMAKER KIT NOTICE: {it['compliance']}. Educational open-source MIT kit."
            )
            tags = "permaculture kit,solar diy kit,regenerative farm,agroforestry,homestead gift,esp32 kit,off grid solar,garden sensor,open hardware,seed saving,compost monitor,stem kit,eco gift"
            w.writerow([it["sku"], title, it["retail_usd"], it["weight_g"], it["hs_code"], tags, desc, it["image_url"]])

    # 3. Tindie, Lectronz & GroupGets Copy-Paste Markdown Pack
    tl_path = OUT_DIR / "tindie_lectronz_listings.md"
    lines = [
        "# Copy-Paste Marketplace Listings: Tindie, Lectronz (EU IOSS) & GroupGets",
        "",
        "> Every single-unit Wave 1 kit below is priced **≤ $129 USD (< €150)** so **Lectronz IOSS** automatically collects EU VAT at checkout with zero customs surprises, and ships with **zero lithium batteries** (no UN3480 hazmat restrictions).",
        "",
    ]
    for it in items:
        if not any(s in it["shops"] for s in ("Tindie", "Lectronz", "GroupGets")):
            continue
        lines.extend([
            f"## `{it['sku']}` — {it['name']} (${it['retail_usd']} USD)",
            f"- **Target Shops:** {', '.join(it['shops'])} · **Weight:** `{it['weight_g']} g` · **HS Code:** `{it['hs_code']}`",
            f"- **Primary Photo:** `{it['image_url']}`",
            f"- **Live Simulator:** {it['sim_url']} · **MIT Repo:** {it['repo_url']}",
            "",
            "**Listing Description (Copy-Paste):**",
            f"> {it['tagline']}",
            ">",
            "> **What's Included:**",
            *[f"> - {b}" for b in it["whats_in_box"]],
            ">",
            f"> **What You Source Locally:** {it['buy_locally']}",
            f"> **100% Net Proceeds → 501(c)(3) NGO:** Estimated **${it['net_ngo_usd']} net per kit** funds rural open-hardware workshops and water testing.",
            f"> **Maker / Laboratory Kit Disclaimer:** ⚠️ {it['compliance']}. Open-source MIT hardware & firmware (no cloud lock-in, no subscriptions). Not a certified consumer appliance; follow `SAFETY.md`.",
            "",
            "---",
            "",
        ])
    tl_path.write_text("\n".join(lines), encoding="utf-8")
    print(f"Exported {len(items)} SKUs to {shopify_path}, {etsy_path}, and {tl_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
