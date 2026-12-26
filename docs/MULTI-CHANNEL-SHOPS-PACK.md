# Multi-Channel Shop Launch & Wholesale Playbook (OpenSourceAlternativeEnergy)

> **Mission Structure:** Every blueprint, firmware binary, simulator, and Shopkeeper Card remains **100% free MIT forever**. Commercial kit sales run through a **ring-fenced Public Benefit Corporation (PBC) / LLC subsidiary** with product-liability insurance, donating **100% of net profits** to the independent **501(c)(3) NGO** (preventing Unrelated Business Income Tax / UBIT and insulating NGO charitable assets).

---

## 1. Complete 11-SKU Catalog & Unit Economics (Zero Lithium Hazmat)

Every single-unit Wave 1 kit below ships **without lithium batteries or mains AC parts** (avoiding UN3480/UN3481 air-freight hazmat restrictions and keeping safety risk low) and is priced **≤ $129 USD (< €150)** so **Lectronz EU IOSS** automatically collects European VAT at checkout with zero customs surprise fees.

| SKU | Product | Retail | Parts (COGS) | QA/Ins Reserve | Fees/Pack | **Net → 501(c)(3) NGO** | NGO % | Weight | HS Code | EU IOSS | Target Shops |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | :---: | --- |
| `OSAE-POSTERS-14` | Laminated 14-Poster Workshop Deck + EN/ES/FR Shopkeeper Book | **$29** | $9 | $2 | $5 | **$13** | 44.8% | 420 g | `4911.99.80` | Yes | Direct, Etsy, B2B/PO |
| `OSAE-BRAIN-01` | OSAE Universal Brain & Sensor Dev Pack (ESP32 + Pico 2) | **$59** | $22 | $8 | $7 | **$22** | 37.3% | 340 g | `8543.70.98` | Yes | Direct, Tindie, Lectronz, Etsy |
| `OSAE-AGRO-M1` | Solar Crop, Coffee, Cacao & Seed Dryer Controller Kit | **$89** | $36 | $10 | $10 | **$33** | 37.1% | 760 g | `9032.89.60` | Yes | Direct, Tindie, Lectronz, Etsy |
| `OSAE-AGRO-M2` | Agroforestry Tree Nursery VPD Mist Controller Kit | **$109** | $46 | $12 | $11 | **$40** | 36.7% | 820 g | `9032.89.60` | Yes | Direct, Tindie, Lectronz, Etsy |
| `OSAE-AGRO-M3` | Compost ASP Blower & Kon-Tiki Biochar Thermal Monitor Kit | **$95** | $39 | $11 | $10 | **$35** | 36.8% | 540 g | `9025.80.10` | Yes | Direct, Tindie, Lectronz, Etsy |
| `OSAE-AGRO-M4` | Open FluxBox Soil CO₂ Respiration & Infiltration Lab Kit | **$129** | $58 | $14 | $12 | **$45** | 34.9% | 460 g | `9027.10.20` | Yes | Direct, Tindie, Lectronz, GroupGets |
| `OSAE-AGRO-M5` | Silvopasture Non-Contact Fence & Water-Trough Guardian Kit | **$99** | $41 | $11 | $10 | **$37** | 37.4% | 590 g | `9030.33.38` | Yes | Direct, Tindie, Lectronz |
| `OSAE-AGRO-M6` | Zero-Pesticide Solar Pheromone IPM Camera Trap Kit | **$85** | $34 | $10 | $9 | **$32** | 37.6% | 390 g | `8525.89.30` | Yes | Direct, Tindie, Lectronz, Etsy |
| `OSAE-BIOHUB-03` | Kit 03 Permaculture & Biodiversity Hub 12 V Starter Box | **$89** | $38 | $11 | $10 | **$30** | 33.7% | 790 g | `9032.89.60` | Yes | Direct, Tindie, Lectronz, Etsy |
| `OSAE-WATER-05` | Kit 05 Rainwater UV-C Controller, NC Valve & Coliform Test Pack | **$119** | $49 | $15 | $12 | **$43** | 36.1% | 840 g | `9032.89.60` | Yes | Direct, Tindie, Lectronz |
| `OSAE-COOP-6IN1` | Complete 6-in-1 Regenerative Farm & School Workshop Bundle | **$495** | $215 | $55 | $35 | **$190** | 38.4% | 3450 g | `9023.00.00` | B2B | Direct, B2B/PO |

---

## 2. Channel-by-Channel Strategy & Ready-to-Upload Exports

All exports are auto-generated from the single source of truth `src/shopCatalog.ts` via `python3 scripts/export_shop_csvs.py`:

