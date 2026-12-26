// SPDX-License-Identifier: MIT
// Complete 11-SKU OpenSourceAlternativeEnergy Social Enterprise Hardware Catalog.
// Every SKU ships WITHOUT lithium batteries or mains AC parts (zero UN3480 hazmat),
// and all Wave 1 single-unit kits stay under EUR 150 for seamless Lectronz EU IOSS VAT.

export type ShopCategory = 'all' | 'agroecology' | 'water_garden' | 'bundles_posters';

export interface ShopSku {
  sku: string;
  id: string;
  category: Exclude<ShopCategory, 'all'>;
  wave: string;
  name: string;
  shortTagline: string;
  image: string;
  simUrl: string;
  repoUrl: string;
  whatsInBox: string[];
  buyLocallyNote: string;
  complianceBadge: string;
  hsCode: string;
  weightGrams: number;
  euIossEligible: boolean;
  shops: ('Direct' | 'Tindie' | 'Lectronz' | 'Etsy' | 'GroupGets' | 'B2B/PO')[];
  retailUsd: number;
  cogsUsd: number;
  complianceReserveUsd: number;
  fulfillmentFeesUsd: number;
  netToNgoUsd: number;
}

export const SHOP_CATALOG: readonly ShopSku[] = [
  {
    sku: 'OSAE-POSTERS-14',
    id: 'posters_14',
    category: 'bundles_posters',
    wave: 'DAY-1 ZERO-REGULATION BESTSELLER',
    name: 'Laminated 14-Poster Workshop Deck + EN/ES/FR Shopkeeper Card Book',
    shortTagline: 'Waterproof tear-proof IKEA/iFixit visual assembly sheets for all 6 kits + trilingual local hardware shopping cards.',
    image: './images/agro-3-modules-overview.jpg',
    simUrl: 'https://open-alternative-energy.yamesai.workers.dev/',
    repoUrl: 'https://github.com/yamesAI/open-alternative-energy',
    whatsInBox: [
      '14× waterproof laminated A3/Tabloid polarity-verified build posters',
      'Trilingual EN / ES / FR "Show This to the Shopkeeper" pocket card ring',
      'Safety checklist & phone-photo AI wiring verification card',
      '100% plastic-free recycled kraft mailer',
    ],
    buyLocallyNote: 'Zero electronics included — use with free MIT GitHub plans & local hardware stores.',
    complianceBadge: 'Printed educational media · Zero electronics / zero customs delay',
    hsCode: '4911.99.80',
    weightGrams: 420,
    euIossEligible: true,
    shops: ['Direct', 'Etsy', 'B2B/PO'],
    retailUsd: 29,
    cogsUsd: 9,
    complianceReserveUsd: 2,
    fulfillmentFeesUsd: 5,
    netToNgoUsd: 13,
  },
  {
    sku: 'OSAE-BRAIN-01',
    id: 'universal_brain',
    category: 'bundles_posters',
    wave: 'WAVE 1 · UNIVERSAL CORE (5V/12V)',
    name: 'OSAE Universal Brain & Sensor Dev Pack (ESP32 + Pico 2)',
    shortTagline: 'One pre-flashed controller pack that runs ALL 6 open-source kits — zero coding or soldering required.',
    image: './images/agro-step-by-step-guide.jpg',
    simUrl: 'https://open-alternative-energy.yamesai.workers.dev/#flasher',
    repoUrl: 'https://github.com/yamesAI/open-agroecology-modules',
    whatsInBox: [
      '1× Pre-flashed ESP32-WROOM-32 DevKitC (FCC/CE pre-certified module)',
      '1× Pre-flashed Raspberry Pi Pico 2 (RP2350)',
      '1× 0.96" I2C OLED + 1× 12 V→5 V 3 A buck converter',
      '2× 12 V 15 A logic-level MOSFET boards + 4× 1N5408 flyback diodes',
      '10 A inline blade fuse holder + WAGO 221 lever connectors + quick-start poster',
    ],
    buyLocallyNote: 'Buy 12 V solar panel & sealed LiFePO4 battery locally using included Shopkeeper Card.',
    complianceBadge: 'Pre-certified RF modules · 5 V/12 V DC eval kit · Zero lithium hazmat',
    hsCode: '8543.70.98',
    weightGrams: 340,
    euIossEligible: true,
    shops: ['Direct', 'Tindie', 'Lectronz', 'Etsy'],
    retailUsd: 59,
    cogsUsd: 22,
    complianceReserveUsd: 8,
    fulfillmentFeesUsd: 7,
    netToNgoUsd: 22,
  },
  {
    sku: 'OSAE-AGRO-M1',
    id: 'agro_dryer',
    category: 'agroecology',
    wave: 'WAVE 1 · #1 DEMAND GAP (9.7/10)',
    name: 'Solar Crop, Coffee, Cacao & Seed Dryer Controller Kit',
    shortTagline: 'Stops 30–50% harvest mold/aflatoxin loss with dual SHT40 sensors, night-dew servo damper & ≤38 °C seed protection.',
    image: './images/agro-3-modules-overview.jpg',
    simUrl: 'https://open-agroecology-modules.yamesai.workers.dev/',
    repoUrl: 'https://github.com/yamesAI/open-agroecology-modules',
    whatsInBox: [
      'Pre-flashed ESP32 brain + 0.96" OLED + 12 V→5 V buck + 10 A red-wire fuse',
      '2× IP67 sintered-PTFE SHT40 intake/exhaust temp & humidity probes',
      '2× 12 V dual-ball-bearing 120 mm exhaust fans + 1× MG996R metal-gear damper servo',
      'MOSFET switch board + 1N5408 diodes + laminated wiring & food-safety posters',
    ],
    buyLocallyNote: 'Build wooden cabinet, UV poly glazing & stone heat bed locally (lumber/hardware shop).',
    complianceBadge: '12 V DC maker kit · Zero lithium shipped · Ships worldwide',
    hsCode: '9032.89.60',
    weightGrams: 760,
    euIossEligible: true,
    shops: ['Direct', 'Tindie', 'Lectronz', 'Etsy'],
    retailUsd: 89,
    cogsUsd: 36,
    complianceReserveUsd: 10,
    fulfillmentFeesUsd: 10,
    netToNgoUsd: 33,
  },
  {
    sku: 'OSAE-AGRO-M2',
    id: 'agro_nursery',
    category: 'agroecology',
    wave: 'WAVE 1 · AGROFORESTRY #1 (9.6/10)',
    name: 'Agroforestry Tree Nursery VPD Mist Controller Kit',
    shortTagline: 'Precision daytime VPD-driven 5–15 s mist bursts + 14-day outplanting hardening; saves 50–75% water vs sprinklers.',
    image: './images/agro-3-modules-overview.jpg',
    simUrl: 'https://open-agroecology-modules.yamesai.workers.dev/',
    repoUrl: 'https://github.com/yamesAI/open-agroecology-modules',
    whatsInBox: [
      'Pre-flashed ESP32 brain + OLED + 2× 12 V MOSFET boards + 10 A fuse',
      'IP67 SHT40 canopy probe + 3D-printed PETG radiation shield',
      'BH1750 daylight lux sensor + gold-plated artificial leaf-wetness pad',
      '12 V Normally-Closed water solenoid + 120-mesh strainer + 6× 0.2 mm brass mist nozzles',
    ],
    buyLocallyNote: 'Pair with any local 12 V backpack-sprayer diaphragm pump & 12 V solar kit.',
    complianceBadge: '12 V DC maker kit · Fail-closed NC valve · Zero lithium shipped',
    hsCode: '9032.89.60',
    weightGrams: 820,
    euIossEligible: true,
    shops: ['Direct', 'Tindie', 'Lectronz', 'Etsy'],
    retailUsd: 109,
    cogsUsd: 46,
    complianceReserveUsd: 12,
    fulfillmentFeesUsd: 11,
    netToNgoUsd: 40,
  },
  {
    sku: 'OSAE-AGRO-M3',
    id: 'agro_compost_biochar',
    category: 'agroecology',
    wave: 'WAVE 1 · SOIL FERTILITY & CARBON',
    name: 'Compost ASP Blower & Kon-Tiki Biochar Thermal Monitor Kit',
    shortTagline: 'Logs ≥55 °C pathogen-kill hours, auto-cools compost above 68 °C, & monitors 450–650 °C biochar pyrolysis.',
    image: './images/agro-3-modules-overview.jpg',
    simUrl: 'https://open-agroecology-modules.yamesai.workers.dev/',
    repoUrl: 'https://github.com/yamesAI/open-agroecology-modules',
    whatsInBox: [
      'Pre-flashed ESP32 brain + OLED + 12 V MOSFET blower driver + 10 A fuse',
      'Waterproof DS18B20 core sensor + 4.7 kΩ pull-up + PETG T-handle cap',
      '1 m stainless-braided K-type thermocouple (800 °C) + MAX6675 SPI board',
      'Laminated Compost PFRP & Outdoor Biochar Safety Poster Deck',
    ],
    buyLocallyNote: 'Buy 1 m 8 mm stainless tube, 50 mm PVC pipe & 12 V marine bilge blower at local hardware shop.',
    complianceBadge: '12 V DC eval/maker kit · Outdoor kiln use only · Zero lithium',
    hsCode: '9025.80.10',
    weightGrams: 540,
    euIossEligible: true,
    shops: ['Direct', 'Tindie', 'Lectronz', 'Etsy'],
    retailUsd: 95,
    cogsUsd: 39,
    complianceReserveUsd: 11,
    fulfillmentFeesUsd: 10,
    netToNgoUsd: 35,
  },
  {
    sku: 'OSAE-AGRO-M4',
    id: 'agro_fluxbox',
    category: 'agroecology',
    wave: 'WAVE 1 · REPLACES $15K LI-COR',
    name: 'Open FluxBox Soil CO₂ Respiration & Infiltration Lab Kit',
    shortTagline: 'Genuine Sensirion SCD41 NDIR CO₂ + BME280 + mixing fan for repeatable field soil-biology benchmarking.',
    image: './images/agro-modules-4-5-6-overview.jpg',
    simUrl: 'https://open-agroecology-modules.yamesai.workers.dev/',
    repoUrl: 'https://github.com/yamesAI/open-agroecology-modules',
    whatsInBox: [
      'Pre-flashed ESP32 brain + OLED + USB-C data cable + 12 V→5 V buck',
      'Genuine Sensirion SCD41 true optical NDIR CO₂ sensor + BME280 barometric sensor',
      '5 V 40 mm low-turbulence chamber mixing fan + PETG sensor flange + EPDM foam gasket',
      'Laminated FluxBox Calibration & Single-Ring Infiltration Guide (verified: false notice)',
    ],
    buyLocallyNote: 'Cut a 15 cm piece of standard 200 mm (8") PVC pipe locally for the soil collar.',
    complianceBadge: 'Educational citizen-science kit · Not certified carbon-credit MRV',
    hsCode: '9027.10.20',
    weightGrams: 460,
    euIossEligible: true,
    shops: ['Direct', 'Tindie', 'Lectronz', 'GroupGets'],
    retailUsd: 129,
    cogsUsd: 58,
    complianceReserveUsd: 14,
    fulfillmentFeesUsd: 12,
    netToNgoUsd: 45,
  },
  {
    sku: 'OSAE-AGRO-M5',
    id: 'agro_silvopasture',
    category: 'agroecology',
    wave: 'WAVE 1 · SILVOPASTURE & GRAZING',
    name: 'Silvopasture Non-Contact Fence & Water-Trough Guardian Kit',
    shortTagline: 'Zero-subscription LoRa monitor for existing certified electric fences + ultrasonic livestock trough level & paddock rest.',
    image: './images/agro-modules-4-5-6-overview.jpg',
    simUrl: 'https://open-agroecology-modules.yamesai.workers.dev/',
    repoUrl: 'https://github.com/yamesAI/open-agroecology-modules',
    whatsInBox: [
      'Pre-flashed ESP32 brain + SX1262 LoRa 868/915 MHz radio + SMA antenna',
      'Insulated non-contact copper pickup saddle + 10 MΩ / 3.3 V TVS opto-isolated clamp board',
      'IP67 JSN-SR04T waterproof ultrasonic trough probe + 12 V piezo alert siren',
      '10 A fuse + laminated Non-Contact Isolation Safety Poster',
    ],
    buyLocallyNote: 'Monitors an EXISTING IEC 60335-2-76 certified energizer only. Pair with a 2nd SX1262/Meshtastic node or local LoRa gateway at the farmhouse.',
    complianceBadge: 'Non-contact isolated monitor ONLY · Zero shock generator · Zero lithium',
    hsCode: '9030.33.38',
    weightGrams: 590,
    euIossEligible: true,
    shops: ['Direct', 'Tindie', 'Lectronz'],
    retailUsd: 99,
    cogsUsd: 41,
    complianceReserveUsd: 11,
    fulfillmentFeesUsd: 10,
    netToNgoUsd: 37,
  },
  {
    sku: 'OSAE-AGRO-M6',
    id: 'agro_ipm_trap',
    category: 'agroecology',
    wave: 'WAVE 1 · ZERO-PESTICIDE IPM',
    name: 'Zero-Pesticide Solar Pheromone IPM Camera Trap Kit',
    shortTagline: 'Dawn/dusk ESP32-S3-CAM sticky-card capture + GDD bio-control timing; replaces $900 SaaS pest traps.',
    image: './images/agro-modules-4-5-6-overview.jpg',
    simUrl: 'https://open-agroecology-modules.yamesai.workers.dev/',
    repoUrl: 'https://github.com/yamesAI/open-agroecology-modules',
    whatsInBox: [
      'Pre-flashed ESP32-S3-CAM (PSRAM + OV2640 macro) + DS3231 RTC wake timer',
      '5 V diffused warm-white LED ring (zero UV bee-zapping!) + 12 V→5 V buck',
      '3D-printed PETG delta-trap camera ridge mount + 5× gridded sticky trap liners',
      'Laminated Pollinator-Safe Bio-Control Timing Guide',
    ],
    buyLocallyNote: 'Fold a scrap Coroplast yard sign into the delta roof & buy local target pheromone lures.',
    complianceBadge: '5 V/12 V DC maker kit · Pre-certified ESP32-S3 RF · Zero lithium',
    hsCode: '8525.89.30',
    weightGrams: 390,
    euIossEligible: true,
    shops: ['Direct', 'Tindie', 'Lectronz', 'Etsy'],
    retailUsd: 85,
    cogsUsd: 34,
    complianceReserveUsd: 10,
    fulfillmentFeesUsd: 9,
    netToNgoUsd: 32,
  },
  {
    sku: 'OSAE-BIOHUB-03',
    id: 'biohub_box',
    category: 'water_garden',
    wave: 'WAVE 1 · SAFEST FIRST BUILD',
    name: 'Kit 03 Permaculture & Biodiversity Hub 12 V Starter Box',
    shortTagline: 'Smart soil-moisture drip irrigation + privacy-safe bird & pollinator bio-acoustics in one IP65 box.',
    image: './images/biohub-5-pieces-overview.jpg',
    simUrl: 'https://open-permaculture-biohub-kit.yamesai.workers.dev/',
    repoUrl: 'https://github.com/yamesAI/open-permaculture-biohub-kit',
    whatsInBox: [
      'Pre-drilled IP65 junction box (bottom glands only) + pre-flashed ESP32 brain',
      '2× waterproof capacitive soil moisture probes + SHT40 microclimate probe',
      '12 V Normally-Closed drip solenoid + 1N4007 flyback diode + 5 A red-wire fuse',
      'I2S MEMS biodiversity microphone + laminated 2-poster set',
    ],
    buyLocallyNote: 'Pair with local 20–30 W 12 V solar panel & 12 V LiFePO4 battery.',
    complianceBadge: '12 V extra-low-voltage DC · Zero lithium shipped',
    hsCode: '9032.89.60',
    weightGrams: 790,
    euIossEligible: true,
    shops: ['Direct', 'Tindie', 'Lectronz', 'Etsy'],
    retailUsd: 89,
    cogsUsd: 38,
    complianceReserveUsd: 11,
    fulfillmentFeesUsd: 10,
    netToNgoUsd: 30,
  },
  {
    sku: 'OSAE-COLDROOM-02',
    id: 'coldroom_ctrl',
    category: 'water_garden',
    wave: 'WAVE 1 · SOLAR COLD CHAIN (PCM)',
    name: 'Kit 02 Solar Cold Room Thermal PCM Controller & Dual-Probe Pack',
    shortTagline: 'Turns a used 12 V/24 V chest freezer + 4% salt-water ice jugs into an off-grid solar cold room with 300 s compressor guard.',
    image: './images/coldroom-5-pieces-overview.jpg',
    simUrl: 'https://open-solar-coldroom-kit.yamesai.workers.dev/',
    repoUrl: 'https://github.com/yamesAI/open-solar-coldroom-kit',
    whatsInBox: [
      'Pre-flashed ESP32 brain + 0.96" OLED + 12 V→5 V buck + 10 A red-wire fuse',
      '2× waterproof SS304 DS18B20 probes (air box + salt-water ice-jug PCM core)',
      '12 V 15 A logic-level MOSFET / SSR control stage + 300 s anti-short-cycle firmware',
      'Door-open reed switch alarm + laminated EN/ES/FR Cold Room posters & Shopkeeper Cards',
    ],
    buyLocallyNote: 'Source used 12 V/24 V DC freezer (or AC freezer w/ licensed electrician), 4% salt-water jugs & 12 V solar locally.',
    complianceBadge: '12 V DC controller kit · Licensed tech required for any mains AC relay · Zero lithium',
    hsCode: '9032.89.60',
    weightGrams: 520,
    euIossEligible: true,
    shops: ['Direct', 'Tindie', 'Lectronz', 'Etsy'],
    retailUsd: 79,
    cogsUsd: 32,
    complianceReserveUsd: 9,
    fulfillmentFeesUsd: 9,
    netToNgoUsd: 29,
  },
  {
    sku: 'OSAE-WATER-05',
    id: 'water_uvc_pack',
    category: 'water_garden',
    wave: 'WAVE 1 · CLEAN WATER SAFETY PACK',
    name: 'Kit 05 Rainwater UV-C Controller, NC Valve & Coliform Test Pack',
    shortTagline: 'Fail-safe UV-C current guard, flow/turbidity interlocks, 12 V NC shutoff valve, & 2× Coliform/E. coli lab vials.',
    image: './images/water-5-pieces-overview.jpg',
    simUrl: 'https://open-solar-rainwater-purifier-kit.yamesai.workers.dev/',
    repoUrl: 'https://github.com/yamesAI/open-solar-rainwater-purifier-kit',
    whatsInBox: [
      'Pre-flashed ESP32 brain + INA219 UV-C current monitor + Hall flow sensor',
      '12 V Normally-Closed food-grade brass/nylon shutoff valve + 1N4007 diode + 10 A fuse',
      '2× Coliform / E. coli presence-absence water test vials (mandatory safety verification)',
      'Laminated EN/ES/FR Shopkeeper Cards & Safety Posters',
    ],
    buyLocallyNote: 'CONTROLLER PACK ONLY: Source 10" 5 µm sediment + 1 µm carbon housings & sealed 265–275 nm UV-C LED chamber locally. NOT NSF-55 certified.',
    complianceBadge: 'Experimental water-controller kit · Mandatory Coliform test before drinking',
    hsCode: '9032.89.60',
    weightGrams: 840,
    euIossEligible: true,
    shops: ['Direct', 'Tindie', 'Lectronz'],
    retailUsd: 119,
    cogsUsd: 49,
    complianceReserveUsd: 15,
    fulfillmentFeesUsd: 12,
    netToNgoUsd: 43,
  },
  {
    sku: 'OSAE-COOP-6IN1',
    id: 'coop_6in1_bundle',
    category: 'bundles_posters',
    wave: 'SCHOOLS · PDC · CO-OPS · 14–18 DAY LEAD',
    name: 'Complete 6-in-1 Regenerative Farm & School Workshop Bundle',
    shortTagline: '3× Universal Brains + ALL 6 Agroecology Module Sensor Packs + 14 laminated posters + facilitator curriculum.',
    image: './images/agro-modules-4-5-6-overview.jpg',
    simUrl: 'https://open-agroecology-modules.yamesai.workers.dev/',
    repoUrl: 'https://github.com/yamesAI/open-agroecology-modules',
    whatsInBox: [
      '3× Pre-flashed ESP32 + 2× Raspberry Pi Pico 2 shared brains + OLEDs & MOSFETs',
      'Complete sensor & actuator kits for ALL 6 Agroecology Modules (M1–M6)',
      'Full 14-poster waterproof laminated workshop deck + EN/ES/FR Shopkeeper Cards',
      'Printable 2-day workshop facilitator handbook & institutional PO receipt',
    ],
    buyLocallyNote: 'Lead time: 14–18 days Air DDP for 1–25 bundles. Ideal for universities, Permaculture Design Courses (PDC), & NGO pilots.',
    complianceBadge: 'Institutional/educational B2B bundle · Zero lithium hazmat',
    hsCode: '9023.00.00',
    weightGrams: 3450,
    euIossEligible: false,
    shops: ['Direct', 'B2B/PO'],
    retailUsd: 495,
    cogsUsd: 215,
    complianceReserveUsd: 55,
    fulfillmentFeesUsd: 35,
    netToNgoUsd: 190,
  },
] as const;

