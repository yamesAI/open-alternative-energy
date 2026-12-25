// SPDX-License-Identifier: MIT
// Verified GitHub & Hugging Face open-source projects integrated or compatible across all kits.

export type EcoCategory = 'all' | 'bioacoustics' | 'vision_ai' | 'solar_hw' | 'flashers_data';

export interface EcoResource {
  name: string;
  platform: 'Hugging Face' | 'GitHub';
  category: Exclude<EcoCategory, 'all'>;
  kits: string[];
  url: string;
  whatItIs: string;
  howWeUseIt: string;
}

export const ECOSYSTEM_RESOURCES: EcoResource[] = [
  {
    name: 'Open-Meteo Weather & Solar Radiation API',
    platform: 'GitHub',
    category: 'flashers_data',
    kits: ['All 3 Kits (Live Above!)'],
    url: 'https://github.com/open-meteo/open-meteo',
    whatItIs: 'Open-source global weather, geocoding, and solar irradiance API with free non-commercial access and zero API keys.',
    howWeUseIt: 'Integrated live right on this Home Page so builders in any town can size solar panels, ice-jug banks, and frost protection from real 7-day local data.',
  },
  {
    name: 'Perch 2.0 (Bioacoustics Foundation Model)',
    platform: 'Hugging Face',
    category: 'bioacoustics',
    kits: ['Kit 03 · Permaculture BioHub'],
    url: 'https://huggingface.co/papers/2508.04665',
    whatItIs: 'Open multi-taxa bioacoustics model classifying ~15,000 vocalizing wildlife species with strong transfer-learning audio embeddings.',
    howWeUseIt: 'Optional companion model for identifying returning birds, amphibians, and wildlife from habitat surveys alongside our privacy-safe ESP32 ACI counter.',
  },
  {
    name: 'BirdSet Dataset & Bird-MAE Models',
    platform: 'Hugging Face',
    category: 'bioacoustics',
    kits: ['Kit 03 · Permaculture BioHub'],
    url: 'https://huggingface.co/datasets/DBD-research-group/BirdSet',
    whatItIs: 'Large-scale open avian bioacoustics benchmark dataset and pretrained Bird-MAE audio classifiers on Hugging Face.',
    howWeUseIt: 'Open calibration benchmark for validating seasonal biodiversity recovery (UN SDG 15) on agroforestry and food-forest plots.',
  },
  {
    name: 'Earth Species Project AVES-2',
    platform: 'Hugging Face',
    category: 'bioacoustics',
    kits: ['Kit 03 · Permaculture BioHub'],
    url: 'https://huggingface.co/EarthSpeciesProject/esp-aves2-sl-beats-bio',
    whatItIs: 'Open self-supervised bioacoustic encoder trained for cross-species ecological soundscapes.',
    howWeUseIt: 'Research upgrade path for measuring pollinator & acoustic soundscape richness without proprietary conservation clouds.',
  },
  {
    name: 'BirdNET-Pi & BirdNET-Analyzer',
    platform: 'GitHub',
    category: 'bioacoustics',
    kits: ['Kit 03 · Permaculture BioHub'],
    url: 'https://github.com/Nachtzuster/BirdNET-Pi',
    whatItIs: 'Real-time TFLite acoustic bird species classifier designed to run offline on a Raspberry Pi Zero 2 W, Pi 4, or Pi 5.',
    howWeUseIt: 'Drop-in offline Raspberry Pi companion next to our 12 V solar BioHub for community farms wanting species-level bird logs.',
  },
  {
    name: 'Transformers.js v3+ (In-Browser WebGPU AI)',
    platform: 'GitHub',
    category: 'vision_ai',
    kits: ['All 3 Kits'],
    url: 'https://github.com/huggingface/transformers.js',
    whatItIs: 'Runs Hugging Face Transformers models directly inside the user’s browser via WebGPU/WASM with zero backend server.',
    howWeUseIt: 'Foundation for future 100% private, offline-in-browser wiring safety photo inspection and crop leaf-health checks.',
  },
  {
    name: 'Gemma 4 Edge & SmolVLM Vision Models',
    platform: 'Hugging Face',
    category: 'vision_ai',
    kits: ['All 3 Kits'],
    url: 'https://huggingface.co/google/gemma-4-E4B-it',
    whatItIs: 'Open multimodal (vision + audio + text) edge models (Gemma 4 E2B/E4B & SmolVLM 250M–500M) small enough to run locally on laptops and phones.',
    howWeUseIt: 'Power local, zero-cloud execution of our 30-Second Phone Photo Safety Check prompt before beginners ever plug in a battery.',
  },
  {
    name: 'AgriLLM QA & Natural Farming Datasets',
    platform: 'Hugging Face',
    category: 'bioacoustics',
    kits: ['Kit 03 · Permaculture BioHub'],
    url: 'https://huggingface.co/datasets/AI71ai/agrillm-qa-eval-800',
    whatItIs: 'Open agronomic, no-till soil health, and natural-farming Q&A datasets published on Hugging Face.',
    howWeUseIt: 'Reference corpus for offline regenerative-agriculture guidance and soil-moisture crop threshold tables.',
  },
  {
    name: 'Libre Solar MPPT Charge Controller & BMS',
    platform: 'GitHub',
    category: 'solar_hw',
    kits: ['All 3 Kits (Open Hardware Path)'],
    url: 'https://github.com/LibreSolar/mppt-2420-hc',
    whatItIs: 'Open-hardware MPPT solar charge controller (mppt-2420-hc) and 16S LiFePO4 BMS (bms-c1) with full KiCad schematics and open firmware.',
    howWeUseIt: 'True open-hardware upgrade path for workshops that want to replace off-the-shelf solar controllers and BMS boards with fully repairable open PCBs.',
  },
  {
    name: 'VESC Open Motor Control Firmware (bldc)',
    platform: 'GitHub',
    category: 'solar_hw',
    kits: ['Kit 01 · 48V E-Bike Kit'],
    url: 'https://github.com/vedderb/bldc',
    whatItIs: 'Industry-standard open-source Field-Oriented Control (FOC) electric motor controller firmware.',
    howWeUseIt: 'Drives the 48 V rear hub motor smoothly over UART from our MIT-licensed ESP32/Pico 2 safety brain without proprietary lock-in.',
  },
  {
    name: 'Meshtastic Off-Grid LoRa Firmware',
    platform: 'GitHub',
    category: 'flashers_data',
    kits: ['Kit 03 · Permaculture BioHub'],
    url: 'https://github.com/meshtastic/firmware',
    whatItIs: 'Open-source long-range off-grid LoRa mesh networking firmware for solar-powered ESP32/nRF52 nodes.',
    howWeUseIt: 'Enables rural farms and forest corridors without cellular coverage to relay $PBH,1 soil and biodiversity alerts across 2–10+ km.',
  },
  {
    name: 'ESP Web Tools & esptool-js (Browser Flashers)',
    platform: 'GitHub',
    category: 'flashers_data',
    kits: ['All 3 Kits'],
    url: 'https://github.com/esphome/esp-web-tools',
    whatItIs: 'Browser Web Serial tools that flash ESP32 microcontrollers in one click with zero IDE, Python, or drivers.',
    howWeUseIt: 'Eliminates the coding wall for beginners—paired with automated GitHub Actions firmware build workflows across all 3 kit repositories.',
  },
];
