// SPDX-License-Identifier: MIT
// Single source of truth for all OpenSourceAlternativeEnergy kits & illustrated posters.

export type KitCategory = 'all' | 'mobility' | 'food' | 'permaculture' | 'easiest';

export interface KitEntry {
  id: 'ebike' | 'coldroom' | 'biohub' | 'farmcart' | 'water' | 'agro';
  number: string;
  name: string;
  tagline: string;
  categories: Array<Exclude<KitCategory, 'all'>>;
  voltage: string;
  skillTier: 'easy' | 'shop' | 'pro';
  skillBadge: string;
  sdgs: string[];
  summary: string;
  partsCostNote: string;
  commercialNote: string;
  safetyHighlight: string;
  simUrl: string;
  beginnerUrl: string;
  repoUrl: string;
  overviewImg: string;
  overviewAlt: string;
  stepsImg: string;
  stepsAlt: string;
  stepsCaption: string;
}

export const LIVE_KITS: KitEntry[] = [
  {
    id: 'agro',
    number: 'KIT 06 · 6-IN-1 AGROECOLOGY MODULES (v1.1.0)',
    name: 'Open Agroecology Modules (6 Regenerative Farm Tools on One $5 Brain)',
    tagline: 'Solar Crop Dryer · Tree Nursery Mist · Compost/Biochar · Soil CO₂ FluxBox · Silvopasture · Zero-Pesticide IPM',
    categories: ['permaculture', 'food', 'easiest'],
    voltage: '12 V Solar DC (LiFePO4)',
    skillTier: 'easy',
    skillBadge: '🟢 12 V Solar 6-Module Platform',
    sdgs: ['SDG 2', 'SDG 6', 'SDG 12', 'SDG 13', 'SDG 15'],
    summary:
      'Solves all 6 top underserved bottlenecks in regenerative farming & agroforestry on one shared $5 ESP32/Pico 2: Solar Crop/Seed Dehydrator, Tree Nursery VPD Mist, ASP Compost & Kon-Tiki Biochar, Open FluxBox Soil CO₂ & Infiltration, Non-Contact Silvopasture Fence/Trough Guardian, and Zero-Pesticide Pheromone IPM Trap.',
    partsCostNote: '~$45–$125 per plug-in module (UNVERIFIED)',
    commercialNote: 'Replaces $450–$25,000 commercial ag hardware (LI-COR, Gallagher, Trapview, Reotemp)',
    safetyHighlight:
      '10 A fuse on RED (+), 1N5408 diodes (silver stripe to +12 V), seeds <= 38 C, biochar kilns outdoors >= 10 m, and non-contact fence monitoring ONLY (never DIY shockers).',
    simUrl: 'https://open-agroecology-modules.yamesai.workers.dev/',
    beginnerUrl: 'https://github.com/yamesAI/open-agroecology-modules/blob/main/START-HERE.md',
    repoUrl: 'https://github.com/yamesAI/open-agroecology-modules',
    overviewImg: './images/agro-3-modules-overview.jpg',
    overviewAlt:
      'Open Agroecology Modules overview poster showing one 50W 12V solar panel, 10A fuse, and $5 ESP32/Pico 2 IP65 control box branching into Solar Crop Dryer, Tree Nursery VPD Mist, and Compost ASP / Biochar Kiln',
    stepsImg: './images/agro-modules-4-5-6-overview.jpg',
    stepsAlt:
      'Open Agroecology Modules 4 to 6 overview poster showing Open FluxBox Soil CO2 and Infiltration, Silvopasture Non-Contact Fence and Water-Trough Guardian, and Zero-Pesticide Solar Pheromone IPM Camera Trap',
    stepsCaption:
      'Modules 4–6: Open FluxBox Soil CO₂ & Infiltration, Non-Contact Silvopasture Guardian, & Pollinator-Safe Pheromone IPM Trap.',
  },
  {
    id: 'biohub',
    number: 'KIT 03 · SAFEST FIRST BUILD',
    name: 'Open Solar Permaculture & Biodiversity Hub',
    tagline: '12 V Solar Soil Moisture · Fail-Safe Drip Valve · Bird & Pollinator Bio-Acoustics',
    categories: ['permaculture', 'easiest'],
    voltage: '12 V Solar DC (LiFePO4)',
    skillTier: 'easy',
    skillBadge: '🟢 Easiest 12 V First Build',
    sdgs: ['SDG 2', 'SDG 6', 'SDG 13', 'SDG 15'],
    summary:
      'Waters raised beds and food forests only when root-zone soil actually dries out—saving 40–60% water vs. blind timers—while tracking privacy-safe 2–8 kHz bird & pollinator return on-device.',
    partsCostNote: '~$65–$135 core local parts (UNVERIFIED)',
    commercialNote: 'Commercial LoRaWAN farm hubs: $450–$1,500+ & cloud fees',
    safetyHighlight:
      'Extra-low-voltage 12 V solar DC only; 5 A fuse on RED (+), 1N4007 valve diode, and Normally-Closed shutoff on fault.',
    simUrl: 'https://open-permaculture-biohub-kit.yamesai.workers.dev/',
    beginnerUrl: 'https://open-permaculture-biohub-kit.yamesai.workers.dev/#beginner-guide',
    repoUrl: 'https://github.com/yamesAI/open-permaculture-biohub-kit',
    overviewImg: './images/biohub-5-pieces-overview.jpg',
    overviewAlt:
      'Open-source solar permaculture garden and biodiversity monitoring hub cutaway showing 5 numbered pieces: 12V Solar and LiFePO4 Battery, 5A Fuse and Controller, Capacitive Soil Probes and Shade Air Sensor, 12V Fail-Safe Drip Valve, and Tiny Brain with Biodiversity Mic and LoRa',
    stepsImg: './images/biohub-step-by-step-guide.jpg',
    stepsAlt:
      '4-step permaculture hub safety sheet: Silicone waterproof soil probe top only, drill box holes on bottom only, 1N4007 flyback diode silver stripe toward +12V with 5A red fuse, and Battery First then Solar Panel power-up order',
    stepsCaption:
      'Silicone probe sealing, bottom-only waterproof holes, 1N4007 valve diode polarity, & Battery-First solar order.',
  },
  {
    id: 'water',
    number: 'KIT 05 · CLEAN DRINKING WATER',
    name: 'Open 12 V Solar Rainwater UV-LED Purifier',
    tagline: '5 µm + 1 µm Carbon · Mercury-Free 265–275 nm UV-C LED · Fail-Safe NC Valve · EN/ES/FR Cards',
    categories: ['food', 'easiest'],
    voltage: '12 V Solar DC (LiFePO4)',
    skillTier: 'shop',
    skillBadge: '🟢 12 V DIY + 🔴 Mandatory Coliform Test',
    sdgs: ['SDG 6', 'SDG 7', 'SDG 12', 'SDG 13'],
    summary:
      'Treats roof-caught rainwater into clear drinking water on a 20 W solar panel—automatically slamming a Normally-Closed valve shut if UV-C current fails, water flows too fast (> 2 L/min), or turbidity exceeds 1 NTU.',
    partsCostNote: '~$165–$290 generic local parts (UNVERIFIED)',
    commercialNote: 'Commercial off-grid solar UV purifiers: $1,200–$3,500+ & proprietary bulbs',
    safetyHighlight:
      'Never look at an active UV-C LED, mount dry box strictly ABOVE plumbing with drip loops, and ALWAYS pass a Coliform / E. coli lab test before drinking.',
    simUrl: 'https://open-solar-rainwater-purifier-kit.yamesai.workers.dev/',
    beginnerUrl: 'https://open-solar-rainwater-purifier-kit.yamesai.workers.dev/#beginner',
    repoUrl: 'https://github.com/yamesAI/open-solar-rainwater-purifier-kit',
    overviewImg: './images/water-5-pieces-overview.jpg',
    overviewAlt:
      'Open 12V solar rainwater UV-C purifier 5-piece overview showing First-Flush Diverter and Tank, 5um Sediment and 1um Carbon Filters, Sealed UV-C LED Tube, Flow Sensor with NC Safety Valve and Tap, and Upper Dry 20W Solar LiFePO4 Brain Zone',
    stepsImg: './images/water-step-by-step-guide.jpg',
    stepsAlt:
      '4-step safe assembly sheet for 12V solar rainwater UV-C purifier covering exact filter order, dry box above pipes with drip loops, Battery First with 10A fuse on red wire and 1N4007 diode polarity, and UV-C eye safety plus Coliform water testing',
    stepsCaption:
      'Exact filter order & 10-min carbon flush, dry box drip loops, Battery-First + 10 A fuse + 1N4007 diode, & mandatory Coliform test.',
  },
  {
    id: 'ebike',
    number: 'KIT 01 · CLEAN MOBILITY',
    name: 'Open 48 V E-Bike & Solar Conversion Kit',
    tagline: 'Convert Any Standard Bicycle · VESC Controller · Optional Solar MPPT · 3D MuJoCo Sim',
    categories: ['mobility'],
    voltage: '48 V DC (13S Li-ion / LFP)',
    skillTier: 'shop',
    skillBadge: '🟡 Local Bike Shop Recommended',
    sdgs: ['SDG 7', 'SDG 11', 'SDG 13'],
    summary:
      'Turns an existing pedal bicycle into a repairable 250 W-class electric-assist bike (or solar expedition trike) with zero proprietary battery lock-in, fail-safe brake cut-off levers, and parametric 3D-printed mounts.',
    partsCostNote: 'Locally sourced hub, VESC & sealed pack (UNVERIFIED)',
    commercialNote: 'Avoids $1,500–$4,000 proprietary locked e-bikes',
    safetyHighlight:
      'Sealed BMS pack only (never DIY loose cells), >= 60 V DC fuse on RED (+), Normally-Closed brake cut-offs, and wheel-off-ground first test.',
    simUrl: 'https://open-ebike-kit.yamesai.workers.dev/#sim',
    beginnerUrl: 'https://open-ebike-kit.yamesai.workers.dev/#beginner',
    repoUrl: 'https://github.com/yamesAI/open-ebike-kit',
    overviewImg: './images/ebike-5-pieces-overview.jpg',
    overviewAlt:
      '48V electric bicycle conversion kit beginner overview showing 5 numbered pieces: Rear Motor Wheel, 48V Sealed Battery Pack, 60V+ DC Fuse and Switch, VESC Speed Controller, and Handlebar Brain with Brake Cut-Off and Pedal Magnet',
    stepsImg: './images/ebike-step-by-step-guide.jpg',
    stepsAlt:
      '4-step e-bike beginner safety guide: 10-Min First Win over USB, Fit Rear Wheel and 1-2mm Pedal Magnet Gap, Wire With Battery Unplugged and 60V+ Fuse on Red Wire, and Safe Wheel-Off-Ground Instant Brake Stop Test',
    stepsCaption:
      '10-minute USB first win, 1–2 mm coin-gap pedal magnet, unplugged battery wiring guard, & wheel-off-ground brake stop test.',
  },
  {
    id: 'farmcart',
    number: 'KIT 04 · SHARED 48V BATTERY',
    name: 'Open 48 V Electric Farm & Permaculture Cart',
    tagline: 'Motorized Steel Wheelbarrow · Dead-Man’s Grip · 6 km/h Walk Cap · Hill-Hold Brake',
    categories: ['mobility', 'permaculture'],
    voltage: '48 V DC (Shared with E-Bike!)',
    skillTier: 'shop',
    skillBadge: '🟡 Bike / Welding Shop Torque Arms',
    sdgs: ['SDG 2', 'SDG 7', 'SDG 8', 'SDG 13'],
    summary:
      'Electrifies a heavy steel wheelbarrow or garden cart using the exact same swappable 48 V battery, VESC controller, and $5 brain as Kit 01—hauling 100–150 kg of compost or harvest up muddy slopes effortlessly.',
    partsCostNote: 'Shares 48 V pack/charger with Open E-Bike Kit (UNVERIFIED)',
    commercialNote: 'Commercial electric wheelbarrows/dumpers: $1,800–$6,000+',
    safetyHighlight:
      'Bolted 6–8 mm steel torque arms on both axle sides, hold-to-run dead-man lever, 6 km/h forward / 2.5 km/h reverse caps, & mechanical parking brake.',
    simUrl: 'https://open-electric-farm-cart-kit.yamesai.workers.dev/',
    beginnerUrl: 'https://open-electric-farm-cart-kit.yamesai.workers.dev/#beginner-guide',
    repoUrl: 'https://github.com/yamesAI/open-electric-farm-cart-kit',
    overviewImg: './images/farmcart-5-pieces-overview.jpg',
    overviewAlt:
      'Open-source 48V electric farm and permaculture hauling cart cutaway showing 5 numbered pieces: High-Torque 16-20 in Hub Wheel with Steel Torque Arm, Swappable 48V Sealed Battery, 60V+ Red-Wire Fuse, VESC Hill-Hold Controller, and Dead-Man Grip with ESP32/Pico 2 Brain',
    stepsImg: './images/farmcart-step-by-step-guide.jpg',
    stepsAlt:
      '4-step electric farm cart safety sheet: Bolt steel torque arm, wire with battery unplugged and 60V+ fuse on red wire, fit dead-man squeeze lever with 6 km/h cap, and empty wheel-off-ground block test',
    stepsCaption:
      'Bolted steel torque arms, unplugged 60 V+ red-wire fuse, dead-man squeeze lever, & empty wooden-block test.',
  },
  {
    id: 'coldroom',
    number: 'KIT 02 · FOOD PRESERVATION',
    name: 'Open Solar Cold Room Kit (Thermal Ice-Jug Battery)',
    tagline: 'Preserve 1–5 Tons of Farm Produce · Salt-Water PCM Thermal Battery · 24h/48h Sim',
    categories: ['food'],
    voltage: '12 V / 24 V / 48 V Solar DC',
    skillTier: 'pro',
    skillBadge: '🔴 Licensed HVAC Tech for Cooling Unit',
    sdgs: ['SDG 2', 'SDG 7', 'SDG 12', 'SDG 13'],
    summary:
      'Replaces $3,000+ of giant lithium batteries with ordinary food-grade plastic jugs of lightly salted water frozen by midday sun—holding vegetables, fruit, or dairy crisp at 2 °C–8 °C all night.',
    partsCostNote: '~$90–$180 controller & sensor core (UNVERIFIED)',
    commercialNote: 'Commercial off-grid solar cold rooms: $15,000–$40,000+',
    safetyHighlight:
      'Mandatory inside walk-in safety release latch, all electronics mounted OUTSIDE the cold box, and licensed HVAC technician for refrigerant pipes.',
    simUrl: 'https://open-solar-coldroom-kit.yamesai.workers.dev/',
    beginnerUrl: 'https://open-solar-coldroom-kit.yamesai.workers.dev/#beginner-guide',
    repoUrl: 'https://github.com/yamesAI/open-solar-coldroom-kit',
    overviewImg: './images/coldroom-5-pieces-overview.jpg',
    overviewAlt:
      'Open-source off-grid solar walk-in cold room cutaway showing 5 numbered pieces: Roof Solar Panels, 10 cm Insulated Cold Box, Salt-Water Ice Jugs Thermal Battery, 12V/24V DC Cooler and Fan, and Exterior Brain Box with 3 Probes and Door Switch',
    stepsImg: './images/coldroom-step-by-step-guide.jpg',
    stepsAlt:
      '4-step solar cold room assembly sheet: Mix salt-water jugs leaving 10% air gap, 0C crushed-ice probe test, stack jugs with airflow channels and magnetic door switch, and Battery First then Solar Panel order with 40A red-wire fuse',
    stepsCaption:
      '10% ice-jug expansion gap, 0.0 °C ice-water probe check, jug airflow spacers, & Battery-First solar wiring order.',
  },
];

export const UNIVERSAL_PHOTO_PROMPT = `I am a complete beginner building an open-source solar/alternative-energy hardware kit and have NOT turned on battery or solar power yet. Please inspect this bright overhead photo of my wiring before I apply power:
1. Are any bare copper wire strands sticking out of terminals where they could short together?
2. Is the main DC safety fuse placed cleanly on the RED (+) battery lead close to the battery?
3. Do all RED (+) and BLACK (-) wires match the + and - markings on the power converter, charge controller, and electronics?
4. Do you see anything loose, backward, missing insulation, or unsafe?
Give me a clear PASS or STOP checklist in plain everyday English.`;
