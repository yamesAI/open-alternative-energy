// SPDX-License-Identifier: MIT
import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateStoreProceeds, WAVE1_SKUS } from './storePreview.ts';

test('every Wave 1 SKU cost breakdown sums cleanly to retailUsd', () => {
  for (const sku of WAVE1_SKUS) {
    const sum = sku.cogsUsd + sku.complianceReserveUsd + sku.fulfillmentFeesUsd + sku.netToNgoUsd;
    assert.equal(sum, sku.retailUsd, `SKU ${sku.id} breakdown must equal retailUsd`);
    assert.ok(sku.netToNgoUsd > 0);
  }
});

test('calculateStoreProceeds scales linearly and estimates community water tests', () => {
  const one = calculateStoreProceeds('dev_pack', 1);
  assert.equal(one.grossUsd, 59);
  assert.equal(one.netToNgoUsd, 21);
  assert.equal(one.coliformTestsFundedEst, 1);

  const ten = calculateStoreProceeds('edu_5pack', 2);
  assert.equal(ten.grossUsd, 698);
  assert.equal(ten.netToNgoUsd, 280);
  assert.equal(ten.coliformTestsFundedEst, 23);
  assert.equal(ten.communityBrainKitsFundedEst, 8);
});
