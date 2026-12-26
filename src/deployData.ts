// SPDX-License-Identifier: MIT
// Priority High-Need Pilot Regions, Transparent Campaign Budget Engine,
// and Train-the-Trainer Field Representative Deployment Models.

import { SHOP_CATALOG } from './shopCatalog.ts';
import { calculateBulkRun } from './sourcingData.ts';

export type NeedFocus = 'food_drying' | 'agroforestry_soil' | 'water_resilience';
export type FieldRepModel = 'local_ambassador' | 'visiting_rep_plus_local' | 'rotary_vtt_team';

export interface KitAllocation {
  sku: string;
  qty: number;
}

export interface PilotRegion {
  id: string;
  name: string;
  corridor: string;
  languages: string;
  focus: NeedFocus;
  documentedNeed: string;
  matchedKits: KitAllocation[];
  householdsTarget: number;
  recommendedGrant: string;
  localPartnerArchetypes: string[];
  defaultRepModel: FieldRepModel;
  daysOnSite: number;
  safetyAndCustomsNote: string;
}

export const PILOT_REGIONS: readonly PilotRegion[] = [
  {
    id: 'oaxaca-chiapas-coffee',
    name: 'Oaxaca & Chiapas Smallholder Coffee & Cacao Belt',
    corridor: 'Southern Mexico (Sierra Norte / Soconusco)',
    languages: 'Spanish (ES) + Zapotec / Tzotzil local co-leads',
    focus: 'food_drying',
    documentedNeed: 'Cloud-forest rain during harvest causes 25–45% mold/ochratoxin loss on patio-dried coffee & cacao; farmers lose specialty-grade premiums.',
    matchedKits: [
      { sku: 'OSAE-AGRO-M1', qty: 10 },
      { sku: 'OSAE-AGRO-M3', qty: 4 },
      { sku: 'OSAE-POSTERS-14', qty: 10 },
    ],
    householdsTarget: 120,
    recommendedGrant: 'GlobalGiving Accelerator ($10K–$15K) or UNDP GEF SGP Mexico',
    localPartnerArchetypes: ['Indigenous Coffee Co-ops (e.g. CEPCO-style)', 'Permaculture Schools', 'Local Rotary Host Club'],
    defaultRepModel: 'visiting_rep_plus_local',
    daysOnSite: 7,
    safetyAndCustomsNote: 'Zero-lithium air/courier kits; buy 12 V LiFePO4 batteries, timber & UV greenhouse film in Oaxaca City with ES Shopkeeper Cards.',
  },
  {
    id: 'rift-valley-kenya-cold-agro',
    name: 'Rift Valley & Central Kenya Smallholder Veg, Dairy & Tree Nurseries',
    corridor: 'Kenya (Nakuru / Nyeri / Kisumu)',
    languages: 'English (EN) + Swahili local co-leads',
    focus: 'food_drying',
    documentedNeed: '30–40% post-harvest horticultural spoilage before market day + high seedling mortality in community reforestation nurseries during dry spells.',
    matchedKits: [
      { sku: 'OSAE-AGRO-M1', qty: 8 },
      { sku: 'OSAE-AGRO-M2', qty: 6 },
      { sku: 'OSAE-WATER-05', qty: 6 },
      { sku: 'OSAE-COOP-6IN1', qty: 2 },
    ],
    householdsTarget: 260,
    recommendedGrant: 'Rotary Global Grant ($30K+ w/ Host Club & VTT) or UNDP GEF SGP Kenya (up to $50K)',
    localPartnerArchetypes: ['Kenyan Women Farmer CBOs', 'Rotary Club Host Sponsor', 'County Agricultural Extension'],
    defaultRepModel: 'rotary_vtt_team',
    daysOnSite: 10,
    safetyAndCustomsNote: 'Mandatory Coliform/E. coli testing (included vials + local health lab) on all Kit 05 rainwater units; source 12 V solar & chest freezers in Nairobi/Nakuru.',
  },
  {
    id: 'sahel-agroforestry-nurseries',
    name: 'Sahel & Northern Senegal Dryland Agroforestry & Silvopasture Corridor',
    corridor: 'Senegal / Mali / Niger Green Wall Belt',
    languages: 'French (FR) + Wolof / Pulaar local co-leads',
    focus: 'agroforestry_soil',
    documentedNeed: 'Extreme VPD (>3.5 kPa) and water scarcity kill >50% of nursery tree seedlings before planting; pastoralists face trough dry-outs & grazing pressure.',
    matchedKits: [
      { sku: 'OSAE-AGRO-M2', qty: 10 },
      { sku: 'OSAE-AGRO-M5', qty: 6 },
      { sku: 'OSAE-BIOHUB-03', qty: 6 },
      { sku: 'OSAE-POSTERS-14', qty: 12 },
    ],
    householdsTarget: 300,
    recommendedGrant: 'UNDP GEF SGP ($25K–$50K) + Great Green Wall CSO Co-Funding',
    localPartnerArchetypes: ['Community Forest Nurseries', 'Women Agroforestry Associations', 'Local Agricultural Colleges'],
    defaultRepModel: 'visiting_rep_plus_local',
    daysOnSite: 10,
    safetyAndCustomsNote: 'All FR Shopkeeper Cards included; Module 5 fence monitors strictly non-contact on existing certified energizers only.',
  },
  {
    id: 'honduras-guatemala-water-milpa',
    name: 'Dry Corridor Honduras & Guatemala Rainwater & Seed-Saving Hubs',
    corridor: 'Central American Dry Corridor (Choluteca / Quiché)',
    languages: 'Spanish (ES) + Maya local co-leads',
    focus: 'water_resilience',
    documentedNeed: 'Seasonal drought forces reliance on stored rainwater tanks needing safe disinfection + humid harvest windows ruin heirloom maize/bean seed viability (>38 °C).',
    matchedKits: [
      { sku: 'OSAE-WATER-05', qty: 10 },
      { sku: 'OSAE-AGRO-M1', qty: 8 },
      { sku: 'OSAE-BIOHUB-03', qty: 6 },
      { sku: 'OSAE-POSTERS-14', qty: 10 },
    ],
    householdsTarget: 240,
    recommendedGrant: 'Rotary Global Grant ($30K+ WASH + Environment) or GlobalGiving',
    localPartnerArchetypes: ['Rural Water Boards (Juntas de Agua)', 'Campesino Seed Banks', 'Rotary WASH Action Group'],
    defaultRepModel: 'rotary_vtt_team',
    daysOnSite: 10,
    safetyAndCustomsNote: 'Water Boards MUST run 48h Coliform/E. coli test before approving potable use; every Kit 05 includes fail-closed NC shutoff valve.',
  },
  {
    id: 'northern-ghana-shea-mango',
    name: 'Northern Ghana Women’s Shea, Mango & Spice Solar Drying Co-ops',
    corridor: 'Northern Ghana (Tamale / Bolgatanga)',
    languages: 'English (EN) + Dagbani local co-leads',
    focus: 'food_drying',
    documentedNeed: 'Open-sun drying exposes mango, shea, and moringa to dust/aflatoxin and seasonal rains; women co-ops need affordable moisture-controlled solar dryers & soil biochar.',
    matchedKits: [
      { sku: 'OSAE-AGRO-M1', qty: 12 },
      { sku: 'OSAE-AGRO-M3', qty: 6 },
      { sku: 'OSAE-AGRO-M6', qty: 4 },
      { sku: 'OSAE-POSTERS-14', qty: 12 },
    ],
    householdsTarget: 200,
    recommendedGrant: 'UNDP GEF SGP Ghana (up to $30K–$50K) or GlobalGiving',
    localPartnerArchetypes: ['Women Shea & Fruit Processing Co-ops', 'Tamale Polytechnics / Makerspaces', 'Local CBOs'],
    defaultRepModel: 'visiting_rep_plus_local',
    daysOnSite: 8,
    safetyAndCustomsNote: 'Outdoor-only Kon-Tiki biochar protocol for M3; local carpenters build timber dryer frames on-site during Days 1–3.',
  },
  {
    id: 'andean-peru-bolivia-soil',
    name: 'Andean Peru & Bolivia Regenerative Soil, Compost & Native Seed Labs',
    corridor: 'Cusco / Puno / Altiplano',
    languages: 'Spanish (ES) + Quechua / Aymara local co-leads',
    focus: 'agroforestry_soil',
    documentedNeed: 'Degraded high-altitude soils and erratic frosts require community compost/biochar fertility, soil respiration tracking, and low-pesticide potato pest monitoring.',
    matchedKits: [
      { sku: 'OSAE-AGRO-M3', qty: 6 },
      { sku: 'OSAE-AGRO-M4', qty: 5 },
      { sku: 'OSAE-AGRO-M6', qty: 6 },
      { sku: 'OSAE-COOP-6IN1', qty: 2 },
    ],
    householdsTarget: 180,
    recommendedGrant: 'UNDP GEF SGP Peru/Bolivia or Agroecology Fund Co-op Grant',
    localPartnerArchetypes: ['Andean Agroecology Networks', 'Regional Agrarian Universities', 'Indigenous Community Councils'],
    defaultRepModel: 'visiting_rep_plus_local',
    daysOnSite: 8,
    safetyAndCustomsNote: 'Open FluxBox (M4) logged as citizen-science soil benchmark (verified: false — not certified carbon-credit MRV).',
  },
  {
    id: 'philippines-visayas-typhoon',
    name: 'Visayas & Mindanao Typhoon-Resilient Water, Copra & Biochar Hubs',
    corridor: 'Philippines (Leyte / Bohol / Northern Mindanao)',
    languages: 'English (EN) + Cebuano / Tagalog local co-leads',
    focus: 'water_resilience',
    documentedNeed: 'Frequent grid outages after typhoons cut drinking water & spoil coconut/cacao/fish harvests; off-grid 12 V rainwater UV-C + solar drying rebuilds local resilience.',
    matchedKits: [
      { sku: 'OSAE-WATER-05', qty: 10 },
      { sku: 'OSAE-AGRO-M1', qty: 8 },
      { sku: 'OSAE-BRAIN-01', qty: 8 },
      { sku: 'OSAE-POSTERS-14', qty: 10 },
    ],
    householdsTarget: 250,
    recommendedGrant: 'Rotary Disaster Resilience / Global Grant ($30K+) or GlobalGiving',
    localPartnerArchetypes: ['Barangay Resilience Committees', 'Local Technical Colleges', 'Rotary Host Clubs'],
    defaultRepModel: 'rotary_vtt_team',
    daysOnSite: 10,
    safetyAndCustomsNote: 'Storm-rated IP65 mounting with bottom cable glands; mandatory post-storm turbidity pre-filtration & Coliform testing.',
  },
  {
    id: 'appalachia-tribal-us-hubs',
    name: 'Appalachia & Rural / Tribal US Permaculture & Food-Sovereignty Hubs',
    corridor: 'Eastern Kentucky / West Virginia / Southwest Tribal Communities',
    languages: 'English (EN)',
    focus: 'agroforestry_soil',
    documentedNeed: 'Rural food-sovereignty co-ops, high-school ag programs, and small farms lack affordable off-grid greenhouse misting, seed dryers, and hands-on open soil labs.',
    matchedKits: [
      { sku: 'OSAE-COOP-6IN1', qty: 4 },
      { sku: 'OSAE-AGRO-M1', qty: 4 },
      { sku: 'OSAE-AGRO-M4', qty: 4 },
      { sku: 'OSAE-POSTERS-14', qty: 10 },
    ],
    householdsTarget: 150,
    recommendedGrant: 'USDA SARE Farmer/Rancher Grant, GlobalGiving, or Local Community Foundation',
    localPartnerArchetypes: ['Tribal Food Sovereignty Programs', 'County Extension / 4-H / FFA', 'Appalachian Permaculture Guilds'],
    defaultRepModel: 'local_ambassador',
    daysOnSite: 5,
    safetyAndCustomsNote: 'Zero international customs; local ambassador drives on-site for 5-day community build & school curriculum handover.',
  },
] as const;

