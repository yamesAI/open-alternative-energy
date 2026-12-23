// SPDX-License-Identifier: MIT
// Unified OpenSourceAlternativeEnergy Landing Page Controller.

import './style.css';
import {
  LIVE_KITS,
  UNIVERSAL_PHOTO_PROMPT,
  type KitCategory,
  type KitEntry,
} from './kitsData.ts';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

let activeCategory: KitCategory = 'all';
let activePosterKitId: KitEntry['id'] = 'biohub';
let heroKitId: KitEntry['id'] = 'ebike';

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

function openPosterDialog(src: string, alt: string, title: string) {
  const dlg = $<HTMLDialogElement>('poster-dialog');
  $<HTMLElement>('poster-dialog-title').textContent = title;
  const img = $<HTMLImageElement>('poster-dialog-img');
  img.src = src;
  img.alt = alt;
  $<HTMLAnchorElement>('poster-dialog-raw').href = src;
  dlg.showModal();
}

function renderHeroVisual() {
  const kit = LIVE_KITS.find((k) => k.id === heroKitId) ?? LIVE_KITS[0];
  const img = $<HTMLImageElement>('hero-img');
  img.src = kit.overviewImg;
  img.alt = kit.overviewAlt;
  $<HTMLElement>('hero-cap-title').textContent = `${kit.name} — 5-Piece Overview`;
  $<HTMLButtonElement>('hero-zoom-btn').onclick = () =>
    openPosterDialog(kit.overviewImg, kit.overviewAlt, `${kit.name} — Cutaway Overview`);

  document.querySelectorAll<HTMLButtonElement>('[data-hero-kit]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.heroKit === heroKitId));
  });
}

