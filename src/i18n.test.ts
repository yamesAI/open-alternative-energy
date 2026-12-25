// SPDX-License-Identifier: MIT
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  KIT_TRANSLATIONS,
  localizeKit,
  PHOTO_PROMPTS_I18N,
  resolveInitialLang,
  SUPPORTED_LANGS,
  t,
  UI_STRINGS,
} from './i18n.ts';
import { LIVE_KITS } from './kitsData.ts';

test('all EN UI string keys exist in ES and FR with non-empty text', () => {
  const enKeys = Object.keys(UI_STRINGS.en);
  assert.ok(enKeys.length >= 45);
  for (const lang of SUPPORTED_LANGS) {
    for (const k of enKeys) {
      assert.ok(UI_STRINGS[lang][k] && UI_STRINGS[lang][k].trim().length > 0, `Missing ${lang}.${k}`);
    }
    assert.ok(PHOTO_PROMPTS_I18N[lang].length > 100, `Missing safety prompt for ${lang}`);
  }
});

test('all 5 live kits have ES and FR localized copy overrides', () => {
  assert.equal(LIVE_KITS.length, 5);
  for (const kit of LIVE_KITS) {
    for (const lang of ['es', 'fr'] as const) {
      assert.ok(KIT_TRANSLATIONS[lang][kit.id], `Missing ${lang} override for kit ${kit.id}`);
      const loc = localizeKit(kit, lang);
      assert.notEqual(loc.name, kit.name, `Expected translated name for ${kit.id} (${lang})`);
      assert.equal(loc.simUrl, kit.simUrl);
    }
  }
});

test('resolveInitialLang honors URL query, localStorage, then browser locale', () => {
  assert.equal(resolveInitialLang('?lang=es', 'fr', 'en-US'), 'es');
  assert.equal(resolveInitialLang('', 'fr', 'en-US'), 'fr');
  assert.equal(resolveInitialLang('', null, 'es-MX'), 'es');
  assert.equal(resolveInitialLang('', null, 'fr-FR'), 'fr');
  assert.equal(resolveInitialLang('', null, 'de-DE'), 'en');
  assert.equal(t('fr', 'nav.kits'), 'Les 5 Kits');
});
