// SPDX-License-Identifier: MIT
import assert from 'node:assert/strict';
import test from 'node:test';
import { CUSTOMER_GOALS, HUMAN_SKU_COPY } from './solutionsData.ts';
import { SHOP_CATALOG } from './shopCatalog.ts';

test('all 8 customer goals have complete EN/ES/FR plain-language copy and valid SKUs', () => {
  assert.equal(CUSTOMER_GOALS.length, 8);
  const validSkus = new Set(SHOP_CATALOG.map((s) => s.sku));
  for (const g of CUSTOMER_GOALS) {
    assert.ok(validSkus.has(g.recommendedSku), `Goal ${g.id} references unknown SKU ${g.recommendedSku}`);
    for (const lang of ['en', 'es', 'fr'] as const) {
      assert.ok(g.label[lang].length > 5, `Missing ${lang} label on ${g.id}`);
      assert.ok(g.headline[lang].length > 15, `Missing ${lang} headline on ${g.id}`);
      assert.ok(g.problemSolved[lang].length > 20, `Missing ${lang} problemSolved on ${g.id}`);
      assert.ok(g.primaryCtaLabel[lang].length > 5, `Missing ${lang} CTA on ${g.id}`);
    }
  }
});

test('every single SKU in SHOP_CATALOG has a plain-English HUMAN_SKU_COPY outcome entry', () => {
  for (const s of SHOP_CATALOG) {
    const copy = HUMAN_SKU_COPY[s.sku];
    assert.ok(copy, `Missing plain-English HUMAN_SKU_COPY for ${s.sku}`);
    assert.ok(copy.solutionHeadline.length > 15);
    assert.ok(copy.whoItsFor.length > 10);
    assert.ok(copy.skillBadge.length > 8);
  }
});
