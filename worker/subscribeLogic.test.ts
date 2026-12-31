// SPDX-License-Identifier: MIT
import assert from 'node:assert/strict';
import test from 'node:test';
import { validateSignupPayload } from './subscribeLogic.ts';

test('validateSignupPayload normalizes valid signup input cleanly', () => {
  const res = validateSignupPayload({
    email: '  Maria@Example.ORG ',
    name: '  Maria \n Lopez  ',
    interest: 'water',
    lang: 'ES',
    source: '/water-well-drill',
  });
  assert.equal(res.ok, true);
  if (res.ok && !res.honeypot) {
    assert.equal(res.data.email, 'maria@example.org');
    assert.equal(res.data.name, 'Maria Lopez');
    assert.equal(res.data.interest, 'water');
    assert.equal(res.data.lang, 'es');
    assert.equal(res.data.sourcePath, '/water-well-drill');
  }
});

test('validateSignupPayload rejects invalid emails and falls back unknown interest/lang safely', () => {
  const bad = validateSignupPayload({ email: 'not-an-email' });
  assert.equal(bad.ok, false);

  const fallback = validateSignupPayload({
    email: 'builder@example.com',
    interest: 'unknown-topic',
    lang: 'xx',
    source: 'https://evil.example',
  });
  assert.equal(fallback.ok, true);
  if (fallback.ok && !fallback.honeypot) {
    assert.equal(fallback.data.interest, 'all-kits');
    assert.equal(fallback.data.lang, 'en');
    assert.equal(fallback.data.sourcePath, '/guides');
  }
});

test('validateSignupPayload silently traps honeypot spam bots', () => {
  const bot = validateSignupPayload({
    email: 'bot@spam.example',
    website: 'https://spam-link.example',
  });
  assert.equal(bot.ok, true);
  assert.equal('honeypot' in bot && bot.honeypot, true);
});