export interface CartSummary {
  totalUnits: number;
  grossUsd: number;
  cogsUsd: number;
  complianceReserveUsd: number;
  fulfillmentFeesUsd: number;
  netToNgoUsd: number;
  ngoSharePct: number;
  coliformTestsFunded: number;
  ruralBrainKitsFunded: number;
  totalWeightGrams: number;
}

export function calculateCartSummary(items: Array<{ sku: string; qty: number }>): CartSummary {
  let totalUnits = 0;
  let grossUsd = 0;
  let cogsUsd = 0;
  let complianceReserveUsd = 0;
  let fulfillmentFeesUsd = 0;
  let netToNgoUsd = 0;
  let totalWeightGrams = 0;

  for (const item of items) {
    const found = SHOP_CATALOG.find((s) => s.sku === item.sku);
    const qty = Math.max(0, Math.min(200, Math.round(item.qty || 0)));
    if (!found || qty <= 0) continue;
    totalUnits += qty;
    grossUsd += found.retailUsd * qty;
    cogsUsd += found.cogsUsd * qty;
    complianceReserveUsd += found.complianceReserveUsd * qty;
    fulfillmentFeesUsd += found.fulfillmentFeesUsd * qty;
    netToNgoUsd += found.netToNgoUsd * qty;
    totalWeightGrams += found.weightGrams * qty;
  }

  const ngoSharePct = grossUsd > 0 ? Number(((netToNgoUsd / grossUsd) * 100).toFixed(1)) : 0;
  return {
    totalUnits,
    grossUsd,
    cogsUsd,
    complianceReserveUsd,
    fulfillmentFeesUsd,
    netToNgoUsd,
    ngoSharePct,
    coliformTestsFunded: Math.floor(netToNgoUsd / 12),
    ruralBrainKitsFunded: Math.floor(netToNgoUsd / 35),
    totalWeightGrams,
  };
}
