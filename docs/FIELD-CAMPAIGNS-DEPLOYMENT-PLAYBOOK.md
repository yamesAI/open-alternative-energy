# Field Campaigns, Community Funding & Train-the-Trainer Deployment Playbook

> **Live Portal:** https://open-alternative-energy.yamesai.workers.dev/deploy  
> **Generated Campaign Exports:** `campaign-exports/pilot_campaigns_budget.csv` · `campaign-exports/crowdfunding_and_grant_templates.md`

---

## 1. The Core Rule: Community Pull & Local Mastery (Zero Parachute Aid)

Hardware drops without local ownership fail within 6 months. Every OpenSourceAlternativeEnergy field campaign obeys 5 non-negotiable rules:
1. **Invitation & Co-Design First:** We only launch a funding campaign after a local farming cooperative, school, rural water board (*Junta de Agua*), or Indigenous council explicitly requests a kit package and signs a 1-page Community Partner MOU.
2. **42%–48% Local Economy Spend:** We NEVER ship heavy lithium batteries, timber, or PVC pipe from overseas. Nearly half of every campaign budget goes straight to local neighborhood hardware shops (using our EN/ES/FR Shopkeeper Cards) and paid local co-trainers.
3. **Pay Local Co-Trainers Fairly:** Every visiting Field Representative works side-by-side with 1–2 **paid** local technicians/translators from Day 1.
4. **Leave a Spare-Parts Bank & Offline USB:** Every community keeps extra 10 A fuses, MOSFET boards, SHT40 probes, Coliform test vials, laminated waterproof posters, and a full offline USB archive of firmware & build guides.
5. **90-Day Remote Accompaniment & Honest Telemetry:** Scheduled WhatsApp/Signal check-ins at Days 30, 60, and 90; publish real maintenance issues openly alongside successes (`verified: false` on any modeled metric until locally tested/weighed).

---

## 2. How to Find & Vet High-Need Communities (5-Step Sourcing Pipeline)

1. **Map Acute, Kit-Matched Need:** Target corridors where documented losses match our kits (coffee/cacao mold → `M1`, nursery seedling mortality → `M2`, rainwater pathogens → `Kit 05`, post-harvest veg/dairy spoilage → `Kit 02`/`M1`, soil degradation → `M3`/`M4`).
2. **Partner Through Trusted Local Anchors:** Reach out to:
   - In-country **Rotary Host Clubs** (already vetted for Rotary Global Grants + WASH Action Group)
   - Registered **UNDP GEF SGP Community-Based Organizations (CBOs)** in Kenya, Ghana, Senegal, Mexico, Peru, Guatemala, and the Philippines
   - **ECHO Agricultural Community** network, national agricultural extensions, Permaculture Design Course (PDC) institutes, and rural women’s cooperatives
3. **Run the 30-Minute Pre-Campaign Readiness Call:** Verify (a) local champion available for 5 full days, (b) hardware store within 1–2 hours selling 12 V batteries & lumber, (c) safe travel & basic lodging for the rep, and (d) for Kit 05 rainwater projects, nearest water-lab or agreement to run 48-hour Coliform vials before drinking.
4. **Build the Open-Book Campaign Page on `/deploy`:** Lock in exact at-cost landed hardware + local materials + paid co-trainer + rep economy travel + spare-parts bank + 5% audit buffer.
5. **Match to the Right Funding Engine:**
   - **$5,000–$18,000 single-village pilot:** **GlobalGiving Accelerator** (graduate at $5,000 from 40 donors → unlocks GivingTuesday matching funds) + PBC Store proceeds.
   - **$25,000–$50,000 regional co-op build:** **UNDP GEF Small Grants Programme (GEF-8)** — local CBO applies directly to in-country UNDP SGP office, with OSAE as technical/training partner.
   - **$30,000–$100,000+ multi-village program:** **Rotary Global Grant + Vocational Training Team (VTT)** — Host Club + International Club + 80% World Fund match on District Designated Funds (DDF).

---

## 3. Field Representative Recruitment, Training & Safety Protocol

### Who Makes a Great Field Representative?
- **Tier 1 (Preferred — Lowest Carbon & Cost): Paid Local Ambassadors** — regional solar installers, vocational teachers, ag-extension technicians, or makerspace leads who already speak the local language and live within driving/bus distance.
- **Tier 2: Visiting Technical Field Reps** — bilingual (EN/ES/FR) hands-on builders who have personally assembled & bench-tested the exact target kit before departure and passed our Safety & Pedagogy check.

### Pre-Departure Field Rep Checklist (Mandatory)
- [ ] Complete 1 full dry-run bench build of every kit in the campaign (`scripts/bulk_flash_qc.py` PASS log).
- [ ] Pack zero-lithium customs folder: HS codes, *"Non-Commercial Humanitarian / Educational Hardware — No Lithium Batteries"* declaration letter, and local co-op invitation letter.
- [ ] Pack compact Field Rep Toolkit: digital multimeter, WAGO lever spares, crimper/wire stripper, 10 A fuses, USB-C data cables, offline USB drive with all MIT repos + firmware binaries, and waterproof laminated posters.
- [ ] Confirm travel health/evacuation insurance, emergency local contacts, and signed Field Ethics & Safeguarding Pledge.

---

## 4. The 5-Day On-Site Build & Train-the-Trainer Schedule

| Day | Morning Session | Afternoon Session | Mandatory Sign-Off Gate |
| --- | --- | --- | --- |
| **Day 1** | Community welcome, co-design walk & **Local Hardware Market Trip** (using EN/ES/FR Shopkeeper Cards) | **Zero-Shock & Fuse-First Safety Workshop** (polarity, 10 A red-wire fuse, `1N5408` silver stripe, green/yellow/red skill zones) | All local 12 V batteries, solar panels & timber verified |
| **Day 2** | Hands-on **Bench Build #1** guided by laminated 16:9 posters | **1-Click Firmware Flash** (offline laptop/USB) + **30-Second Phone-Photo AI Wiring Check** before power-on | Bench boot & sensor readings verified on OLED |
| **Day 3** | **Field Installation** (Dryer cabinet / Nursery mist manifold / Biochar probe / Rainwater UV-C station) | **Live Load Calibration** + start **48-hour Coliform/E. coli test** on any Kit 05 rainwater unit | Fail-closed NC valve & 10 A fuse tested live |
| **Day 4** | **Train-the-Trainer Flip:** Visiting rep steps back; Local Champions lead **Build #2** end-to-end | **Fault-Injection Troubleshooting Drill** (blown fuse, loose sensor, clogged 120-mesh strainer, servo jam) | 4–8 Local Technicians certified as Village Stewards |
| **Day 5** | Read 48-hour Coliform results (approve/re-treat); **Village Spare-Parts Bank & Logbook Handover** | Community celebration, donor video update (with informed consent), & **90-Day WhatsApp/Signal Support Group** launch | Signed Handover Sheet + open public donor report |

---

## 5. Days 30 / 60 / 90 Remote Accompaniment & Impact Transparency

- **Day 30 Check-In:** Confirm uptime, battery health, any blown fuses/sensor drift, and second water-safety test for Kit 05 sites.
- **Day 60 Check-In:** Review seasonal harvest/seedling/water logs (`sdg-impact-v1` CSV or photo of paper logbook) and dispatch any warranty spare parts from the campaign reserve.
- **Day 90 Open Impact Report:** Publish full line-item financial reconciliation (actual vs. budgeted spend), working units count, lessons learned, and community testimonials — closing the loop so donors gladly fund the next village!
