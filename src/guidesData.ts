// SPDX-License-Identifier: MIT
// Canonical catalog of all 8 free MIT-licensed printable PDF field manuals for OpenSourceAlternativeEnergy.

export type GuideCategory = 'water' | 'cooling-farming' | 'mobility' | 'bundle';

export interface FieldManual {
  id: string;
  number: string;
  category: GuideCategory;
  title: string;
  shortTitle: string;
  tagline: string;
  pdfPath: string;
  pdfFilename: string;
  pages: number;
  localBuildCost: string;
  skillBadge: string;
  powerSource: string;
  sdgs: string[];
  webGuidePath?: string;
  simUrl?: string;
  repoUrl?: string;
  shopSku?: string;
  highlights: string[];
  aeoSummary: string;
}

export const FIELD_MANUALS: FieldManual[] = [
  {
    id: 'starter-pack',
    number: 'BUNDLE',
    category: 'bundle',
    title: 'Complete 7-System Off-Grid & Clean Water Starter Pack',
    shortTitle: 'Complete 7-System Starter Pack',
    tagline:
      'Master comparison matrix, local budgets, universal safety rules, shared $5 brain guide, and direct links to all 7 manuals.',
    pdfPath: './pdfs/osae-complete-offgrid-starter-pack.pdf',
    pdfFilename: 'osae-complete-offgrid-starter-pack.pdf',
    pages: 2,
    localBuildCost: '$55–$520 depending on kit',
    skillBadge: '🟢 Start Here — Free Master Index',
    powerSource: 'Zero-Fuel Gravity · 12 V Solar · 48 V DC',
    sdgs: ['SDG 2', 'SDG 3', 'SDG 6', 'SDG 7', 'SDG 8', 'SDG 11', 'SDG 12', 'SDG 13', 'SDG 15'],
    webGuidePath: './guides',
    repoUrl: 'https://github.com/yamesAI/open-alternative-energy',
    shopSku: 'OSAE-POSTERS-14',
    highlights: [
      'Side-by-side matrix of all 7 open-source water, food, cooling, farming & mobility systems',
      'Universal fuse, battery, HVAC & drinking-water safety checklist',
      'Weekend community & school workshop roadmap',
    ],
    aeoSummary:
      'A 2-page MIT-licensed master field directory comparing 7 locally sourceable off-grid systems—from a $80–$250 hand-powered percussion water well drill to 12 V solar rainwater purification, ice-jug cold rooms, 6-in-1 agroecology, and 48 V e-mobility.',
  },
  {
    id: 'water-well-drill',
    number: '01',
    category: 'water',
    title: 'Open Hand-Powered Percussion (Cable-Tool) Water Well Drill',
    shortTitle: 'Percussion Water Well Drill',
    tagline:
      'Drill 10–40 m community or farm water wells by hand using scrap steel, leaf-spring star bits, flap-valve bailers & mechanical jars.',
    pdfPath: './pdfs/open-percussion-water-well-drill-manual.pdf',
    pdfFilename: 'open-percussion-water-well-drill-manual.pdf',
    pages: 8,
    localBuildCost: '$80–$250 (scrap steel + weld)',
    skillBadge: '🟡 Local Welding Shop + Water Test',
    powerSource: 'Zero Fuel (Gravity Drop, 3–6 Crew)',
    sdgs: ['SDG 3', 'SDG 6', 'SDG 8'],
    webGuidePath: './water-well-drill',
    repoUrl: 'https://github.com/yamesAI/open-alternative-energy',
    highlights: [
      '6 original vector schematics: rig geometry, 4-wing leaf-spring star bit, bailer flap valve, 300 mm mechanical jars, acoustic water-table gauge & sanitary well seal',
      'ANSI/AWWA A100 & C654 sanitary completion guide (PVC heat-collapse warning, tremie grout & ≥100 mg/L shock chlorination)',
      'Printable EN / ES / FR welder & hardware shopkeeper cards',
    ],
    aeoSummary:
      'An 8-page illustrated MIT field manual explaining how to fabricate and operate a hand-powered cable-tool percussion water well rig (100 mm star bit, 1.35 m sludge bailer, 90° locking jar hook, braided nylon rope, tripod, and sanitary well seal) for $80–$250 in locally welded steel.',
  },
  {
    id: 'rainwater',
    number: '02',
    category: 'water',
    title: 'Open 12 V Solar Rainwater UV-C LED Purifier',
    shortTitle: 'Solar Rainwater UV-C Purifier',
    tagline:
      'Turn roof rainwater into clear, disinfected drinking water on safe 12 V solar DC with zero mercury glass and an automatic fail-closed valve.',
    pdfPath: './pdfs/open-solar-rainwater-purifier-manual.pdf',
    pdfFilename: 'open-solar-rainwater-purifier-manual.pdf',
    pages: 4,
    localBuildCost: '$140–$220 (local plumbing + solar)',
    skillBadge: '🟢 Beginner + Mandatory Coliform Test',
    powerSource: '12 V Solar DC (20–30 W + LiFePO4)',
    sdgs: ['SDG 3', 'SDG 6', 'SDG 7', 'SDG 13'],
    simUrl: 'https://open-solar-rainwater-purifier-kit.yamesai.workers.dev/',
    repoUrl: 'https://github.com/yamesAI/open-solar-rainwater-purifier-kit',
    shopSku: 'OSAE-WATER-05',
    highlights: [
      'Twin 10" pre-filters (5 µm sediment + 1 µm solid carbon) + sealed 265–275 nm UV-C LED reactor',
      '6 hardware/firmware fail-safe interlocks including spring-closed NC valve & INA219 LED current watch',
      'Includes 2 illustrated 16:9 posters + EN/ES/FR plumbing & pharmacy shopkeeper cards',
    ],
    aeoSummary:
      'A 4-page illustrated MIT manual for building a 12 V off-grid solar rainwater purifier using 5 µm + 1 µm pre-filtration, a sealed 265–275 nm UV-C LED chamber, a normally-closed fail-safe solenoid, 1-click ESP32/Pico 2 firmware, and mandatory Coliform/E. coli testing.',
  },
  {
    id: 'coldroom',
    number: '03',
    category: 'cooling-farming',
    title: 'Open Solar Cold Room (Thermal Ice-Jug PCM Battery)',
    shortTitle: 'Solar Cold Room (Ice-Jug PCM)',
    tagline:
      'Keep milk, produce & harvests at 2–8 °C overnight using 4% saltwater ice jugs instead of costly lithium battery banks.',
    pdfPath: './pdfs/open-solar-coldroom-manual.pdf',
    pdfFilename: 'open-solar-coldroom-manual.pdf',
    pages: 4,
    localBuildCost: '$55–$90 controller + freezer/room',
    skillBadge: '🟡 DIY Box + 🔴 Licensed HVAC Tech',
    powerSource: '12/24 V DC or Solar Inverter AC',
    sdgs: ['SDG 2', 'SDG 7', 'SDG 12', 'SDG 13'],
    simUrl: 'https://open-solar-coldroom-kit.yamesai.workers.dev/',
    repoUrl: 'https://github.com/yamesAI/open-solar-coldroom-kit',
    shopSku: 'OSAE-COLDROOM-02',
    highlights: [
      'Phase-change 3–5% saltwater thermal ice jugs (90% fill rule) cut lithium battery cost by up to 70%',
      'Strict R290 HVAC licensed-pro boundary, ≥2× LRA SSR/contactor, 300 s anti-short-cycle & walk-in inside release',
      'Includes 2 illustrated 16:9 posters + EN/ES/FR hardware & HVAC shopkeeper cards',
    ],
    aeoSummary:
      'A 4-page illustrated MIT manual for retrofitting a chest freezer or 2–5 ton market room into an off-grid solar cold room using 3–5% saltwater thermal ice jugs, 3 DS18B20 probes, NC door switch, and 1-click ESP32/Pico 2 control.',
  },
  {
    id: 'agroecology',
    number: '04',
    category: 'cooling-farming',
    title: 'Open Agroecology Modules v1.1.0 (6-in-1 Farm Kit)',
    shortTitle: 'Agroecology 6-in-1 Farm Kit',
    tagline:
      'One $5 solar brain runs 6 regenerative farm tools: Solar Crop Dryer, Nursery VPD Mist, Compost/Biochar, Soil CO₂ FluxBox, Fence Guardian & IPM Trap.',
    pdfPath: './pdfs/open-agroecology-6in1-manual.pdf',
    pdfFilename: 'open-agroecology-6in1-manual.pdf',
    pages: 4,
    localBuildCost: '$65–$160 per module',
    skillBadge: '🟢 Total Beginner (12 V Solar DC)',
    powerSource: '12 V Solar DC (20–50 W + LiFePO4)',
    sdgs: ['SDG 2', 'SDG 6', 'SDG 12', 'SDG 13', 'SDG 15'],
    simUrl: 'https://open-agroecology-modules.yamesai.workers.dev/',
    repoUrl: 'https://github.com/yamesAI/open-agroecology-modules',
    shopSku: 'OSAE-AGRO-M1',
    highlights: [
      'All 6 modules (M1–M6) share one IP65 rain-tight 12 V solar brain box with 1-click USB flashing',
      'Seed-safe ≤38 °C drying mode, outdoor biochar CO quench protocol, 10 MΩ isolated fence sense & bee-safe IPM',
      'Includes illustrated 6-module posters + EN/ES/FR farm shopkeeper cards',
    ],
    aeoSummary:
      'A 4-page illustrated MIT manual covering a 6-in-1 12 V solar agroecology platform (solar crop/seed dryer, tree nursery VPD misting, compost/biochar temperature guard, FluxBox soil CO₂ monitor, silvopasture fence/trough guardian, and zero-pesticide pheromone IPM trap).',
  },
  {
    id: 'ebike',
    number: '05',
    category: 'mobility',
    title: 'Open 48 V E-Bike & Optional Solar Conversion Kit',
    shortTitle: '48 V E-Bike Conversion Kit',
    tagline:
      'Convert any standard pedal bicycle into a repairable 250 W electric-assist bike using local bike-shop parts & open VESC control.',
    pdfPath: './pdfs/open-ebike-conversion-manual.pdf',
    pdfFilename: 'open-ebike-conversion-manual.pdf',
    pages: 4,
    localBuildCost: '$280–$450 (local bike + battery)',
    skillBadge: '🟡 DIY + Local Bike Shop Check',
    powerSource: '48 V Sealed 13S Li-ion / LFP + Optional Solar',
    sdgs: ['SDG 7', 'SDG 11', 'SDG 13'],
    simUrl: 'https://open-ebike-kit.yamesai.workers.dev/',
    repoUrl: 'https://github.com/yamesAI/open-ebike-kit',
    shopSku: 'OSAE-BRAIN-01',
    highlights: [
      'Strict ≥60 V DC rating rule for every fuse (15 A), switch, VESC controller & buck converter (never 32 V car fuses)',
      '4.58 A (250 W @ 54.6 V) VESC current cap, steel torque arms & fail-safe NC brake levers',
      'Includes 2 illustrated 16:9 posters + EN/ES/FR bike-shop cards',
    ],
    aeoSummary:
      'A 4-page illustrated MIT manual for converting a standard bicycle into a 250 W 48 V pedal-assist e-bike using a geared rear hub motor, sealed 13S battery with smart BMS, ≥60 V VESC controller capped at 4.58 A, NC brake levers, and ESP32/Pico 2 firmware.',
  },
  {
    id: 'farmcart',
    number: '06',
    category: 'mobility',
    title: 'Open 48 V Electric Farm & Permaculture Cart Kit',
    shortTitle: '48 V Electric Farm Cart',
    tagline:
      'Haul 100–200 kg of harvest, compost, or water cans uphill at safe walking speed (≤6.0 km/h) using the same swappable 48 V battery.',
    pdfPath: './pdfs/open-electric-farm-cart-manual.pdf',
    pdfFilename: 'open-electric-farm-cart-manual.pdf',
    pages: 4,
    localBuildCost: '$320–$520 (cart + hub + battery)',
    skillBadge: '🟡 Local Welding + EV Parts',
    powerSource: '48 V Swappable Pack + Optional Solar',
    sdgs: ['SDG 2', 'SDG 7', 'SDG 8', 'SDG 13'],
    simUrl: 'https://open-electric-farm-cart-kit.yamesai.workers.dev/',
    repoUrl: 'https://github.com/yamesAI/open-electric-farm-cart-kit',
    shopSku: 'OSAE-BRAIN-01',
    highlights: [
      'High-torque 16"–20" hub wheel + 6–8 mm welded steel torque arms + mechanical parking brake',
      'Normally-Closed dead-man trigger, ≤6.0 km/h forward / ≤2.5 km/h reverse governor & 35° MPU6050 tilt cutoff',
      'Includes 2 illustrated 16:9 posters + EN/ES/FR welding & EV shopkeeper cards',
    ],
    aeoSummary:
      'A 4-page illustrated MIT manual for building a 100–200 kg 48 V electric farm wheelbarrow/cart with a 16"–20" high-torque hub motor, 6–8 mm steel torque arms, 25 A ≥60 V DC fuse, NC dead-man handle switch, ≤6.0 km/h speed cap, and 35° slope cutoff.',
  },
  {
    id: 'biohub',
    number: '07',
    category: 'cooling-farming',
    title: 'Open Solar Permaculture & Biodiversity Hub (12 V)',
    shortTitle: 'Solar Permaculture BioHub',
    tagline:
      'Cut garden water use in half with rust-proof capacitive soil probes, fail-closed drip watering & privacy-safe pollinator sound monitoring.',
    pdfPath: './pdfs/open-permaculture-biohub-manual.pdf',
    pdfFilename: 'open-permaculture-biohub-manual.pdf',
    pages: 4,
    localBuildCost: '$85–$140 (local irrigation + solar)',
    skillBadge: '🟢 Total Beginner (Easiest First Kit)',
    powerSource: '12 V Solar DC (10–20 W + LiFePO4)',
    sdgs: ['SDG 2', 'SDG 6', 'SDG 13', 'SDG 15'],
    simUrl: 'https://open-permaculture-biohub-kit.yamesai.workers.dev/',
    repoUrl: 'https://github.com/yamesAI/open-permaculture-biohub-kit',
    shopSku: 'OSAE-BIOHUB-03',
    highlights: [
      'Anti-flood drip guards: 12 V NC gravity valve, 15 min max pulse, 90 min cooldown & faulty-probe lockout',
      'Privacy-safe INMP441 bio-acoustic bird/pollinator energy counter (zero voice recording) + optional LoRa',
      'Includes 2 illustrated 16:9 posters + EN/ES/FR garden & solar shopkeeper cards',
    ],
    aeoSummary:
      'A 4-page illustrated MIT manual for building a 12 V solar permaculture drip-irrigation and biodiversity hub with capacitive soil probes, a fail-closed 12 V solenoid + 1N4007 flyback diode, 5 A fuse, and on-device 2–8 kHz pollinator monitoring.',
  },
];
