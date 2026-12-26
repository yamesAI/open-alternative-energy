#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Export all 8 regional pilot campaign budgets (CSV) and ready-to-submit GlobalGiving,
Rotary Global Grant, UNDP GEF SGP, Community MOU & Field Rep SOP templates."""

from __future__ import annotations

import csv
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "campaign-exports"


def compute_pilots_via_node() -> list[dict]:
    """Run TypeScript calculateDeploymentBudget directly via Node so numbers match the live UI 100%."""
    code = """
import { PILOT_REGIONS, calculateDeploymentBudget } from './src/deployData.ts';
const out = PILOT_REGIONS.map((r) => ({
  ...r,
  budget: calculateDeploymentBudget({
    kits: r.matchedKits,
    repModel: r.defaultRepModel,
    daysOnSite: r.daysOnSite,
    householdsTarget: r.householdsTarget,
    includeLocalSolarMaterials: true,
  }),
}));
console.log(JSON.stringify(out));
"""
    res = subprocess.run(
        ["node", "--experimental-strip-types", "--input-type=module", "-e", code],
        cwd=ROOT,
        capture_output=True,
        text=True,
        check=True,
    )
    return json.loads(res.stdout)


def main() -> int:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    pilots = compute_pilots_via_node()

    csv_path = OUT_DIR / "pilot_campaigns_budget.csv"
    with csv_path.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow([
            "Campaign ID", "Region Name", "Corridor", "Languages", "Households Target",
            "Total Kits", "Hardware Bulk DDP (USD)", "Local Solar & Materials (USD)",
            "Spares & Water Lab Reserve (USD)", "Field Rep Travel/Stipend (USD)",
            "Local Co-Trainer & Meals (USD)", "90-Day Remote Support (USD)",
            "5% Platform/Audit Buffer (USD)", "Total Campaign Target (USD)",
            "Cost / Household (USD)", "Local Spend Share (%)", "Recommended Funding Track",
        ])
        for p in pilots:
            b = p["budget"]
            w.writerow([
                p["id"], p["name"], p["corridor"], p["languages"], p["householdsTarget"],
                b["totalKits"], b["hardwareBulkCostUsd"], b["localSolarAndMaterialsUsd"],
                b["sparePartsAndLabReserveUsd"], b["repTravelAndStipendUsd"],
                b["localCoTrainerStipendUsd"], b["remoteSupport90DayUsd"],
                b["campaignFeeAndAuditUsd"], b["totalCampaignTargetUsd"],
                b["costPerHouseholdUsd"], b["localSpendSharePct"], b["recommendedFundingTrack"],
            ])

    md_path = OUT_DIR / "crowdfunding_and_grant_templates.md"
    rows_md = []
    for p in pilots:
        b = p["budget"]
        kit_str = ", ".join(f"{k['qty']}x `{k['sku']}`" for k in p["matchedKits"])
        rows_md.append(
            f"| **{p['name']}** | {kit_str} | {p['householdsTarget']} | **${b['totalCampaignTargetUsd']:,.0f}** | ${b['costPerHouseholdUsd']:.0f} | {b['localSpendSharePct']}% | {p['recommendedGrant']} |"
        )

    md_content = f"""# Community Deployment Campaigns, Grant Templates & Field Representative Pack

> Generated directly from `src/deployData.ts` so every campaign target matches the live calculator at `https://open-alternative-energy.yamesai.workers.dev/deploy`.

## 1. 8 Priority High-Need Pilot Campaigns (At-Cost Hardware + Paid Local Co-Trainers)

| Pilot Region | Kit Package | Households | Campaign Target | Cost / HH | Local Spend | Best Funding Channel |
| --- | --- | ---: | ---: | ---: | ---: | --- |
{chr(10).join(rows_md)}

---

## 2. Copy-Paste GlobalGiving Accelerator / Grassroots Crowdfunding Pitch ($5,000–$15,000)

**Title:** Train Local Farmers to Build Off-Grid Solar Crop Dryers & Clean Water Systems (100% Open Source)

**Summary (250 chars):**
Stop 30–50% harvest spoilage without proprietary traps. We fund zero-lithium open-source solar controllers, buy solar/lumber locally, and send a Train-the-Trainer Field Rep to certify local technicians in 5 days—leaving full repair mastery behind.

**Challenge:**
Smallholder farming cooperatives lose up to 30–50% of coffee, cacao, fruit, and heirloom seed harvests to mold during rainy weeks—and commercial solar dryers or smart nursery controllers cost $2,000–$15,000 with proprietary locked electronics that become e-waste when one sensor fails.