function renderKitCards() {
  const host = $<HTMLElement>('kits-grid');
  const cat = activeCategory;
  const filtered =
    cat === 'all'
      ? LIVE_KITS
      : LIVE_KITS.filter((k) => k.categories.includes(cat));

  host.innerHTML = filtered
    .map(
      (k) => `
      <article class="kit-card">
        <button type="button" class="kit-thumb" data-zoom-src="${k.overviewImg}" data-zoom-alt="${k.overviewAlt.replace(/"/g, '&quot;')}" data-zoom-title="${k.name} — Cutaway Overview">
          <img src="${k.overviewImg}" alt="${k.overviewAlt.replace(/"/g, '&quot;')}" loading="lazy" decoding="async" />
          <span class="zoom-chip">🔍 Zoom Diagram</span>
        </button>
        <div class="kit-body">
          <div class="kit-meta-row">
            <span class="kit-num">${k.number}</span>
            <span class="skill-pill skill-${k.skillTier}">${k.skillBadge}</span>
          </div>
          <h3>${k.name}</h3>
          <p class="kit-tagline">${k.tagline}</p>
          <p class="kit-desc">${k.summary}</p>
          <div class="sdg-row">
            <span class="sdg-chip">⚡ ${k.voltage}</span>
            ${k.sdgs.map((s) => `<span class="sdg-chip">${s}</span>`).join('')}
          </div>
          <div class="kit-facts">
            <div><strong>Local build:</strong> ${k.partsCostNote}</div>
            <div><strong>vs. commercial:</strong> ${k.commercialNote}</div>
            <div><strong>Safety guard:</strong> ${k.safetyHighlight}</div>
          </div>
          <div class="kit-actions">
            <a class="btn btn-primary" href="${k.simUrl}" target="_blank" rel="noopener">Launch Simulator →</a>
            <a class="btn" href="${k.beginnerUrl}" target="_blank" rel="noopener">Shop Cards &amp; Guide</a>
            <a class="btn" href="${k.repoUrl}" target="_blank" rel="noopener">GitHub ↗</a>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  host.querySelectorAll<HTMLButtonElement>('.kit-thumb').forEach((btn) => {
    btn.addEventListener('click', () => {
      openPosterDialog(
        btn.dataset.zoomSrc!,
        btn.dataset.zoomAlt!,
        btn.dataset.zoomTitle!
      );
    });
  });
}

function renderPosterStudio() {
  const kit = LIVE_KITS.find((k) => k.id === activePosterKitId) ?? LIVE_KITS[0];
  const host = $<HTMLElement>('poster-pair');
  host.innerHTML = `
    <figure class="poster-card">
      <button type="button" id="studio-zoom-a" title="Zoom cutaway overview poster">
        <img src="${kit.overviewImg}" alt="${kit.overviewAlt.replace(/"/g, '&quot;')}" loading="lazy" decoding="async" />
      </button>
      <figcaption>
        <span><strong>Diagram A · 5-Piece Overview (${kit.name})</strong> — Color-coded plain-English cutaway.</span>
        <a href="${kit.overviewImg}" target="_blank" rel="noopener" class="no-print" style="white-space:nowrap; font-weight:700; color:var(--brand);">Full Size ↗</a>
      </figcaption>
    </figure>
    <figure class="poster-card">
      <button type="button" id="studio-zoom-b" title="Zoom 4-step safety assembly poster">
        <img src="${kit.stepsImg}" alt="${kit.stepsAlt.replace(/"/g, '&quot;')}" loading="lazy" decoding="async" />
      </button>
      <figcaption>
        <span><strong>Diagram B · 4-Step Safe Assembly Sheet</strong> — ${kit.stepsCaption}</span>
        <a href="${kit.stepsImg}" target="_blank" rel="noopener" class="no-print" style="white-space:nowrap; font-weight:700; color:var(--brand);">Full Size ↗</a>
      </figcaption>
    </figure>
  `;

  $<HTMLButtonElement>('studio-zoom-a').onclick = () =>
    openPosterDialog(kit.overviewImg, kit.overviewAlt, `${kit.name} — Diagram A: 5-Piece Overview`);
  $<HTMLButtonElement>('studio-zoom-b').onclick = () =>
    openPosterDialog(kit.stepsImg, kit.stepsAlt, `${kit.name} — Diagram B: 4-Step Safe Assembly`);

  document.querySelectorAll<HTMLButtonElement>('[data-poster-tab]').forEach((btn) => {
    btn.setAttribute('aria-selected', String(btn.dataset.posterTab === activePosterKitId));
  });
}

function bindEvents() {
  // Hero quick visual switcher
  document.querySelectorAll<HTMLButtonElement>('[data-hero-kit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      heroKitId = btn.dataset.heroKit as KitEntry['id'];
      renderHeroVisual();
    });
  });

  // Goal filter pills
  document.querySelectorAll<HTMLButtonElement>('[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = (btn.dataset.cat as KitCategory) || 'all';
      document.querySelectorAll<HTMLButtonElement>('[data-cat]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      renderKitCards();
    });
  });

  // Visual poster studio tabs
  document.querySelectorAll<HTMLButtonElement>('[data-poster-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activePosterKitId = btn.dataset.posterTab as KitEntry['id'];
      renderPosterStudio();
    });
  });

  $<HTMLButtonElement>('btn-print-posters').addEventListener('click', () => window.print());

  // Copy universal phone photo safety prompt
  $<HTMLButtonElement>('btn-copy-universal-prompt').addEventListener('click', async () => {
    const btn = $<HTMLButtonElement>('btn-copy-universal-prompt');
    const ok = await copyText(UNIVERSAL_PHOTO_PROMPT);
    const prev = btn.textContent;
    btn.textContent = ok ? '✅ Copied! Paste with your wiring photo into Gemini' : 'Copy failed';
    setTimeout(() => {
      btn.textContent = prev;
    }, 3000);
  });

  // Theme toggle
  $<HTMLButtonElement>('btn-theme').addEventListener('click', () => {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  });

  // Mandatory Safari light-dismiss fallback for <dialog closedby="any">
  const dlg = $<HTMLDialogElement>('poster-dialog');
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    dlg.addEventListener('click', (event) => {
      if (event.target !== dlg) return;
      const rect = dlg.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) dlg.close();
    });
  }
}

renderHeroVisual();
renderKitCards();
renderPosterStudio();
bindEvents();
