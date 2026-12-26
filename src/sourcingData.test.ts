// SPDX-License-Identifier: MIT
import assert from 'node:assert/strict';
import test from 'node:test';
import { ALIBABA_MASTER_BOM, calculateBulkRun } from './sourcingData.ts';
import { SHOP_CATALOG } from './shopCatalog.ts';

test('all 24 Alibaba/LCSC master BOM parts have monotonic volume discounts and valid Alibaba URLs', () => {
  assert.equal(ALIBABA_MASTER_BOM.length, 24);
  const seen = new Set<string>();
  for (const p of ALIBABA_MASTER_BOM) {
    assert.ok(!seen.has(p.partId), `Duplicate partId ${p.partId}`);
    seen.add(p.partId);
    assert.ok(p.alibabaSearchUrl.startsWith('https://www.alibaba.com/trade/search?SearchText='));
    assert.ok(p.priceQty25Usd > p.priceQty100Usd, `${p.partId} qty 100 should beat qty 25`);
    assert.ok(p.priceQty100Usd > p.priceQty500Usd, `${p.partId} qty 500 should beat qty 100`);
    assert.ok(p.priceQty500Usd > p.priceQty1000Usd, `${p.partId} qty 1000 should beat qty 500`);
    assert.ok(p.usedInSkus.length >= 1, `${p.partId} must map to at least one SKU`);
  }
});

test('Sensirion SCD41 and SHT40 are flagged genuine_only to block Alibaba counterfeits', () => {
  const scd41 = ALIBABA_MASTER_BOM.find((p) => p.partId === 'SENS-SCD41');
  const sht40 = ALIBABA_MASTER_BOM.find((p) => p.partId === 'SENS-SHT40-IP67');
  assert.equal(scd41?.risk, 'genuine_only');
  assert.equal(sht40?.risk, 'genuine_only');
});

test('calculateBulkRun scales unit cost down and yields positive NGO proceeds across all SKUs', () => {
  for (const sku of SHOP_CATALOG) {
    const drop = calculateBulkRun(sku.sku, 50, 'shenzhen_3pl_dropship');
    const air100 = calculateBulkRun(sku.sku, 100, 'bulk_air_ddp');
    const sea500 = calculateBulkRun(sku.sku, 500, 'bulk_sea_ddp');

    assert.ok(sea500.unitLandedCostUsd < air100.unitLandedCostUsd, `Sea 500 should cost less than Air 100 for ${sku.sku}`);
    assert.ok(drop.unitNetToNgoUsd > 0, `Dropship should yield positive NGO margin for ${sku.sku}`);
    assert.ok(air100.unitNetToNgoUsd > 0, `Bulk Air 100 should yield positive NGO margin for ${sku.sku}`);
    assert.ok(sea500.unitNetToNgoUsd > 0, `Bulk Sea 500 should yield positive NGO margin for ${sku.sku}`);
    assert.equal(Number((air100.deposit50Usd + air100.balancePreShip50Usd).toFixed(2)), air100.totalRevenueUsd);
  }
});

test('bulk_sea_us3pl beats single-parcel shenzhen_3pl_dropship under 25% US tariff', () => {
  const drop25 = calculateBulkRun('OSAE-AGRO-M1', 100, 'shenzhen_3pl_dropship', 25);
  const us3pl25 = calculateBulkRun('OSAE-AGRO-M1', 100, 'bulk_sea_us3pl', 25);
  assert.ok(us3pl25.unitTariffUsd < drop25.unitTariffUsd);
  assert.ok(us3pl25.unitLandedCostUsd < drop25.unitLandedCostUsd);
  assert.ok(us3pl25.unitNetToNgoUsd > drop25.unitNetToNgoUsd);
});
