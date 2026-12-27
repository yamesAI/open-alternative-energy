// SPDX-License-Identifier: MIT
// Unified OpenSourceAlternativeEnergy Landing Page Controller.

import './style.css';
import { ECOSYSTEM_RESOURCES, type EcoCategory } from './ecosystemData.ts';
import {
  localizeKit,
  PHOTO_PROMPTS_I18N,
  resolveInitialLang,
  t,
  type Lang,
} from './i18n.ts';
import {
  LIVE_KITS,
  type KitCategory,
  type KitEntry,
} from './kitsData.ts';
import { fetchLocalClimateSizing, type LocalClimateSizing } from './localSolarAdvisor.ts';
import {
  analyzePhotoLocally,
  getActiveAiBackend,
  hasWebGpuSupport,
  runLocalHuggingFaceVision,
  type InspectMode,
  type LocalPhotoChecks,
  type ZeroShotScore,
} from './photoInspector.ts';
import {
  calculateStoreProceeds,
  WAVE1_SKUS,
  type StoreSkuId,
} from './storePreview.ts';
import { CUSTOMER_GOALS, type CustomerGoalId } from './solutionsData.ts';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

let activeLang: Lang = resolveInitialLang(
  window.location.search,
  window.localStorage.getItem('osae_lang'),
  navigator.language || 'en'
);
let activeCategory: KitCategory = 'all';
let activeGoalId: CustomerGoalId = 'dry_harvests';
let activeEcoCat: EcoCategory = 'all';
let activePosterKitId: KitEntry['id'] = 'biohub';
let heroKitId: KitEntry['id'] = 'agro';
let inspectMode: InspectMode = 'wiring';
let currentPhotoDataUrl: string | null = null;
let lastSolarData: LocalClimateSizing | null = null;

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
  const base = LIVE_KITS.find((k) => k.id === heroKitId) ?? LIVE_KITS[0];
  const kit = localizeKit(base, activeLang);
  const img = $<HTMLImageElement>('hero-img');
  img.src = kit.overviewImg;
  img.alt = kit.overviewAlt;
  $<HTMLElement>('hero-cap-title').textContent = `${kit.name} — ${t(activeLang, 'posters.diagA')}`;
  $<HTMLButtonElement>('hero-zoom-btn').onclick = () =>
    openPosterDialog(kit.overviewImg, kit.overviewAlt, `${kit.name} — ${t(activeLang, 'posters.diagA')}`);

  document.querySelectorAll<HTMLButtonElement>('[data-hero-kit]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.heroKit === heroKitId));
  });
}