| Channel | Export / Tool | Fee Structure (Est.) | Why It Matters |
| --- | --- | --- | --- |
| **1. Direct `/shop` (Stripe Payment Links)** | `scripts/sync_stripe_catalog.py` → `src/stripeLinks.json` | ~2.9% + $0.30 | Highest NGO net margin (34–45%); 11 real **Stripe Test Mode** Payment Links already provisioned & wired on `/shop`. Flip to live with `sk_live_` + `--confirm-live` only after PBC & insurance activate. |
| **2. Etsy (Day-1 Cashflow Engine)** | `shop-exports/etsy_listings.csv` | 6.5% transaction + $0.20 listing + ~3% processing | Largest organic search volume for permaculture, homesteading, seed saving, and STEM gifts. Start on **Day 1** with `OSAE-POSTERS-14` ($29 laminated poster deck) — zero electronics regulation, zero customs friction, self-funds first 50-unit electronics batch. |
| **3. Tindie (US & Global Maker Buyers)** | `shop-exports/tindie_lectronz_listings.md` | ~5% marketplace + Stripe/PayPal fees | Purpose-built for curated ESP32 / Pico 2 open-hardware kits; supports **OSHWA Open Source Hardware Certification** badge for organic discovery. |
| **4. Lectronz (EU / International IOSS)** | `shop-exports/tindie_lectronz_listings.md` | ~5–7% + IOSS handling | Built-in **EU IOSS** collects VAT at checkout for orders **< €150** (all 10 single-unit OSAE kits qualify!) and includes standard *"Laboratory / Maker Kit – Not a consumer product"* disclosure. |
| **5. GroupGets (Bulk Sensor Group Buys)** | `shop-exports/tindie_lectronz_listings.md` | Campaign / fulfillment fee | Does **not** require a custom PCB — ideal for running a 50–100 unit group buy of **`OSAE-AGRO-M4` Open FluxBox** (genuine Sensirion `SCD41` CO₂ sensor) to cut COGS by ~25% and open a bridge toward DigiKey distribution. |
| **6. Shopify (Optional Mirror)** | `shop-exports/shopify_products.csv` | Plan + ~2.9% | Ready for 1-click bulk CSV import (`Status: draft`) if you later add multi-currency retail or wholesale portal plugins. |
| **7. Wave 2: Crowd Supply → Mouser** | Custom KiCad PCB roadmap | 12% + 3.75% + item fee | Crowd Supply rejects >75% of applicants and **requires an original custom PCB**. Use Wave 1 cashflow from Direct/Etsy/Tindie/Lectronz to design a 1-board open KiCad **"OSAE AgroBrain Carrier PCB"** (ESP32-S3 + dual 15 A MOSFETs + 1N5408 flyback + opto-isolated fence input + Qwiic/I2C headers + 10 A fuse holder), certify it OSHWA, and launch Wave 2 on Crowd Supply → Mouser Electronics. |

---

## 3. Day 1 → Day 30 Operational Launch Calendar

### Days 1–5: Zero-Regulation Launch & Legal Shield
1. Incorporate ring-fenced PBC / LLC subsidiary (separate EIN & bank account from 501(c)(3) NGO) and bind Commercial General Liability + Product Liability coverage ($1M/$2M aggregate) covering low-voltage educational electronics kits.
2. Print initial 100-set run of **`OSAE-POSTERS-14`** (laminated waterproof A3/Tabloid 14-poster deck + trilingual EN/ES/FR Shopkeeper Cards; ~$9/unit COGS).
3. Publish `OSAE-POSTERS-14` on **Etsy** (`shop-exports/etsy_listings.csv`) and **Direct `/shop`** to start zero-regulation cashflow immediately.

### Days 6–15: Bench-Tested Batch #1 (25–50 Units) on Tindie & Lectronz
1. Source pre-certified `ESP32-WROOM-32` / `ESP32-S3` modules, `Raspberry Pi Pico 2`, IP67 `SHT40` probes, genuine Sensirion `SCD41`, and 12 V NC solenoids from authorized distributors (DigiKey / Mouser / LCSC).
2. Flash every controller with released GitHub Actions firmware (`v1.1.0`) and run a 2-minute automated serial self-test before bagging.
3. Open **Tindie** (US/global) and **Lectronz** (EU IOSS) stores using `shop-exports/tindie_lectronz_listings.md`. Start with top 4 highest-demand SKUs: `OSAE-BRAIN-01`, `OSAE-AGRO-M1` (Solar Dryer), `OSAE-AGRO-M2` (Tree Nursery Mist), and `OSAE-BIOHUB-03`.
4. Submit OSHWA self-certification (`certification.oshwa.org`) for the open hardware repositories to unlock the OSHWA browse filter on Tindie.

