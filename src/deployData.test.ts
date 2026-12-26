// SPDX-License-Identifier: MIT
import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateDeploymentBudget, PILOT_REGIONS } from './deployData.ts';
import { SHOP_CATALOG } from './shopCatalog.ts';

test('all 8 priority pilot regions map to valid SKUs and realistic household targets', () => {
  assert.equal(PILOT_REGIONS.length, 8);
  const validSkus = new Set(SHOP_CATALOG.map((s) => s.sku));
  for (const r of PILOT_REGIONS) {
    assert.ok(r.matchedKits.length >= 3, `${r.id} should match at least 3 kit types`);
    assert.ok(r.householdsTarget >= 100, `${r.id} should target >= 100 households`);
    for (const k of r.matchedKits) {
      assert.ok(validSkus.has(k.sku), `Invalid SKU ${k.sku} in region ${r.id}`);
      assert.ok(k.qty >= 1);
    }
  }
});

test('calculateDeploymentBudget computes exact transparent totals and local spend share', () => {
  const kenya = PILOT_REGIONS.find((r) => r.id === 'rift-valley-kenya-cold-agro')!;
  const budget = calculateDeploymentBudget({
    kits: kenya.matchedKits,
    repModel: kenya.defaultRepModel,
    daysOnSite: kenya.daysOnSite,
    householdsTarget: kenya.householdsTarget,
    includeLocalSolarMaterials: true,
  });

  const manualSum = Number(
    (
      budget.hardwareBulkCostUsd +
      budget.localSolarAndMaterialsUsd +
      budget.sparePartsAndLabReserveUsd +
      budget.repTravelAndStipendUsd +
      budget.localCoTrainerStipendUsd +
      budget.remoteSupport90DayUsd +
      budget.campaignFeeAndAuditUsd
    ).toFixed(2)
  );
  assert.equal(budget.totalCampaignTargetUsd, manualSum);
  assert.ok(budget.totalKits === 22);
  assert.ok(budget.localSpendSharePct > 15, 'Should keep meaningful spend inside local economy');
  assert.ok(budget.costPerHouseholdUsd > 10 && budget.costPerHouseholdUsd < 300);
});

test('local_ambassador model costs less than visiting_rep_plus_local for identical kit package', () => {
  const kits = [
    { sku: 'OSAE-AGRO-M1', qty: 6 },
    { sku: 'OSAE-POSTERS-14', qty: 6 },
  ];
  const localB = calculateDeploymentBudget({
    kits,
    repModel: 'local_ambassador',
    daysOnSite: 5,
    householdsTarget: 80,
    includeLocalSolarMaterials: true,
  });
  const visitingB = calculateDeploymentBudget({
    kits,
    repModel: 'visiting_rep_plus_local',
    daysOnSite: 5,
    householdsTarget: 80,
    includeLocalSolarMaterials: true,
  });
  assert.ok(localB.totalCampaignTargetUsd < visitingB.totalCampaignTargetUsd);
});
