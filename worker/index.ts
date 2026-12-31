// SPDX-License-Identifier: MIT
// Cloudflare Worker handling /api/subscribe (D1 persistence + optional Resend/webhook)
// and /api/stats (privacy-safe aggregate counts), while delegating all other traffic to static ASSETS.

import { validateSignupPayload } from './subscribeLogic.ts';

interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  run(): Promise<{ success: boolean }>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

interface Fetcher {
  fetch(request: Request): Promise<Response>;
}

export interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  RESEND_API_KEY?: string;
  RESEND_FROM?: string;
  SIGNUP_WEBHOOK_URL?: string;
}

const HUB_URL = 'https://open-alternative-energy.yamesai.workers.dev';

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}

async function handleSubscribe(request: Request, env: Env): Promise<Response> {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'Request body must be valid JSON.' }, 400);
  }

  const checked = validateSignupPayload(payload);
  if (!checked.ok) {
    return jsonResponse({ ok: false, error: checked.error }, 400);
  }
  if (checked.honeypot) {
    // Pretend success to bots without writing to D1
    return jsonResponse({
      ok: true,
      subscribed: true,
      starterPackUrl: `${HUB_URL}/pdfs/osae-complete-offgrid-starter-pack.pdf`,
    });
  }

  const { email, name, interest, lang, sourcePath } = checked.data;
  const country = (request.headers.get('cf-ipcountry') ?? '').slice(0, 8);

  const existing = await env.DB.prepare('SELECT id FROM subscribers WHERE email = ?1')
    .bind(email)
    .first<{ id: number }>();

  await env.DB.prepare(
    `INSERT INTO subscribers (email, name, interest, lang, source_path, country)
     VALUES (?1, ?2, ?3, ?4, ?5, ?6)
     ON CONFLICT(email) DO UPDATE SET
       name = CASE WHEN excluded.name != '' THEN excluded.name ELSE subscribers.name END,
       interest = excluded.interest,
       lang = excluded.lang,
       source_path = excluded.source_path,
       signup_count = subscribers.signup_count + 1,
       updated_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')`
  )
    .bind(email, name, interest, lang, sourcePath, country)
    .run();

  const countRow = await env.DB.prepare('SELECT COUNT(*) AS total FROM subscribers').first<{ total: number }>();
  const totalSubscribers = Number(countRow?.total ?? 1);

  // Optional welcome email via Resend if the site owner later adds `wrangler secret put RESEND_API_KEY`
  if (env.RESEND_API_KEY && !existing) {
    const fromAddr = env.RESEND_FROM || 'OpenSourceAlternativeEnergy <guides@open-alternative-energy.org>';
    const greeting = name ? `Hi ${name},` : 'Hello builder,';
    fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddr,
        to: [email],
        subject: 'Your Free MIT Off-Grid & Water Well PDF Field Library (8 Manuals)',
        text: `${greeting}\n\nThank you for joining OpenSourceAlternativeEnergy!\n\nDownload your Complete 7-System Starter Pack PDF:\n${HUB_URL}/pdfs/osae-complete-offgrid-starter-pack.pdf\n\nHand-Powered Percussion Water Well Drill Manual (8-page PDF):\n${HUB_URL}/pdfs/open-percussion-water-well-drill-manual.pdf\n\nBrowse all 8 free MIT field manuals anytime:\n${HUB_URL}/guides\n\nEvery plan is MIT-licensed and 100% free forever.\n`,
      }),
    }).catch(() => {});
  }

  // Optional external webhook forwarding (e.g. Zapier / Make / Slack / Buttondown)
  if (env.SIGNUP_WEBHOOK_URL) {
    fetch(env.SIGNUP_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, name, interest, lang, sourcePath, country, totalSubscribers }),
    }).catch(() => {});
  }

  return jsonResponse({
    ok: true,
    subscribed: true,
    alreadySubscribed: Boolean(existing),
    totalSubscribers,
    starterPackUrl: `${HUB_URL}/pdfs/osae-complete-offgrid-starter-pack.pdf`,
  });
}

async function handleStats(env: Env): Promise<Response> {
  const totalRow = await env.DB.prepare('SELECT COUNT(*) AS total FROM subscribers').first<{ total: number }>();
  const byInterest = await env.DB.prepare(
    'SELECT interest, COUNT(*) AS count FROM subscribers GROUP BY interest ORDER BY count DESC'
  ).all<{ interest: string; count: number }>();
  const byLang = await env.DB.prepare(
    'SELECT lang, COUNT(*) AS count FROM subscribers GROUP BY lang ORDER BY count DESC'
  ).all<{ lang: string; count: number }>();

  return jsonResponse({
    ok: true,
    totalSubscribers: Number(totalRow?.total ?? 0),
    byInterest: byInterest.results,
    byLang: byLang.results,
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/api/')) {
      if (request.method === 'OPTIONS') {
        return jsonResponse({ ok: true }, 204);
      }
      if (url.pathname === '/api/subscribe' && request.method === 'POST') {
        return handleSubscribe(request, env);
      }
      if (url.pathname === '/api/stats' && request.method === 'GET') {
        return handleStats(env);
      }
      return jsonResponse({ ok: false, error: 'API route not found.' }, 404);
    }

    return env.ASSETS.fetch(request);
  },
};
