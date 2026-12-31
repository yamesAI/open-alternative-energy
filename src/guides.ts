// SPDX-License-Identifier: MIT
// Interactive progressive-enhancement script for /guides, /water-well-drill, and hub PDF sign-up forms.
// Note: All manual summaries, specs, FAQs, and PDF links live in static HTML for 100% SEO/AEO crawlability.

import { FIELD_MANUALS } from './guidesData';

const STORAGE_KEY = 'osae_pdf_subscriber_v1';

interface SubscriberRecord {
  email: string;
  name: string;
  interest: string;
  lang: string;
  subscribedAt: string;
}

function initThemeToggle(): void {
  const saved = localStorage.getItem('osae_theme');
  if (saved === 'light' || saved === 'dark') {
    document.documentElement.setAttribute('data-theme', saved);
  }
  document.getElementById('btn-theme')?.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('osae_theme', next);
  });
}

function initCategoryFilters(): void {
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-guide-filter]'));
  const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-guide-category]'));
  if (!buttons.length || !cards.length) return;

  for (const btn of buttons) {
    btn.addEventListener('click', () => {
      const target = btn.dataset.guideFilter ?? 'all';
      for (const b of buttons) {
        b.setAttribute('aria-pressed', String(b === btn));
      }
      for (const card of cards) {
        const match = target === 'all' || card.dataset.guideCategory === target;
        card.classList.toggle('is-hidden', !match);
      }
    });
  }
}

function buildOfflineBundleIndex(sub: SubscriberRecord): string {
  const base = 'https://open-alternative-energy.yamesai.workers.dev';
  const lines = [
    '====================================================================',
    'OpenSourceAlternativeEnergy — Free Off-Grid PDF Field Library Bundle',
    'License: MIT (100% Free Forever · Zero Subscriptions)',
    `Prepared for: ${sub.name ? `${sub.name} <${sub.email}>` : sub.email}`,
    `Focus: ${sub.interest} | Preferred Language: ${sub.lang.toUpperCase()}`,
    `Date: ${sub.subscribedAt}`,
    '====================================================================',
    '',
    'DIRECT PDF DOWNLOAD LINKS:',
    ...FIELD_MANUALS.map(
      (m) =>
        `[${m.number}] ${m.title} (${m.pages} pages · ${m.localBuildCost})\n    PDF: ${base}/pdfs/${m.pdfFilename}${
          m.simUrl ? `\n    Simulator: ${m.simUrl}` : ''
        }${m.repoUrl ? `\n    GitHub: ${m.repoUrl}` : ''}`
    ),
    '',
    'Web Library: https://open-alternative-energy.yamesai.workers.dev/guides',
    'Hand-Powered Percussion Well Drill Guide: https://open-alternative-energy.yamesai.workers.dev/water-well-drill',
    '1-Click Browser Firmware Flasher: https://open-alternative-energy.yamesai.workers.dev/#flasher',
    'Ready-to-Wire Kits (100% net proceeds fund rural builds): https://open-alternative-energy.yamesai.workers.dev/shop',
  ];
  return lines.join('\n');
}

function triggerFileDownload(href: string, filename: string): void {
  const a = document.createElement('a');
  a.href = href;
  a.download = filename;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function showUnlockedState(container: HTMLElement, sub: SubscriberRecord): void {
  const panel = container.querySelector<HTMLElement>('[data-signup-unlocked]');
  const statusEl = container.querySelector<HTMLElement>('[data-signup-status]');
  if (panel) panel.hidden = false;
  if (statusEl) {
    statusEl.textContent = `Unlocked for ${sub.email} — your Complete 7-System Starter Pack PDF and all 8 individual manuals are ready below.`;
  }
}

function initSignupForms(): void {
  const forms = Array.from(document.querySelectorAll<HTMLFormElement>('[data-pdf-signup-form]'));
  if (!forms.length) return;

  let existing: SubscriberRecord | null = null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) existing = JSON.parse(raw) as SubscriberRecord;
  } catch {
    existing = null;
  }

  for (const form of forms) {
    const wrapper = form.closest<HTMLElement>('[data-pdf-signup]') ?? form.parentElement!;
    if (existing) {
      showUnlockedState(wrapper, existing);
    }

    const receiptBtn = wrapper.querySelector<HTMLButtonElement>('[data-download-bundle-index]');
    receiptBtn?.addEventListener('click', () => {
      const sub: SubscriberRecord = existing ?? {
        email: 'community-builder@open-alternative-energy',
        name: 'Builder',
        interest: 'all',
        lang: 'en',
        subscribedAt: new Date().toISOString().slice(0, 10),
      };
      const blob = new Blob([buildOfflineBundleIndex(sub)], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      triggerFileDownload(url, 'OSAE-Free-PDF-Field-Library-Links.txt');
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });

    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const fd = new FormData(form);
      const email = String(fd.get('email') ?? '').trim();
      const name = String(fd.get('name') ?? '').trim();
      const interest = String(fd.get('interest') ?? 'all-kits').trim();
      const lang = String(fd.get('lang') ?? 'en').trim();

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        const emailInput = form.querySelector<HTMLInputElement>('input[name="email"]');
        emailInput?.focus();
        emailInput?.setCustomValidity('Please enter a valid email address.');
        emailInput?.reportValidity();
        emailInput?.setCustomValidity('');
        return;
      }

      const record: SubscriberRecord = {
        email,
        name,
        interest,
        lang,
        subscribedAt: new Date().toISOString().slice(0, 10),
      };
      existing = record;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
      } catch {
        // Ignore storage quota errors in private browsing.
      }

      // POST to our live Cloudflare Worker + D1 backend (/api/subscribe), or optional custom override
      const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
      const endpoint = metaEnv?.VITE_SIGNUP_ENDPOINT?.trim() || '/api/subscribe';
      const websiteTrap = String(fd.get('website') ?? '').trim();
      let serverCount: number | null = null;
      let savedRemotely = false;

      const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
      const origLabel = submitBtn?.textContent ?? '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = '⏳ Unlocking PDF...';
      }

      try {
        const resp = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            ...record,
            website: websiteTrap,
            source: window.location.pathname,
          }),
        });
        if (resp.ok) {
          const data = (await resp.json()) as { ok?: boolean; totalSubscribers?: number };
          if (data.ok) {
            savedRemotely = true;
            if (typeof data.totalSubscribers === 'number') {
              serverCount = data.totalSubscribers;
            }
          }
        }
      } catch {
        // Never block the builder from getting their free MIT PDFs if offline.
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = origLabel;
        }
      }

      showUnlockedState(wrapper, record);
      if (savedRemotely) {
        const statusEl = wrapper.querySelector<HTMLElement>('[data-signup-status]');
        if (statusEl) {
          const countNote = serverCount && serverCount > 1 ? ` You joined ${serverCount.toLocaleString()} off-grid builders.` : '';
          statusEl.textContent = `Confirmed & saved for ${record.email}!${countNote} Your Starter Pack PDF is downloading now, and all 8 manuals are unlocked below.`;
        }
      }

      // Trigger immediate free PDF download based on form preference or default starter pack
      const defaultPdf = form.dataset.defaultPdf || './pdfs/osae-complete-offgrid-starter-pack.pdf';
      const defaultName = form.dataset.defaultFilename || 'osae-complete-offgrid-starter-pack.pdf';
      triggerFileDownload(defaultPdf, defaultName);
    });
  }
}

initThemeToggle();
initCategoryFilters();
initSignupForms();
