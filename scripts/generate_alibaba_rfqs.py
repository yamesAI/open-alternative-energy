#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Export Alibaba Master Sourcing BOM CSV and Bilingual English/Chinese RFQ Templates from src/sourcingData.ts."""

from __future__ import annotations

import csv
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC_TS = ROOT / "src" / "sourcingData.ts"
OUT_DIR = ROOT / "sourcing-exports"


def parse_parts() -> list[dict]:
    text = SRC_TS.read_text(encoding="utf-8")
    blocks = re.findall(r"\{\s*partId:\s*'([^']+)'(.*?)\n  \},", text, flags=re.S)
    parts: list[dict] = []
    for pid, body in blocks:
        def grab(field: str) -> str:
            m = re.search(rf"{field}:\s*'([^']*)'", body)
            return m.group(1) if m else ""

        def grab_num(field: str) -> float:
            m = re.search(rf"{field}:\s*([0-9.]+)", body)
            return float(m.group(1)) if m else 0.0

        skus_m = re.search(r"usedInSkus:\s*\[(.*?)\]", body, flags=re.S)
        skus = re.findall(r"'([^']+)'", skus_m.group(1)) if skus_m else []

        query = grab("alibabaSearchQuery")
        from urllib.parse import quote_plus
        url = f"https://www.alibaba.com/trade/search?SearchText={quote_plus(query)}"
        parts.append({
            "partId": pid,
            "name": grab("name"),
            "chineseSpec": grab("chineseSpec"),
            "usedInSkus": ", ".join(skus),
            "risk": grab("risk"),
            "recommendedChannel": grab("recommendedChannel"),
            "verifiedPartRef": grab("verifiedPartRef"),
            "alibabaSearchUrl": url,
            "p25": grab_num("priceQty25Usd"),
            "p100": grab_num("priceQty100Usd"),
            "p500": grab_num("priceQty500Usd"),
            "p1000": grab_num("priceQty1000Usd"),
            "weight_g": int(grab_num("weightGrams")),
            "hsCode": grab("hsCode"),
            "qcCheckNote": grab("qcCheckNote"),
        })
    return parts