**Solution (No Parachute Aid — Local Ownership):**
1. **100% Open MIT Hardware:** One $5 ESP32/Pico 2 brain runs 6 modular farm & water systems with zero cloud subscriptions.
2. **Local Economy First:** Over 25–40% of every campaign budget is spent directly at local hardware shops (12 V solar panels, sealed LiFePO4 batteries, timber, PVC) using our trilingual EN/ES/FR *"Show This to the Shopkeeper"* cards.
3. **5-Day Train-the-Trainer Field Deployment:** A technical Field Representative works side-by-side with paid local co-trainers for 5 days so community technicians build, test, repair, and teach the next village themselves—plus 90 days of WhatsApp/Signal support and a village spare-parts bank.

**Open-Book Donor Impact Tiers:**
- **$35:** Funds 1 pre-flashed Universal Brain + laminated waterproof Shopkeeper Cards
- **$145:** Purchases 1 local 12 V solar panel + LiFePO4 battery from a neighborhood shop
- **$250:** Funds a complete village Spare-Parts & Coliform Water-Testing Safety Bank
- **$1,200:** Sponsors 1 full Solar Crop/Seed Dryer build serving 10–15 smallholder families

---

## 3. Rotary Global Grant Concept Note ($30,000+ Minimum Budget + Vocational Training Team)

**Rotary Areas of Focus:** Community Economic Development · Water, Sanitation & Hygiene (WASH) · Supporting the Environment  
**Grant Structure:** Qualified **Host Rotary Club** (in-country) + **International Sponsor Rotary Club** + **District Designated Funds (DDF)** matched 80% by The Rotary Foundation World Fund.

1. **Community Needs Assessment (Mandatory Prerequisite):** Jointly conducted by the Host Rotary Club and local farming co-op / Rural Water Board (Junta de Agua), documenting baseline post-harvest loss (%), waterborne risk, and local electrical technician capacity.
2. **Vocational Training Team (VTT) Scope:** 2 OpenSourceAlternativeEnergy Field Representatives partner with 2 paid local technical trainers for a 10-day hands-on workshop installing 15–25 modular solar/water/agroecology units and certifying 10+ local repair stewards.
3. **Sustainability & Maintenance Plan:** Every unit uses generic parts available in local hardware markets (documented via Shopkeeper Cards), backed by a co-op maintenance micro-fund and a 90-day remote mentorship check-in schedule.
4. **Safety & Evaluation:** Mandatory 48-hour Coliform/E. coli lab verification before potable water approval; honest open impact telemetry (`sdg-impact-v1`, tagged `verified: false` until local lab/scale verification).

---

## 4. UNDP GEF Small Grants Programme (GEF-8) Community Proposal Brief ($25,000–$50,000)

- **Applicant:** Registered local Community-Based Organization (CBO) or national NGO (GEF SGP awards directly to local CBOs!).
- **Technical Partner:** OpenSourceAlternativeEnergy (provides free MIT designs, bulk at-cost controller kits, and Train-the-Trainer field rep).
- **GEF-8 Focal Areas Matched:**
  - *Sustainable Agriculture & Food Security:* Solar Crop/Seed Dehydrators (`OSAE-AGRO-M1`), Compost ASP & Biochar (`M3`), Zero-Pesticide Pheromone IPM (`M6`).
  - *Biodiversity & Land Degradation:* Agroforestry Tree Nursery VPD Mist (`M2`, 50–75% water reduction), Permaculture BioHub (`Kit 03`), Open FluxBox Soil Respiration (`M4`).
  - *Climate Change Mitigation:* Low-carbon 12 V off-grid solar infrastructure with zero fossil fuel generators.

---

## 5. Community Partner MOU & Field Representative Ethics Pledge (Summary)

1. **Community Pull Only:** Never deploy where a local co-op, school, water board, or community council has not explicitly requested and co-designed the build.
2. **Pay Local Co-Trainers Fairly:** Local translators, mechanics, and co-trainers are paid stipends from the campaign budget—never unpaid helpers to a visiting rep.
3. **Zero Proprietary Lock-In:** Every blueprint, firmware binary, and wiring poster stays MIT open-source and is handed over printed, laminated, and offline on USB.
4. **Zero Safety Shortcuts:** Fuse-first red-wire checks, mandatory phone-photo wiring verification before power-on, mandatory Coliform testing before drinking Kit 05 rainwater, outdoor-only biochar kilns, and non-contact-only fence monitoring.
5. **90-Day Accompaniment & Honest Reporting:** Check in at Days 30, 60, and 90; publish failures and lessons learned openly alongside successes.
"""
    md_path.write_text(md_content, encoding="utf-8")
    print(f"Exported {len(pilots)} pilot budgets to {csv_path} and grant/MOU templates to {md_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