### Days 16–30: GroupGets Campaign, Institutional B2B & Live Stripe Flip
1. Launch **`OSAE-AGRO-M4` Open FluxBox** batch campaign on **GroupGets** (50-unit MOQ to lock wholesale Sensirion `SCD41` pricing).
2. Send the wholesale outreach email below to 30 Permaculture Design Course (PDC) institutes, university agroecology labs, agricultural extension offices, and Rotary clubs offering **`OSAE-COOP-6IN1`** ($495 workshop bundle) via the `/shop` PO Quote Generator.
3. When PBC banking & insurance are active, swap `$STRIPE_SECRET_KEY` to `sk_live_...`, run `python3 scripts/sync_stripe_catalog.py --confirm-live`, rebuild, and deploy `/shop` to go live with real checkout links!

---

## 4. Compliance, Shipping & Safety Checklist (Non-Negotiable)

- **Zero Lithium Batteries Shipped:** Never pack Li-ion or LiFePO4 cells in kits. Buyers source local 12 V batteries via included EN/ES/FR Shopkeeper Cards (eliminates UN3480/UN3481 air-freight hazmat fees and thermal-runaway liability).
- **Pre-Certified RF Modules Only:** Use FCC/CE/IC modular-certified `ESP32-WROOM-32`, `ESP32-S3-WROOM-1`, and `SX1262` modules; sell as **educational / evaluation / maker kits** (never claim UL, CE, FCC Part 15 Class B end-product, NSF-55, or USDA NOP certification).
- **Mandatory Product-Specific Disclaimers in Every Box:**
  - `OSAE-WATER-05`: Not NSF-55 certified; **mandatory Coliform/E. coli presence-absence test** (2 vials included) before human consumption.
  - `OSAE-AGRO-M3`: Biochar Kon-Tiki kiln is **outdoor-only** with flame-curtain clearance and water quench ready.
  - `OSAE-AGRO-M4`: Citizen-science educational soil respiration monitor (`verified: false`); **not** certified carbon-credit MRV.
  - `OSAE-AGRO-M5`: **Non-contact opto-isolated monitor ONLY**; monitors an existing IEC 60335-2-76 certified commercial energizer (never generates shock pulses).

---

## 5. Copy-Paste Wholesale Outreach Templates (Schools, PDCs, Co-ops & Rotary)

### Template A — Permaculture Design Courses (PDC) & University Agroecology Labs
> **Subject:** Free MIT 6-Module Agroecology Lab Simulator + $495 Hands-On Workshop Kit Bundle (100% Net Proceeds → 501(c)(3) NGO)
>
> Hi [Name],
>
> We built **OpenSourceAlternativeEnergy** — a 100% free, MIT-licensed open hardware ecosystem where one $5 ESP32/Pico 2 brain runs 6 high-impact regenerative farming modules (Solar Crop/Seed Dryer, Tree Nursery VPD Mist Controller, Compost/Biochar Thermal Logger, Open FluxBox Soil CO₂ Lab, Silvopasture Fence/Trough Guardian, and Zero-Pesticide Pheromone IPM Trap).
>
> Your students can test every module free in the browser right now: https://open-agroecology-modules.yamesai.workers.dev/
>
> If you’d like hands-on hardware for your next cohort without hunting 60 parts across 6 vendors, our **`OSAE-COOP-6IN1` Complete 6-in-1 Workshop Bundle ($495)** ships zero-lithium worldwide with 3 pre-flashed brains, all 6 sensor/actuator packs, and 14 waterproof laminated build posters — and **100% of net proceeds (~$190/bundle)** directly fund free rural community builds and Coliform water testing through our 501(c)(3) NGO.
>
> Generate an instant itemized PO quote here: https://open-alternative-energy.yamesai.workers.dev/shop
>
> Warm regards,
> [Your Name] · OpenSourceAlternativeEnergy

### Template B — Rotary Clubs & Rural Development NGOs
> **Subject:** Turnkey Clean Water, Solar Crop Drying & Tree Nursery Open-Hardware Kits (100% Free Blueprints + Wholesale Co-op Packs)
>
> Hello [Club / Program Director],
>
> Local communities shouldn’t be trapped by proprietary $2,000+ ag-tech subscriptions or unrepairable hardware. We publish free MIT-licensed blueprints, trilingual EN/ES/FR local "Show This to the Shopkeeper" cards, and 1-click browser firmware for 6 essential rural resilience kits (clean UV-C rainwater purification, solar cold rooms, solar crop dryers, agroforestry tree nurseries, electric farm carts, and e-bikes).
>
> Partner organizations can either build 100% locally for free OR order pre-tested zero-lithium controller packs (`OSAE-AGRO-M1`, `OSAE-WATER-05`, or `OSAE-COOP-6IN1`) via Purchase Order at https://open-alternative-energy.yamesai.workers.dev/shop — with 100% of net proceeds reinvested into community builds and water-safety test kits.
>
> Would you be open to a 10-minute demo of our live simulators for your next grant cycle?
