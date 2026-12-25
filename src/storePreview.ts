// SPDX-License-Identifier: MIT
// Transparent Social Enterprise Store Preview & "100% Net Proceeds to NGO" Calculator.
// Note: Preview/planning model only — commercial sales launch only after ring-fenced PBC
// incorporation, product-liability insurance, and applicable SKU compliance testing.

export type StoreSkuId = 'dev_pack' | 'biohub_box' | 'edu_5pack';

export interface StoreSku {
  id: StoreSkuId;
  wave: string;
  name: string;
  subtitle: string;
  complianceNote: string;
  retailUsd: number;
  cogsUsd: number;
  complianceReserveUsd: number;
  fulfillmentFeesUsd: number;
  netToNgoUsd: number;
}

export interface ProceedsBreakdown {
  sku: StoreSku;
  qty: number;
  grossUsd: number;
  cogsUsd: number;
  complianceReserveUsd: number;
  fulfillmentFeesUsd: number;
  netToNgoUsd: number;
  ngoSharePct: number;
  coliformTestsFundedEst: number;
  communityBrainKitsFundedEst: number;
}

export const WAVE1_SKUS: readonly StoreSku[] = [
  {
    id: 'dev_pack',
    wave: 'WAVE 1 · LOW-VOLTAGE 5V/12V',
    name: 'OSAE Universal Brain & Sensor Dev Pack',
    subtitle: 'Pre-flashed ESP32 + Pico 2, INA219, DS18B20, MOSFETs, 1N4007, WAGO 221 & laminated 10-poster deck + EN/ES/FR cards.',
    complianceNote: 'Pre-certified RF modules (FCC/CE); no lithium batteries shipped.',
    retailUsd: 59,
    cogsUsd: 23,
    complianceReserveUsd: 8,
    fulfillmentFeesUsd: 7,
    netToNgoUsd: 21,
  },
  {
    id: 'biohub_box',
    wave: 'WAVE 1 · SAFEST 12V FIRST BUILD',
    name: 'Kit 03 Permaculture BioHub 12 V Starter Box',
    subtitle: 'IP65 pre-drilled enclosure, capacitive soil probe, 12 V NC drip valve, 5 A fuse harness, brain & posters (buy battery locally).',
    complianceNote: '12 V extra-low-voltage DC only; ships without hazmat lithium pack.',
    retailUsd: 89,
    cogsUsd: 38,
    complianceReserveUsd: 11,
    fulfillmentFeesUsd: 10,
    netToNgoUsd: 30,
  },
  {
    id: 'edu_5pack',
    wave: 'WAVE 1 · SCHOOLS & CO-OPS',
    name: 'University / Makerspace 5-Kit Classroom Pack',
    subtitle: 'Five Universal Brain & Sensor Dev Packs + 5 laminated poster sets + workshop facilitator handbook for STEM & agroecology classes.',
    complianceNote: 'Ideal for Crowd Supply / institutional PO fulfillment; zero mains AC.',
    retailUsd: 349,
    cogsUsd: 145,
    complianceReserveUsd: 38,
    fulfillmentFeesUsd: 26,
    netToNgoUsd: 140,
  },
] as const;

export function calculateStoreProceeds(skuId: StoreSkuId, quantity: number): ProceedsBreakdown {
  const sku = WAVE1_SKUS.find((s) => s.id === skuId) ?? WAVE1_SKUS[0];
  const qty = Math.max(1, Math.min(100, Math.round(quantity || 1)));

  const grossUsd = sku.retailUsd * qty;
  const cogsUsd = sku.cogsUsd * qty;
  const complianceReserveUsd = sku.complianceReserveUsd * qty;
  const fulfillmentFeesUsd = sku.fulfillmentFeesUsd * qty;
  const netToNgoUsd = sku.netToNgoUsd * qty;
  const ngoSharePct = Number(((netToNgoUsd / Math.max(1, grossUsd)) * 100).toFixed(1));

  // Modeled community program impact (unverified planning ratios):
  // ~$12 per certified Coliform/E. coli presence-absence test vial pack; ~$35 per subsidized rural controller kit
  const coliformTestsFundedEst = Math.floor(netToNgoUsd / 12);
  const communityBrainKitsFundedEst = Math.floor(netToNgoUsd / 35);

  return {
    sku,
    qty,
    grossUsd,
    cogsUsd,
    complianceReserveUsd,
    fulfillmentFeesUsd,
    netToNgoUsd,
    ngoSharePct,
    coliformTestsFundedEst,
    communityBrainKitsFundedEst,
  };
}