def main() -> int:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    parts = parse_parts()

    qty_matrix = {
        "MCU-ESP32-DEV": "BRAIN:1, M1:1, M2:1, M3:1, M4:1, M5:1, BIOHUB:1, COLD:1, WATER:1, 6IN1:3",
        "MCU-PICO2": "BRAIN:1, 6IN1:2",
        "MCU-ESP32S3-CAM": "M6:1, 6IN1:1",
        "SENS-SCD41": "M4:1, 6IN1:1",
        "SENS-SHT40-IP67": "M1:2, M2:1, BIOHUB:1, 6IN1:3",
        "SENS-BME280": "M4:1, 6IN1:1",
        "SENS-KTYPE-MAX6675": "M3:1, 6IN1:1",
        "SENS-DS18B20-WP": "M3:1, COLD:2, 6IN1:1",
        "SENS-JSN-SR04T": "M5:1, 6IN1:1",
        "RF-SX1262-LORA": "M5:1, 6IN1:1",
        "SENS-BH1750-LEAF": "M2:1, 6IN1:1",
        "SENS-SOIL-CAP-WP": "BIOHUB:2",
        "SENS-INMP441-MEMS": "BIOHUB:1",
        "SENS-INA219-HALL": "WATER:1",
        "DISP-OLED-096": "BRAIN:1, M1:1, M2:1, M3:1, M4:1, COLD:1, 6IN1:3",
        "PWR-MOSFET-15A": "BRAIN:2, M1:1, M2:2, M3:1, BIOHUB:1, COLD:1, WATER:1, 6IN1:4",
        "PWR-BUCK-FUSE-WAGO": "All 11 electronics SKUs:1 (6IN1:3)",
        "ACT-SOLENOID-NC": "M2:1, BIOHUB:1, WATER:1, 6IN1:1",
        "ACT-FANS-SERVO": "M1:1 set (2 fans+1 servo), 6IN1:1 set",
        "ACT-MIST-NOZZLES": "M2:1 set (6 nozzles+filter), 6IN1:1 set",
        "SAFE-FENCE-CLAMP": "M5:1, 6IN1:1",
        "SAFE-COLIFORM-VIALS": "WATER:1 pack (2 vials)",
        "MECH-IP65-PETG": "M2:1, M4:1, M6:1, BIOHUB:1, 6IN1:3",
        "PRINT-POSTER-DECK": "POSTERS-14:14-sheet deck | Kits:2-sheet kit insert | 6IN1:14-sheet deck",
    }

    csv_path = OUT_DIR / "alibaba_master_bom.csv"
    with csv_path.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow([
            "Part ID", "English Specification", "Chinese Factory Spec (中文规格)",
            "Qty-Per-SKU Matrix", "Used In SKUs", "Sourcing Tier", "Recommended Channel", "Verified MPN / LCSC Ref",
            "Est USD @25", "Est USD @100", "Est USD @500", "Est USD @1000",
            "Weight (g)", "HS Code", "Incoming QC Verification Rule", "Alibaba Search URL",
        ])
        for p in parts:
            w.writerow([
                p["partId"], p["name"], p["chineseSpec"], qty_matrix.get(p["partId"], "1/kit"), p["usedInSkus"], p["risk"],
                p["recommendedChannel"], p["verifiedPartRef"],
                f"{p['p25']:.2f}", f"{p['p100']:.2f}", f"{p['p500']:.2f}", f"{p['p1000']:.2f}",
                p["weight_g"], p["hsCode"], p["qcCheckNote"], p["alibabaSearchUrl"],
            ])

    rfq_path = OUT_DIR / "alibaba_rfq_templates.md"
    rfq_text = f"""# Copy-Paste Alibaba Trade Assurance RFQs & Shenzhen 3PL Kitting Briefs

> **Rule #1:** Always transact inside **Alibaba Trade Assurance** (never off-platform Western Union / personal wire).
> **Rule #2:** NEVER source `SCD41-D-R2` or `SHT40-AD1B-R2` from unverified generic sellers — buy genuine reels/modules via **LCSC** (`C3659294` / `C2909890`), **DigiKey**, or authorized Sensirion distributors and ship domestically inside Shenzhen (`$1-$3`, 1-2 days) to your kitting partner!

---

## RFQ 1 — Shenzhen Turnkey Kitting, Flashing & Dropship Fulfillment Brief (Elecrow / NextSmartShip / Seeed)

**Subject:** RFQ: Turnkey Kitting, USB Firmware Flashing & Global DDP Dropshipping (11 Zero-Lithium ESP32 Kits, Initial 50–100 Units)

Hello Team,

We are launching **OpenSourceAlternativeEnergy** (11 open-source solar/agriculture ESP32 & Pico 2 educational kits, **ZERO lithium batteries shipped** — non-hazmat worldwide).

We need a Shenzhen partner to:
1. **Receive & consolidate** our LCSC genuine sensor parcels + Alibaba verified component cartons domestically in Shenzhen.
2. **Flash & verify** pre-compiled firmware (`v1.1.0`) onto ESP32-WROOM-32E and ESP32-S3-CAM boards using our automated Python script (`scripts/bulk_flash_qc.py` — 30 seconds/board, outputs pass/fail CSV).
3. **Kit & label** each SKU into anti-static inner bags + recycled kraft shipping mailer with our laminated instruction poster + SKU barcode sticker.
4. **Fulfill two channels:**
   - **Dropshipping (1-by-1 orders):** API/CSV sync from Stripe/Shopify/Tindie/Lectronz → ship worldwide via **YunExpress / 4PX DDP (EU IOSS supported)** in 6–10 days.
   - **Bulk B2B cartons (25–500 kits):** Consolidated Air DDP or Sea DDP pallet/carton shipments to universities, schools, and NGOs.

Please quote:
- Per-unit kitting + firmware flashing fee (at 50 / 250 / 1,000 units)
- Monthly bin storage fee in Shenzhen
- Sample YunExpress/4PX DDP rate for a **500 g** and **800 g** non-battery parcel to US, UK, DE, CA, AU

Attached: `alibaba_master_bom.csv` ({len(parts)} components).

---

## RFQ 2 — Verified Alibaba Electronics Modules (ESP32, OLED, MOSFET, Buck, Ultrasonic, Thermocouple)

**Subject:** Trade Assurance RFQ — Pre-Certified ESP32-WROOM-32E, 15A Dual-MOSFET (AOD4184), JSN-SR04T V3.0 & MAX6675 (Qty 50 / 250 / 1000)

Hello [Supplier Name],

Please quote **EXW Shenzhen** (for domestic delivery to our Shenzhen kitting warehouse) under **Alibaba Trade Assurance** for:
1. **ESP32-WROOM-32E-N4 DevKitC USB-C** — Original Espressif FCC/CE shielded module ONLY (NO recycled chips). Qty: 100 / 500 / 1000.
2. **0.96" I2C OLED SSD1306 (0x3C)** — Pre-soldered 4-pin header. Qty: 100 / 500 / 1000.
3. **12 V 15 A Dual-MOSFET Trigger Board (AOD4184)** — Must fully saturate at **3.3 V GPIO logic**. Include 1N5408 flyback diodes. Qty: 100 / 500 / 1000.
4. **12 V→5 V 3 A Waterproof Buck + 10 A Inline Blade Fuse + PCT-413 Lever Connectors**. Qty: 100 / 500 / 1000.
5. **JSN-SR04T V3.0 Waterproof Ultrasonic Module (3.3 V-safe)** + **MAX6675 + 1 m 800 °C SS304 K-Type Probe**. Qty: 50 / 250 / 500.

**Mandatory Requirements:**
- 2-piece Golden Sample check before bulk payment.
- 30% deposit / 70% after pre-shipment photo & video QC verification inside Alibaba Trade Assurance.
- Please reply with lead time, unit price per tier, and module datasheet / FCC ID.

---

## RFQ 3 — Zhejiang / Ningbo 12 V Water Solenoids & Irrigation Mist Nozzles

**Subject:** Trade Assurance RFQ — 12 V DC Normally-Closed (NC) 1/2" Food-Grade Water Solenoid + 0.2 mm Anti-Drip Brass Mist Nozzles

Hello [Factory Name],

Please quote **EXW / Domestic Delivery to Shenzhen Warehouse** for:
1. **12 V DC Normally-Closed (NC) 1/2" (G1/2 / NPT) Food-Grade Nylon or Lead-Free Brass Water Solenoid Valve** — MUST be **fail-closed when unpowered** (0.02–0.8 MPa). Qty: 50 / 250 / 1000.
2. **0.2 mm Brass Anti-Drip Mist Nozzle (with internal Viton O-ring & spring check valve)** + **120-mesh stainless inline filter**. Qty: 300 / 1500 / 6000 nozzles.

Please confirm: coil resistance at 12 V DC, food-grade wetted material certificate (RoHS / LFGB / NSF-61 if available), sample fee, and production lead time.

---

## RFQ 4 — Shenzhen Waterproof Laminated 14-Poster Workshop Deck & Kraft Packaging

**Subject:** RFQ — Custom 14-Sheet Waterproof Matte-Laminated A3/Tabloid Poster Deck + Trilingual Pocket Cards (Qty 100 / 500 / 2000)

Hello [Print Factory Name],

We need print-ready production for our open-source hardware instruction deck (`OSAE-POSTERS-14`):
- **14 sheets double-sided CMYK**, A3 (297 × 420 mm) or US Tabloid (11" × 17"), **300 gsm art paper with heavy waterproof matte thermal lamination (tear-resistant, oil/water wipeable)**.
- **1× Trilingual EN/ES/FR Shopkeeper Card Ring** (12 laminated A6 cards punched with stainless wire ring).
- **1× Recycled rigid kraft stay-flat mailer** (~420 g total parcel weight) with SKU barcode sticker `OSAE-POSTERS-14`.

Please quote unit cost at **100 / 500 / 2,000 sets**, digital press proof cost, and domestic delivery to our Shenzhen 3PL warehouse.
"""
    rfq_path.write_text(rfq_text, encoding="utf-8")
    print(f"Exported {len(parts)} parts to {csv_path} and 4 copy-paste RFQs to {rfq_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
