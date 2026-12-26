// SPDX-License-Identifier: MIT
import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateCartSummary, SHOP_CATALOG } from './shopCatalog.ts';

test('all 11 shop SKUs have exact cost breakdowns summing to retailUsd and unique SKU codes', () => {
  assert.equal(SHOP_CATALOG.length, 11);
  const seen = new Set<string>();
  for (const s of SHOP_CATALOG) {
    assert.ok(!seen.has(s.sku), `Duplicate SKU ${s.sku}`);
    seen.add(s.sku);
    assert.equal(
      s.cogsUsd + s.complianceReserveUsd + s.fulfillmentFeesUsd + s.netToNgoUsd,
      s.retailUsd,
      `Breakdown mismatch on ${s.sku}`
    );
    assert.ok(s.netToNgoUsd > 0, `Expected positive NGO proceeds on ${s.sku}`);
    assert.ok(s.whatsInBox.length >= 3, `Expected box contents on ${s.sku}`);
    // Every single-unit Wave 1 kit under $150 qualifies for Lectronz EU IOSS VAT (<EUR 150)
    if (s.euIossEligible) {
      assert.ok(s.retailUsd <= 145, `${s.sku} marked EU IOSS eligible must stay <= $145`);
    }
  }
});

test('calculateCartSummary aggregates multi-SKU order and NGO mission impact accurately', () => {
  const summary = calculateCartSummary([
    { sku: 'OSAE-POSTERS-14', qty: 2 },
    { sku: 'OSAE-AGRO-M1', qty: 1 },
    { sku: 'OSAE-AGRO-M4', qty: 1 },
  ]);
  assert.equal(summary.totalUnits, 4);
  assert.equal(summary.grossUsd, 29 * 2 + 89 + 129);
  assert.equal(summary.netToNgoUsd, 13 * 2 + 33 + 45);
  assert.ok(summary.ngoSharePct > 35 && summary.ngoSharePct < 42);
  assert.equal(summary.coliformTestsFunded, Math.floor(104 / 12));
  assert.equal(summary.ruralBrainKitsFunded, Math.floor(104 / 35));
});
