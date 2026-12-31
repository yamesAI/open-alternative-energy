// SPDX-License-Identifier: MIT
// Pure validation & normalization helpers for the /api/subscribe Cloudflare Worker.

export const ALLOWED_INTERESTS = new Set([
  'all-kits',
  'water',
  'cooling-farming',
  'mobility',
  'workshops',
]);

export const ALLOWED_LANGS = new Set(['en', 'es', 'fr']);

export interface NormalizedSignup {
  email: string;
  name: string;
  interest: string;
  lang: string;
  sourcePath: string;
}

export type ValidationResult =
  | { ok: true; data: NormalizedSignup; honeypot?: false }
  | { ok: true; honeypot: true }
  | { ok: false; error: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateSignupPayload(raw: unknown): ValidationResult {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Invalid JSON payload.' };
  }
  const obj = raw as Record<string, unknown>;

  // Silent honeypot trap for automated spam bots (hidden "website" input)
  if (typeof obj.website === 'string' && obj.website.trim().length > 0) {
    return { ok: true, honeypot: true };
  }

  const email = typeof obj.email === 'string' ? obj.email.trim().toLowerCase() : '';
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }

  const name =
    typeof obj.name === 'string'
      ? obj.name
          .trim()
          .replace(/\s+/g, ' ')
          .slice(0, 80)
      : '';

  const rawInterest = typeof obj.interest === 'string' ? obj.interest.trim().toLowerCase() : 'all-kits';
  const interest = ALLOWED_INTERESTS.has(rawInterest) ? rawInterest : 'all-kits';

  const rawLang = typeof obj.lang === 'string' ? obj.lang.trim().toLowerCase() : 'en';
  const lang = ALLOWED_LANGS.has(rawLang) ? rawLang : 'en';

  const rawSource = typeof obj.source === 'string' ? obj.source.trim() : '/guides';
  const sourcePath = rawSource.startsWith('/') ? rawSource.slice(0, 120) : '/guides';

  return {
    ok: true,
    data: { email, name, interest, lang, sourcePath },
  };
}