export interface DeploymentBudget {
  totalKits: number;
  hardwareBulkCostUsd: number;
  localSolarAndMaterialsUsd: number;
  sparePartsAndLabReserveUsd: number;
  repTravelAndStipendUsd: number;
  localCoTrainerStipendUsd: number;
  remoteSupport90DayUsd: number;
  campaignFeeAndAuditUsd: number;
  totalCampaignTargetUsd: number;
  costPerHouseholdUsd: number;
  householdsTarget: number;
  recommendedFundingTrack: string;
  localSpendSharePct: number;
}

export function calculateDeploymentBudget(params: {
  kits: KitAllocation[];
  repModel: FieldRepModel;
  daysOnSite: number;
  householdsTarget: number;
  includeLocalSolarMaterials: boolean;
}): DeploymentBudget {
  const days = Math.max(3, Math.min(21, Math.round(params.daysOnSite || 7)));
  const households = Math.max(10, Math.min(5000, Math.round(params.householdsTarget || 100)));

  let totalKits = 0;
  let hardwareBulkCostUsd = 0;
  let localSolarAndMaterialsUsd = 0;
  let hasWaterKit = false;

  for (const alloc of params.kits) {
    const qty = Math.max(0, Math.min(200, Math.round(alloc.qty || 0)));
    if (qty <= 0) continue;
    const skuObj = SHOP_CATALOG.find((s) => s.sku === alloc.sku);
    if (!skuObj) continue;

    // For NGO field deployment, kits are supplied AT LANDED BULK COST (zero PBC markup!)
    const bulkEst = calculateBulkRun(skuObj.sku, Math.max(25, qty), 'bulk_air_ddp');
    totalKits += qty;
    hardwareBulkCostUsd += bulkEst.unitLandedCostUsd * qty;

    if (skuObj.sku === 'OSAE-WATER-05') hasWaterKit = true;

    if (params.includeLocalSolarMaterials && skuObj.sku !== 'OSAE-POSTERS-14') {
      // Local 12 V solar panel + LiFePO4 battery + timber/PVC/glazing bought at local shops!
      const perUnitLocal = skuObj.sku === 'OSAE-COOP-6IN1' ? 320 : 145;
      localSolarAndMaterialsUsd += perUnitLocal * qty;
    }
  }

  hardwareBulkCostUsd = Number(hardwareBulkCostUsd.toFixed(2));
  localSolarAndMaterialsUsd = Number(localSolarAndMaterialsUsd.toFixed(2));

  // Spare parts bank (fuses, MOSFETs, extra SHT40 probes, Coliform water-lab vouchers left with village)
  const sparePartsAndLabReserveUsd = Number(
    (Math.max(250, hardwareBulkCostUsd * 0.12) + (hasWaterKit ? 350 : 0)).toFixed(2)
  );

  // Field Rep + Paid Local Co-Trainer compensation (always pay local co-leads fairly!)
  let repTravelAndStipendUsd = 0;
  let localCoTrainerStipendUsd = 0;
  if (params.repModel === 'local_ambassador') {
    repTravelAndStipendUsd = 350 + days * 95; // Regional ground travel + local lead trainer stipend
    localCoTrainerStipendUsd = days * 75 + 250; // Local community co-host & workshop meals
  } else if (params.repModel === 'visiting_rep_plus_local') {
    repTravelAndStipendUsd = 1450 + days * 145; // Economy airfare + modest lodging/per-diem + travel insurance
    localCoTrainerStipendUsd = days * 110 + 400; // Paid local technician co-lead + community workshop catering
  } else {
    // Rotary Vocational Training Team (2 technical reps + 2 paid local co-trainers + translation)
    repTravelAndStipendUsd = 2900 + days * 260;
    localCoTrainerStipendUsd = days * 180 + 750;
  }

  // 90-day post-deployment WhatsApp/Signal remote mentorship & replacement courier reserve
  const remoteSupport90DayUsd = 450;

  const subtotal =
    hardwareBulkCostUsd +
    localSolarAndMaterialsUsd +
    sparePartsAndLabReserveUsd +
    repTravelAndStipendUsd +
    localCoTrainerStipendUsd +
    remoteSupport90DayUsd;

  // Transparent 5% crowdfunding/payment fee + open financial audit buffer
  const campaignFeeAndAuditUsd = Number((subtotal * 0.05).toFixed(2));
  const totalCampaignTargetUsd = Number((subtotal + campaignFeeAndAuditUsd).toFixed(2));
  const costPerHouseholdUsd = Number((totalCampaignTargetUsd / households).toFixed(2));

  // Local economic retention share (local solar/materials + local co-trainer + spares/lab)
  const localSpend = localSolarAndMaterialsUsd + localCoTrainerStipendUsd + sparePartsAndLabReserveUsd * 0.5;
  const localSpendSharePct = totalCampaignTargetUsd > 0 ? Number(((localSpend / totalCampaignTargetUsd) * 100).toFixed(1)) : 0;

  let recommendedFundingTrack = 'GlobalGiving Accelerator / Givebutter ($5K–$20K Grassroots Campaign)';
  if (totalCampaignTargetUsd >= 30000) {
    recommendedFundingTrack = 'Rotary Global Grant ($30K+ w/ 80% DDF World Fund Match + VTT) or UNDP GEF SGP ($25K–$50K)';
  } else if (totalCampaignTargetUsd >= 18000) {
    recommendedFundingTrack = 'UNDP GEF Small Grants Programme ($25K–$50K via Local CBO) or Joint GlobalGiving + Co-op Match';
  }

  return {
    totalKits,
    hardwareBulkCostUsd,
    localSolarAndMaterialsUsd,
    sparePartsAndLabReserveUsd,
    repTravelAndStipendUsd,
    localCoTrainerStipendUsd,
    remoteSupport90DayUsd,
    campaignFeeAndAuditUsd,
    totalCampaignTargetUsd,
    costPerHouseholdUsd,
    householdsTarget: households,
    recommendedFundingTrack,
    localSpendSharePct,
  };
}