function renderKitCards() {
  const host = $<HTMLElement>('kits-grid');
  const cat = activeCategory;
  const filtered = (
    cat === 'all'
      ? LIVE_KITS
      : LIVE_KITS.filter((k) => k.categories.includes(cat))
  ).map((k) => localizeKit(k, activeLang));

  host.innerHTML = filtered
    .map(
      (k) => `
      <article class="kit-card">
        <button type="button" class="kit-thumb" data-zoom-src="${k.overviewImg}" data-zoom-alt="${k.overviewAlt.replace(/"/g, '&quot;')}" data-zoom-title="${k.name} — ${t(activeLang, 'posters.diagA')}">
          <img src="${k.overviewImg}" alt="${k.overviewAlt.replace(/"/g, '&quot;')}" loading="lazy" decoding="async" />
          <span class="zoom-chip">${t(activeLang, 'card.zoom')}</span>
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
            <div><strong>${t(activeLang, 'card.local')}</strong> ${k.partsCostNote}</div>
            <div><strong>${t(activeLang, 'card.commercial')}</strong> ${k.commercialNote}</div>
            <div><strong>${t(activeLang, 'card.safety')}</strong> ${k.safetyHighlight}</div>
          </div>
          <div class="kit-actions">
            <a class="btn btn-primary" href="${k.simUrl}" target="_blank" rel="noopener">${t(activeLang, 'card.sim')}</a>
            <a class="btn" href="${k.beginnerUrl}" target="_blank" rel="noopener">${t(activeLang, 'card.guide')}</a>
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

function renderSolarResult(s: LocalClimateSizing) {
  const host = $<HTMLElement>('solar-results');
  host.innerHTML = `
    <div class="solar-summary-bar">
      <div>
        <strong>📍 ${s.placeLabel}</strong>
        <span class="solar-coords">(${s.latitude.toFixed(2)}°, ${s.longitude.toFixed(2)}°)</span>
      </div>
      <div class="solar-kpis">
        <span>☀️ <strong>${s.avgPeakSunHours.toFixed(1)}</strong> peak sun hrs/day</span>
        <span>🌡️ <strong>${s.minTempC.toFixed(0)}°C – ${s.maxTempC.toFixed(0)}°C</strong></span>
        <span>🌧️ <strong>${s.totalRainMm.toFixed(0)} mm</strong> (7d rain)</span>
      </div>
    </div>
    ${
      s.frostWarning
        ? `<div class="solar-frost-warn">❄️ <strong>Cold-Climate Battery Alert:</strong> Forecast dips to ${s.minTempC.toFixed(1)} °C. Never charge LiFePO4 batteries below 0 °C without a low-temperature BMS cutoff!</div>`
        : ''
    }
    <div class="solar-kit-grid">
      <div class="solar-kit-tile">
        <h4>🚲 Kit 01 · 48 V E-Bike Solar</h4>
        <div class="solar-rec">${s.ebike.solarPanelW} W panel → ~${s.ebike.estSolarKmPerDay} km/day solar assist</div>
        <p>${s.ebike.note}</p>
      </div>
      <div class="solar-kit-tile">
        <h4>❄️ Kit 02 · Solar Cold Room (6 m³)</h4>
        <div class="solar-rec">${s.coldroom.pvKw} kWp PV + ${s.coldroom.pcmKg} kg PCM (~${s.coldroom.jugs5L}× 5 L jugs)</div>
        <p>${s.coldroom.note}</p>
      </div>
      <div class="solar-kit-tile">
        <h4>🌱 Kit 03 · 12 V Permaculture BioHub</h4>
        <div class="solar-rec">${s.biohub.panelW} W panel + ${s.biohub.batteryAh} Ah LiFePO4 · ${s.biohub.mulchCm} cm mulch</div>
        <p>${s.biohub.note}</p>
      </div>
      <div class="solar-kit-tile">
        <h4>🚜 Kit 04 · 48 V Electric Farm Cart</h4>
        <div class="solar-rec">${s.farmcart.solarPanelW} W shed panel → ~${s.farmcart.estSolarLoadsPerDay} heavy hill trips/day</div>
        <p>${s.farmcart.note}</p>
      </div>
      <div class="solar-kit-tile">
        <h4>💧 Kit 05 · 12 V Rainwater UV-C Purifier</h4>
        <div class="solar-rec">${s.water.panelW} W panel + ${s.water.batteryAh} Ah LFP · ~${s.water.estRain40m2Liters7d} L/wk (40 m² roof)</div>
        <p>${s.water.note}</p>
      </div>
    </div>
    <div class="solar-footnote">${t(activeLang, 'solar.footnote')}</div>
  `;
}

async function runSolarLookup(city: string) {
  const host = $<HTMLElement>('solar-results');
  const btn = $<HTMLButtonElement>('solar-lookup-btn');
  btn.disabled = true;
  host.innerHTML = `<p style="margin:0; font-size:0.88rem; color:var(--muted);">${t(activeLang, 'solar.loading')} (<strong>${city}</strong>)</p>`;
  try {
    const data = await fetchLocalClimateSizing(city);
    lastSolarData = data;
    renderSolarResult(data);
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unable to fetch weather data.';
    host.innerHTML = `<p style="margin:0; font-size:0.88rem; color:var(--coral);">⚠️ ${msg}</p>`;
  } finally {
    btn.disabled = false;
  }
}

function renderPosterStudio() {
  const base = LIVE_KITS.find((k) => k.id === activePosterKitId) ?? LIVE_KITS[0];
  const kit = localizeKit(base, activeLang);
  const host = $<HTMLElement>('poster-pair');
  host.innerHTML = `
    <figure class="poster-card">
      <button type="button" id="studio-zoom-a" title="${t(activeLang, 'card.zoom')}">
        <img src="${kit.overviewImg}" alt="${kit.overviewAlt.replace(/"/g, '&quot;')}" loading="lazy" decoding="async" />
      </button>
      <figcaption>
        <span><strong>${t(activeLang, 'posters.diagA')} (${kit.name})</strong> — ${t(activeLang, 'posters.diagADesc')}</span>
        <a href="${kit.overviewImg}" target="_blank" rel="noopener" class="no-print" style="white-space:nowrap; font-weight:700; color:var(--brand);">${t(activeLang, 'posters.fullSize')}</a>
      </figcaption>
    </figure>
    <figure class="poster-card">
      <button type="button" id="studio-zoom-b" title="${t(activeLang, 'card.zoom')}">
        <img src="${kit.stepsImg}" alt="${kit.stepsAlt.replace(/"/g, '&quot;')}" loading="lazy" decoding="async" />
      </button>
      <figcaption>
        <span><strong>${t(activeLang, 'posters.diagB')}</strong> — ${kit.stepsCaption}</span>
        <a href="${kit.stepsImg}" target="_blank" rel="noopener" class="no-print" style="white-space:nowrap; font-weight:700; color:var(--brand);">${t(activeLang, 'posters.fullSize')}</a>
      </figcaption>
    </figure>
  `;

  $<HTMLButtonElement>('studio-zoom-a').onclick = () =>
    openPosterDialog(kit.overviewImg, kit.overviewAlt, `${kit.name} — ${t(activeLang, 'posters.diagA')}`);
  $<HTMLButtonElement>('studio-zoom-b').onclick = () =>
    openPosterDialog(kit.stepsImg, kit.stepsAlt, `${kit.name} — ${t(activeLang, 'posters.diagB')}`);

  document.querySelectorAll<HTMLButtonElement>('[data-poster-tab]').forEach((btn) => {
    btn.setAttribute('aria-selected', String(btn.dataset.posterTab === activePosterKitId));
  });
}

function renderEcosystemGrid() {
  const host = $<HTMLElement>('eco-grid');
  const cat = activeEcoCat;
  const items =
    cat === 'all'
      ? ECOSYSTEM_RESOURCES
      : ECOSYSTEM_RESOURCES.filter((r) => r.category === cat);

  host.innerHTML = items
    .map(
      (r) => `
      <article class="eco-card">
        <div class="eco-top">
          <span class="eco-plat plat-${r.platform === 'Hugging Face' ? 'hf' : 'gh'}">${r.platform === 'Hugging Face' ? '🤗 Hugging Face' : '🐙 GitHub'}</span>
          <span class="eco-kit-tag">${r.kits.join(' · ')}</span>
        </div>
        <h3><a href="${r.url}" target="_blank" rel="noopener">${r.name} ↗</a></h3>
        <p class="eco-what">${r.whatItIs}</p>
        <div class="eco-how"><strong>${t(activeLang, 'eco.howLabel')}</strong> ${r.howWeUseIt}</div>
      </article>
    `
    )
    .join('');
}

let activeStoreSku: StoreSkuId = 'dev_pack';
let activeStoreQty = 1;

function renderStorePreview() {
  const grid = document.getElementById('store-sku-grid');
  const out = document.getElementById('store-proceeds-breakdown');
  const nameEl = document.getElementById('store-active-name');
  const qtyValEl = document.getElementById('store-qty-val');
  if (!grid || !out || !nameEl || !qtyValEl) return;

  grid.innerHTML = WAVE1_SKUS.map(
    (sku) => `
    <button type="button" class="sku-card" data-sku-id="${sku.id}" aria-pressed="${sku.id === activeStoreSku}">
      <span class="kit-num">${sku.wave}</span>
      <h3>${sku.name}</h3>
      <p style="margin:0; font-size:0.83rem; color:var(--muted);">${sku.subtitle}</p>
      <div style="font-size:0.76rem; color:var(--brand); font-weight:600;">🛡️ ${sku.complianceNote}</div>
      <div class="sku-price-row">
        <span class="sku-price">$${sku.retailUsd}</span>
        <span class="sku-ngo-badge">+$${sku.netToNgoUsd} → NGO</span>
      </div>
    </button>
  `
  ).join('');

  grid.querySelectorAll<HTMLButtonElement>('[data-sku-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeStoreSku = btn.dataset.skuId as StoreSkuId;
      renderStorePreview();
    });
  });

  const calc = calculateStoreProceeds(activeStoreSku, activeStoreQty);
  nameEl.textContent = `${calc.sku.name} — $${calc.grossUsd.toLocaleString()} est. gross`;
  qtyValEl.textContent = `${calc.qty}×`;

  const pct = (v: number) => ((v / Math.max(1, calc.grossUsd)) * 100).toFixed(1);
  out.innerHTML = `
    <div class="stacked-bar" role="img" aria-label="Cost and 100% net proceeds breakdown">
      <div class="seg-cogs" style="width:${pct(calc.cogsUsd)}%" title="Hardware COGS $${calc.cogsUsd}"></div>
      <div class="seg-comp" style="width:${pct(calc.complianceReserveUsd)}%" title="Compliance & Insurance $${calc.complianceReserveUsd}"></div>
      <div class="seg-fulf" style="width:${pct(calc.fulfillmentFeesUsd)}%" title="Fulfillment & Fees $${calc.fulfillmentFeesUsd}"></div>
      <div class="seg-ngo" style="width:${pct(calc.netToNgoUsd)}%" title="100% Net Proceeds to NGO $${calc.netToNgoUsd}"></div>
    </div>
    <div class="proceeds-legend">
      <div class="legend-tile"><span style="color:#64748b; font-weight:700;">■ Hardware &amp; Assembly</span><strong>$${calc.cogsUsd}</strong><span>${pct(calc.cogsUsd)}% COGS</span></div>
      <div class="legend-tile"><span style="color:#d97706; font-weight:700;">■ Testing &amp; Insurance</span><strong>$${calc.complianceReserveUsd}</strong><span>${pct(calc.complianceReserveUsd)}% Compliance</span></div>
      <div class="legend-tile"><span style="color:#0284c7; font-weight:700;">■ Fulfillment &amp; Payment</span><strong>$${calc.fulfillmentFeesUsd}</strong><span>${pct(calc.fulfillmentFeesUsd)}% Logistics</span></div>
      <div class="legend-tile" style="border-color:#16a34a;"><span style="color:#16a34a; font-weight:800;">■ 100% Net → 501(c)(3) NGO</span><strong style="color:#16a34a;">$${calc.netToNgoUsd} (${calc.ngoSharePct}%)</strong><span>Funds ~${calc.coliformTestsFundedEst} Coliform lab tests OR ~${calc.communityBrainKitsFundedEst} free rural kits (est.)</span></div>
    </div>
  `;
}

function renderGoalMatcher() {
  const pillsEl = document.getElementById('goal-pills');
  const resultEl = document.getElementById('goal-result');
  if (!pillsEl || !resultEl) return;

  const kicker = document.getElementById('goal-kicker');
  const head = document.getElementById('goal-matcher-heading');
  const sub = document.getElementById('goal-sub');
  if (activeLang === 'es') {
    if (kicker) kicker.textContent = 'EMPIEZA AQUÍ · SIN CONOCIMIENTOS TÉCNICOS';
    if (head) head.textContent = '🎯 ¿Qué Problema Quieres Resolver Hoy?';
    if (sub) sub.textContent = 'Cada persona llega con una meta diferente. Toca la tuya abajo para ir directo a la solución en lenguaje claro.';
  } else if (activeLang === 'fr') {
    if (kicker) kicker.textContent = 'COMMENCEZ ICI · AUCUNE COMPÉTENCE TECHNIQUE REQUISE';
    if (head) head.textContent = '🎯 Quel Problème Voulez-Vous Résoudre Aujourd’hui ?';
    if (sub) sub.textContent = 'Chaque visiteur a un objectif différent. Choisissez le vôtre pour accéder directement à la solution simple.';
  } else {
    if (kicker) kicker.textContent = 'START HERE · NO TECHNICAL KNOWLEDGE NEEDED';
    if (head) head.textContent = '🎯 What Problem Are You Trying to Solve Today?';
    if (sub) sub.textContent = 'Every person arrives with a different goal. Tap yours below to jump straight to the right plain-English solution—no jargon, no guessing.';
  }

  pillsEl.innerHTML = CUSTOMER_GOALS.map((g) => {
    const sel = g.id === activeGoalId;
    return `<button type="button" role="tab" class="goal-pill-btn" data-goal-id="${g.id}" aria-selected="${sel}" tabindex="${sel ? 0 : -1}">${g.emoji} ${g.label[activeLang]}</button>`;
  }).join('');

  const cur = CUSTOMER_GOALS.find((g) => g.id === activeGoalId) ?? CUSTOMER_GOALS[0];
  const langSuffix = activeLang === 'en' ? '' : `${cur.primaryCtaUrl.includes('?') ? '&' : '?'}lang=${activeLang}`;
  const ctaUrl = `${cur.primaryCtaUrl}${langSuffix}`;
  const simLabel = activeLang === 'es' ? '🔬 Probar Simulador Gratis ↗' : activeLang === 'fr' ? '🔬 Essayer le Simulateur Gratuit ↗' : '🔬 Try Free Browser Simulator ↗';
  const diyLabel = activeLang === 'es' ? '📖 Ver Pósteres Gratis ↓' : activeLang === 'fr' ? '📖 Voir les Posters Gratuits ↓' : '📖 View Free Picture Guides ↓';
  const whoLabel = activeLang === 'es' ? 'Ideal para:' : activeLang === 'fr' ? 'Idéal pour :' : 'Best for:';

  resultEl.innerHTML = `
    <div class="goal-result-top">
      <div>
        <div class="goal-badge">${cur.emoji} ${cur.label[activeLang]}</div>
        <h3>${cur.headline[activeLang]}</h3>
        <p class="goal-desc">${cur.problemSolved[activeLang]}</p>
      </div>
    </div>
    <div class="goal-meta-strip">
      <span><strong>✅ ${cur.easyPromise[activeLang]}</strong></span>
      <span><strong>${whoLabel}</strong> ${cur.whoItsFor[activeLang]}</span>
    </div>
    <div class="goal-result-actions">
      <a href="${ctaUrl}" class="btn btn-primary">${cur.primaryCtaLabel[activeLang]}</a>
      ${cur.simUrl.startsWith('http') ? `<a href="${cur.simUrl}" target="_blank" rel="noopener" class="btn">${simLabel}</a>` : ''}
      <a href="#visual-guides" class="btn">${diyLabel}</a>
    </div>
  `;

  pillsEl.querySelectorAll<HTMLButtonElement>('[data-goal-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeGoalId = (btn.dataset.goalId as CustomerGoalId) || 'dry_harvests';
      renderGoalMatcher();
    });
  });
}

function applyLanguage(lang: Lang, persist = true) {
  activeLang = lang;
  document.documentElement.lang = lang;
  if (persist) {
    try {
      window.localStorage.setItem('osae_lang', lang);
      const url = new URL(window.location.href);
      if (lang === 'en') url.searchParams.delete('lang');
      else url.searchParams.set('lang', lang);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore storage/history restrictions
    }
  }

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (key) el.textContent = t(lang, key);
  });
  document.querySelectorAll<HTMLInputElement>('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (key) el.placeholder = t(lang, key);
  });
  document.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
  });
  document.querySelectorAll<HTMLAnchorElement>('[data-keep-lang]').forEach((a) => {
    const base = a.getAttribute('href')?.split('?')[0] || './';
    a.setAttribute('href', lang === 'en' ? base : `${base}?lang=${lang}`);
  });

  renderGoalMatcher();
  renderHeroVisual();
  renderKitCards();
  renderPosterStudio();
  renderEcosystemGrid();
  renderStorePreview();
  if (lastSolarData) renderSolarResult(lastSolarData);
}

function bindEvents() {
  // Store Preview quantity slider
  const qtyInput = document.getElementById('store-qty') as HTMLInputElement | null;
  if (qtyInput) {
    qtyInput.addEventListener('input', () => {
      activeStoreQty = Number(qtyInput.value) || 1;
      renderStorePreview();
    });
  }

  // Language switcher (EN / ES / FR)
  document.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang as Lang;
      if (next === 'en' || next === 'es' || next === 'fr') applyLanguage(next, true);
    });
  });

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

  // Open-Meteo local solar lookup
  const cityInput = $<HTMLInputElement>('solar-city-input');
  $<HTMLFormElement>('solar-lookup-form').addEventListener('submit', (e) => {
    e.preventDefault();
    void runSolarLookup(cityInput.value);
  });
  document.querySelectorAll<HTMLButtonElement>('[data-city]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const city = btn.dataset.city!;
      cityInput.value = city;
      void runSolarLookup(city);
    });
  });

  // Ecosystem category pills
  document.querySelectorAll<HTMLButtonElement>('[data-eco-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeEcoCat = (btn.dataset.ecoCat as EcoCategory) || 'all';
      document.querySelectorAll<HTMLButtonElement>('[data-eco-cat]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      renderEcosystemGrid();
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

  // Copy localized universal phone photo safety prompt (EN / ES / FR)
  $<HTMLButtonElement>('btn-copy-universal-prompt').addEventListener('click', async () => {
    const btn = $<HTMLButtonElement>('btn-copy-universal-prompt');
    const ok = await copyText(PHOTO_PROMPTS_I18N[activeLang]);
    btn.textContent = ok ? t(activeLang, 'beg.promptCopied') : 'Copy failed';
    setTimeout(() => {
      btn.textContent = t(activeLang, 'beg.promptBtn');
    }, 3000);
  });

  // Private On-Device Photo Inspector (Canvas + Transformers.js WebGPU/WASM)
  $<HTMLElement>('photo-gpu-badge').textContent = hasWebGpuSupport()
    ? '⚡ WebGPU Ready (Fastest Local AI)'
    : '🧩 WebAssembly Ready (Universal Local AI)';

  const renderLocalChecks = (c: LocalPhotoChecks) => {
    const lightLabel =
      c.brightnessStatus === 'good'
        ? '✅ Good Lighting'
        : c.brightnessStatus === 'dark'
          ? '⚠️ Too Dark — Use Brighter Light'
          : '⚠️ Overexposed / Glare';
    const focusLabel =
      c.sharpnessStatus === 'sharp' ? '✅ Sharp Focus' : '⚠️ Soft / Blurry — Retake Closer';

    $<HTMLElement>('photo-local-checks').innerHTML = `
      <strong>Stage 1 · Instant Photo Quality Check (0 MB · On-Device)</strong>
      <div class="check-pills">
        <span class="check-pill ${c.brightnessStatus === 'good' ? 'check-ok' : 'check-warn'}">${lightLabel}</span>
        <span class="check-pill ${c.sharpnessStatus === 'sharp' ? 'check-ok' : 'check-warn'}">${focusLabel}</span>
        <span class="check-pill check-ok">${c.width}×${c.height} px</span>
      </div>
      <p style="margin:0.35rem 0 0; font-size:0.84rem; color:var(--muted);">${c.cueSummary}</p>
    `;
  };

  const renderAiScores = (scores: ZeroShotScore[]) => {
    const backend = getActiveAiBackend();
    $<HTMLElement>('photo-ai-results').innerHTML = `
      <strong>Stage 2 · Private Local AI Results (${backend} · Xenova/clip-vit-base-patch32)</strong>
      <div class="score-list">
        ${scores
          .map((s) => {
            const pct = Math.round(s.score * 100);
            return `
              <div class="score-row">
                <div class="score-head">
                  <span>${s.label}</span>
                  <strong>${pct}%</strong>
                </div>
                <div class="score-track"><div class="score-fill" style="width:${pct}%"></div></div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;
  };

  const loadPhotoUrl = (src: string) => {
    const previewWrap = $<HTMLElement>('photo-preview-wrap');
    const previewImg = $<HTMLImageElement>('photo-preview-img');
    previewImg.crossOrigin = 'anonymous';
    previewImg.onload = async () => {
      previewWrap.hidden = false;
      try {
        const checks = await analyzePhotoLocally(previewImg, inspectMode);
        currentPhotoDataUrl = checks.dataUrl;
        renderLocalChecks(checks);
        $<HTMLButtonElement>('btn-run-hf-ai').disabled = false;
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unable to analyze photo.';
        $<HTMLElement>('photo-local-checks').innerHTML = `<strong>⚠️ Error:</strong> ${msg}`;
      }
    };
    previewImg.src = src;
  };

  document.querySelectorAll<HTMLButtonElement>('[data-inspect-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      inspectMode = (btn.dataset.inspectMode as InspectMode) || 'wiring';
      document.querySelectorAll<HTMLButtonElement>('[data-inspect-mode]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      const previewImg = $<HTMLImageElement>('photo-preview-img');
      if (currentPhotoDataUrl && previewImg.naturalWidth > 0) {
        void analyzePhotoLocally(previewImg, inspectMode).then((checks) => {
          currentPhotoDataUrl = checks.dataUrl;
          renderLocalChecks(checks);
        });
      }
    });
  });

  $<HTMLInputElement>('photo-file-input').addEventListener('change', (e) => {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') loadPhotoUrl(reader.result);
    };
    reader.readAsDataURL(file);
  });

  $<HTMLButtonElement>('btn-sample-photo').addEventListener('click', () => {
    const sampleSrc =
      inspectMode === 'wiring'
        ? './images/biohub-step-by-step-guide.jpg'
        : './images/biohub-5-pieces-overview.jpg';
    loadPhotoUrl(sampleSrc);
  });

  $<HTMLButtonElement>('btn-run-hf-ai').addEventListener('click', async () => {
    if (!currentPhotoDataUrl) return;
    const btn = $<HTMLButtonElement>('btn-run-hf-ai');
    const progWrap = $<HTMLElement>('photo-ai-progress-wrap');
    const progStatus = $<HTMLElement>('photo-ai-status');
    const progPct = $<HTMLElement>('photo-ai-pct');
    const progBar = $<HTMLProgressElement>('photo-ai-bar');

    btn.disabled = true;
    progWrap.hidden = false;
    progBar.value = 5;
    progPct.textContent = '…';
    progStatus.textContent = 'Starting Hugging Face Transformers.js…';

    try {
      const scores = await runLocalHuggingFaceVision(currentPhotoDataUrl, inspectMode, (ev) => {
        const label = ev.file ? `${ev.status}: ${ev.file}` : ev.status;
        progStatus.textContent = label;
        if (typeof ev.progress === 'number') {
          const pct = Math.min(100, Math.max(0, Math.round(ev.progress)));
          progBar.value = pct;
          progPct.textContent = `${pct}%`;
        }
      });
      progBar.value = 100;
      progPct.textContent = '100%';
      progStatus.textContent = `Done (${getActiveAiBackend()} · 100% Private On-Device)`;
      renderAiScores(scores);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Local AI failed to load.';
      $<HTMLElement>('photo-ai-results').innerHTML = `
        <strong>⚠️ Could not run local browser model</strong>
        <p style="margin:0.35rem 0 0; font-size:0.84rem; color:var(--coral);">${msg}</p>
        <p style="margin:0.35rem 0 0; font-size:0.82rem; color:var(--muted);">Tip: Your Stage 1 focus &amp; lighting check already ran cleanly—use the <strong>Copy Safety Check Prompt</strong> button above with Gemini or a local mechanic.</p>
      `;
    } finally {
      btn.disabled = false;
    }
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

bindEvents();
applyLanguage(activeLang, false);
void runSolarLookup('Nairobi');


