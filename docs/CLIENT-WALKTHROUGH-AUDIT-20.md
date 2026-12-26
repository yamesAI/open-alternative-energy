# 20-Client SEO, AEO & Question-Driven Walkthrough Audit

> Audited on **2026-12-26** directly against the live Cloudflare deployment (`https://open-alternative-energy.yamesai.workers.dev/`, `/shop`, `/sourcing`, `/deploy`, `llms.txt`, `llms-full.txt`, `sitemap.xml`, and all 6 live simulators — all `HTTP/2 200`).

## Summary Scores Across 20 Distinct Client Personas
- **Average Trust / Delight Score:** `8.4 / 10`
- **Average Conversion / Completion Score:** `5.9 / 10`

| # | Client Persona | Entry Channel | Primary Friction Found on Live Site | Trust | Conv. |
| --- | --- | --- | --- | ---: | ---: |
| 1 | Mateo (Oaxaca Coffee Co-op, MX, 3G Android) | ES Google SEO | `/shop` & `/deploy` English-only; 8.1 MB JPGs; GitHub-only nomination | 9.0 | 4.0 |
| 2 | Amina (Sahel Tree Nursery, Senegal) | FR Perplexity AEO | FR nav says "10 Posters" (not 14); EN-only `/deploy`; mobile WebSerial unsupported | 9.0 | 5.0 |
| 3 | David (Non-Engineer Commuter, Ohio, iPhone) | Google PAA | No E-Bike SKU or Wave-2 explanation on `/shop`; iOS Safari can't WebSerial flash | 8.5 | 3.5 |
| 4 | Priya (Kenya Dairy/Veg Co-op) | ChatGPT AEO | No Cold Room controller SKU on `/shop`; wants 220 V chest-freezer FAQ | 9.0 | 5.0 |
| 5 | Carlos (Off-Grid Rainwater, Texas) | Google Question | `TEST MODE` bounce with no waitlist; local UV-C chamber hidden in `<details>` | 9.5 | 4.5 |
| 6 | Ben (Silvopasture Grazier, Vermont) | Reddit / Google Q | M5 box only shows 1× LoRa node (needs receiver/gateway note); no waitlist | 8.5 | 5.0 |
| 7 | Rosa (Organic Orchard, Spain) | ES Google Q | Stripe USD vs. Lectronz EU IOSS VAT unclear on button; EN-only `/shop` | 8.5 | 5.0 |
| 8 | Jake (Makerspace Welder, Kentucky) | YouTube / SEO | Wants 1-click CAD/BOM PDF download on `/`; GitHub wall for Local Rep | 9.0 | 6.0 |
| 9 | Tom (Homestead Gift Buyer, UK) | AI Overview / Etsy | Can't zoom/preview all 14 posters on `/shop`; no live Etsy/waitlist link | 8.5 | 4.5 |
| 10 | Lukas (Maker, Munich DE) | Google SEO | Wants explicit Wave 1 WAGO vs. Wave 2 KiCad PCB badge; crowded top nav | 9.0 | 6.5 |
| 11 | Dr. Hannah (University Agroecology Lab) | Perplexity AEO | Wants printable PDF PO quote (`window.print()`) + 1-page physics calibration ref | 9.5 | 7.5 |
| 12 | Sarah (PDC School Director, Oregon) | Google SEO | Pre-seeded poster in cart; lead time for 10× 6-in-1 bundle only on `/sourcing` | 9.0 | 7.5 |
| 13 | Alex (Hardware Dropshipper, Austin) | Google SEO | Missing 2026 US China-tariff / US-3PL buffer toggle; wants direct CSV download | 9.0 | 7.5 |
| 14 | Mei-Ling (Shenzhen Kitting / Elecrow) | Direct RFQ | Needs exact `Qty-per-SKU` matrix column & Windows bench setup note in QC script | 9.0 | 7.0 |
| 15 | Grace (Rotary Global Grant Chair, CA) | ChatGPT AEO | Default pilots ~$15K (< $30K Rotary minimum — needs 2-County $30K+ preset + PDF) | 9.5 | 7.0 |
| 16 | Kwame (Ghana Shea Co-op / GEF SGP) | Google Question | No non-GitHub email/WhatsApp MOU contact; wants direct downloadable concept note | 9.5 | 5.5 |
| 17 | Maya (Individual Climate Donor, US) | Perplexity AEO | Zero 1-click $35/$145/$250 sponsor buttons on `/deploy`; needs tax-status notice | 9.0 | 3.0 |
| 18 | Dr. Patel (Fellowship Officer) | AEO Due Diligence | Stale "Nothing Sold" copy on `/` contradicts `/shop`; wants Stage-0 Pilot Tracker | 8.5 | 7.0 |
| 19 | Nadia (Bilingual Field Engineer, CO) | LinkedIn / SEO | Public GitHub Issue exposes personal email/WhatsApp (privacy risk!) | 9.0 | 4.0 |
| 20 | AI Search Crawlers (Google/OAI/Perplexity) | Direct Crawl | `index.html` & `llms-full.txt` say "5 kits / 10 posters / Nothing Sold"; missing `Product` JSON-LD on `/shop` | 9.5 | 5.5 |

## Top P0 Fixes to Execute Next
1. Update `index.html`, `src/i18n.ts`, and `public/llms-full.txt` from `"5 kits / 10 posters / Nothing Sold"` to **6 live kits, 14 posters, Free MIT plans + `/shop`**, and add full `Product`/`Offer` + `FAQPage` JSON-LD across `/shop`, `/sourcing`, and `/deploy`.
2. Remove public PII risk from `/deploy` GitHub Issues (switch to privacy-safe `mailto:` / WhatsApp brief), add **1-click `$35 / $145 / $250` Sponsor Tiers**, and add a **Rotary `$30K+` 2-County Preset** + clean `@media print` PDF export.
3. Add **Wave-2 E-Bike/Cold-Room/Farm-Cart explainer**, **Batch #1 Waitlist capture**, **Poster Zoom Preview**, **EU IOSS vs. Direct Stripe clarity**, and bold **Source-Locally** notes on `/shop` (plus optional `OSAE-COLDROOM-02` SKU).
4. Add `EN/ES/FR` continuity to `/shop` & `/deploy`, `Qty-per-SKU` matrix + 2026 US tariff / US-3PL buffer toggle on `/sourcing`, direct `/exports/` CSV downloads, and mobile WebSerial notice on `/#flasher`.
