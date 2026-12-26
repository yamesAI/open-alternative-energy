// SPDX-License-Identifier: MIT
import './style.css';
import './shop.css';
import './sourcing.css';
import './deploy.css';
import { SHOP_CATALOG } from './shopCatalog.ts';
import {
  calculateDeploymentBudget,
  PILOT_REGIONS,
  type FieldRepModel,
  type KitAllocation,
  type NeedFocus,
  type PilotRegion,
} from './deployData.ts';
import stripeData from './stripeLinks.json';

type Lang = 'en' | 'es' | 'fr';

const DEPLOY_I18N: Record<Lang, Record<string, string>> = {
  en: {
    'nav.pilots': '8 Pilots',
    'nav.builder': 'Budget Builder',
    'btn.nominate': '📍 Nominate',
    'btn.rep': '🎒 Field Rep',
    'hero.title': 'Find Communities Who Need Kits, Fund Full Deployments, & Send Field Reps to Teach Local Mastery.',
    'hero.lead':
      'We never drop hardware and walk away. Every funded campaign pairs at-cost zero-lithium open-source kits with local hardware purchases (42–48% local spend), a paid local co-trainer, a 5-day Train-the-Trainer workshop, a village spare-parts bank, and 90-day WhatsApp/Signal accompaniment.',
  },
  es: {
    'nav.pilots': '8 Pilotos',
    'nav.builder': 'Presupuesto',
    'btn.nominate': '📍 Postular',
    'btn.rep': '🎒 Técnico',
    'hero.title': 'Conectamos Comunidades Con Kits Abiertos, Financiamos Campañas y Enviamos Capacitadores.',
    'hero.lead':
      'Nunca dejamos equipo sin capacitación. Cada campaña combina kits sin litio al costo, compras en ferreterías locales (42–48% gasto local), co-capacitador local pagado, taller de 5 días para formar formadores y 90 días de apoyo por WhatsApp.',
  },
  fr: {
    'nav.pilots': '8 Pilotes',
    'nav.builder': 'Budget',
    'btn.nominate': '📍 Proposer',
    'btn.rep': '🎒 Formateur',
    'hero.title': 'Trouver Les Communautés, Financer Les Kits & Former Des Techniciens Locaux Sur Le Terrain.',
    'hero.lead':
      'Jamais d’aide parachutée. Chaque campagne combine kits sans lithium à prix coûtant, achats locaux (42–48 % dans l’économie locale), co-formateur local rémunéré, atelier pratique de 5 jours et suivi WhatsApp/Signal de 90 jours.',
  },
};

interface SponsorLinkRec {
  productId: string;
  paymentLinkUrl: string;
  amountUsd: number;
}

const SPONSOR_LINKS: Record<string, SponsorLinkRec> =
  ((stripeData as unknown as { sponsorLinks?: Record<string, SponsorLinkRec> }).sponsorLinks) || {};
const STRIPE_MODE: string = stripeData.mode || 'test';

let activeFocus: 'all' | NeedFocus = 'all';
let currentLang: Lang = 'en';
const customKits = new Map<string, number>();

for (const k of PILOT_REGIONS[0].matchedKits) {
  customKits.set(k.sku, k.qty);
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function showToast(message: string): void {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = message;
  el.hidden = false;
  window.setTimeout(() => {
    el.hidden = true;
  }, 2700);
}

function applyLang(lang: Lang): void {
  currentLang = lang;
  window.localStorage.setItem('osae_lang', lang);
  document.documentElement.lang = lang;
  const dict = DEPLOY_I18N[lang];
  document.querySelectorAll<HTMLElement>('[data-dep-i18n]').forEach((el) => {
    const k = el.dataset.depI18n!;
    if (dict[k]) el.textContent = dict[k];
  });
  document.querySelectorAll<HTMLButtonElement>('[data-dep-lang]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.depLang === lang));
  });
  document.querySelectorAll<HTMLAnchorElement>('[data-keep-lang]').forEach((a) => {
    const base = a.getAttribute('href')?.split('?')[0] || './';
    a.setAttribute('href', lang === 'en' ? base : `${base}?lang=${lang}`);
  });
}

function renderSponsorTiers(): void {
  const grid = document.getElementById('sponsor-grid');
  if (!grid) return;

  const tiers = [
    {
      code: 'SPONSOR-35',
      amount: 35,
      title: '1 Rural Open-Source Brain + Shopkeeper Deck',
      desc: 'Funds 1 pre-flashed ESP32/Pico 2 controller + waterproof EN/ES/FR Shopkeeper Cards for a village trainee.',
    },
    {
      code: 'SPONSOR-145',
      amount: 145,
      title: '1 Local 12 V Solar Panel + LiFePO4 Battery',
      desc: 'Spent directly at a neighborhood solar shop near the pilot village (zero overseas battery hazmat).',
    },
    {
      code: 'SPONSOR-250',
      amount: 250,
      title: '1 Village Spare-Parts & Coliform Water-Lab Bank',
      desc: 'Leaves extra fuses, MOSFETs, SHT40 probes & Coliform/E. coli vials with local technicians for years of repairs.',
    },
    {
      code: 'SPONSOR-1200',
      amount: 1200,
      title: '1 Complete Solar Crop/Seed Dryer Station',
      desc: 'Funds full hardware, local timber/solar, and local co-trainer workshop serving 10–15 smallholder families.',
    },
  ];

  grid.innerHTML = tiers
    .map((t) => {
      const link = SPONSOR_LINKS[t.code]?.paymentLinkUrl;
      const btnLabel =
        STRIPE_MODE === 'live' ? `💚 Sponsor $${t.amount.toLocaleString()} ↗` : `🧪 Test Sponsor $${t.amount.toLocaleString()} ↗`;
      return `
        <article class="sponsor-card">
          <div class="sponsor-amount">$${t.amount.toLocaleString()}</div>
          <h3>${escapeHtml(t.title)}</h3>
          <p>${escapeHtml(t.desc)}</p>
          ${
            link
              ? `<a href="${escapeHtml(link)}" target="_blank" rel="noopener" class="btn btn-primary" style="text-align:center;">${btnLabel}</a>`
              : `<button type="button" class="btn btn-primary" disabled>Pending Sandbox Sync</button>`
          }
        </article>
      `;
    })
    .join('');
}

function getPilotBudget(r: PilotRegion) {
  return calculateDeploymentBudget({
    kits: r.matchedKits,
    repModel: r.defaultRepModel,
    daysOnSite: r.daysOnSite,
    householdsTarget: r.householdsTarget,
    includeLocalSolarMaterials: true,
  });
}

function buildCampaignPitchText(
  title: string,
  kits: KitAllocation[],
  repModel: FieldRepModel,
  daysOnSite: number,
  householdsTarget: number,
  includeLocalSolarMaterials: boolean
): string {
  const b = calculateDeploymentBudget({
    kits,
    repModel,
    daysOnSite,
    householdsTarget,
    includeLocalSolarMaterials,
  });
  const kitLines = kits
    .filter((k) => k.qty > 0)
    .map((k) => {
      const obj = SHOP_CATALOG.find((s) => s.sku === k.sku);
      return `  - ${k.qty}x [${k.sku}] ${obj ? obj.name : k.sku}`;
    });

  const headerNote =
    currentLang === 'es'
      ? 'OPENSOURCEALTERNATIVEENERGY — PROPUESTA DE CAMPAÑA COMUNITARIA (PRESUPUESTO ABIERTO)'
      : currentLang === 'fr'
      ? 'OPENSOURCEALTERNATIVEENERGY — DOSSIER DE CAMPAGNE COMMUNAUTAIRE (BUDGET OUVERT)'
      : 'OPENSOURCEALTERNATIVEENERGY — COMMUNITY DEPLOYMENT CAMPAIGN BRIEF';

  return [
    '========================================================================',
    headerNote,
    '========================================================================',
    `Campaign Target Region: ${title}`,
    `Households Served:      ~${b.householdsTarget} smallholder / community households`,
    `Field Rep Model:        ${repModel} (${daysOnSite} days on-site + 90-day WhatsApp/Signal mentorship)`,
    `Total Funding Goal:     $${b.totalCampaignTargetUsd.toLocaleString()} USD ($${b.costPerHouseholdUsd.toFixed(2)}/household)`,
    `Local Economy Share:    ${b.localSpendSharePct}% spent directly at local shops & paid local co-trainers`,
    `Best Funding Track:     ${b.recommendedFundingTrack}`,
    '',
    `KIT PACKAGE (${b.totalKits} ZERO-LITHIUM UNITS AT LANDED BULK COST):`,
    ...kitLines,
    '',
    '100% TRANSPARENT OPEN-BOOK BUDGET:',
    `  1. Hardware Kits (Bulk DDP at cost):        $${b.hardwareBulkCostUsd.toLocaleString()}`,
    `  2. Local 12V Solar/Battery/Lumber Stipend:  $${b.localSolarAndMaterialsUsd.toLocaleString()}`,
    `  3. Village Spare-Parts & Water-Lab Bank:    $${b.sparePartsAndLabReserveUsd.toLocaleString()}`,
    `  4. Field Rep Economy Travel & Stipend:      $${b.repTravelAndStipendUsd.toLocaleString()}`,
    `  5. Paid Local Co-Trainer & Workshop Meals:  $${b.localCoTrainerStipendUsd.toLocaleString()}`,
    `  6. 90-Day Remote Accompaniment Reserve:     $${b.remoteSupport90DayUsd.toLocaleString()}`,
    `  7. Platform Fees & Open Audit Buffer (5%):  $${b.campaignFeeAndAuditUsd.toLocaleString()}`,
    `  ----------------------------------------------------------------------`,
    `  TOTAL CAMPAIGN GOAL:                        $${b.totalCampaignTargetUsd.toLocaleString()} USD`,
    '',
    'LEAVE LOCAL MASTERY BEHIND:',
    '  - 5-Day Train-the-Trainer workshop certifies local technicians to repair & replicate.',
    '  - 100% MIT open-source blueprints, offline USB firmware & EN/ES/FR Shopkeeper Cards.',
    '  - Zero lithium hazmat shipped; mandatory Coliform testing on any Kit 05 rainwater build.',
    '  - Live simulators & open ledger: https://open-alternative-energy.yamesai.workers.dev/deploy',
    '========================================================================',
  ].join('\n');
}

function renderPilots(): void {
  const grid = document.getElementById('pilots-grid');
  if (!grid) return;

  const list = activeFocus === 'all' ? PILOT_REGIONS : PILOT_REGIONS.filter((r) => r.focus === activeFocus);

  grid.innerHTML = list
    .map((r) => {
      const b = getPilotBudget(r);
      return `
        <article class="pilot-card">
          <div class="pilot-top">
            <div>
              <div class="pilot-corridor">${escapeHtml(r.corridor)}</div>
              <h3>${escapeHtml(r.name)}</h3>
            </div>
            <div class="pilot-target">
              <div class="pilot-target-usd">$${Math.round(b.totalCampaignTargetUsd).toLocaleString()}</div>
              <span class="pilot-target-hh">$${Math.round(b.costPerHouseholdUsd)}/HH · ${r.householdsTarget} HH</span>
            </div>
          </div>

          <p class="pilot-need">${escapeHtml(r.documentedNeed)}</p>

          <div class="pilot-kits" aria-label="Matched open-source kits">
            ${r.matchedKits.map((k) => `<span class="pilot-kit-chip">${k.qty}× ${escapeHtml(k.sku)}</span>`).join('')}
          </div>

          <div class="pilot-meta">
            <span><strong>Languages:</strong> ${escapeHtml(r.languages)}</span>
            <span><strong>Local Spend:</strong> 💚 <strong>${b.localSpendSharePct}%</strong> stays in local shops &amp; co-trainer pay</span>
            <span><strong>Grant Fit:</strong> ${escapeHtml(r.recommendedGrant)}</span>
            <span><strong>Local Partners:</strong> ${escapeHtml(r.localPartnerArchetypes.join(' · '))}</span>
            <span><strong>Field Safety:</strong> ${escapeHtml(r.safetyAndCustomsNote)}</span>
          </div>

          <div class="pilot-actions">
            <button type="button" class="btn btn-primary" data-load-pilot="${escapeHtml(r.id)}">📊 Load Into Builder</button>
            <button type="button" class="btn-mini" data-copy-pilot="${escapeHtml(r.id)}">📋 Copy Pitch</button>
          </div>
        </article>
      `;
    })
    .join('');

  grid.querySelectorAll<HTMLButtonElement>('[data-load-pilot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const r = PILOT_REGIONS.find((p) => p.id === btn.dataset.loadPilot);
      if (!r) return;
      loadPilotIntoBuilder(r);
      document.getElementById('budget-builder')?.scrollIntoView({ behavior: 'smooth' });
      showToast(`Loaded "${r.name}" into Campaign Budget Builder`);
    });
  });

  grid.querySelectorAll<HTMLButtonElement>('[data-copy-pilot]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const r = PILOT_REGIONS.find((p) => p.id === btn.dataset.copyPilot);
      if (!r) return;
      const text = buildCampaignPitchText(r.name, r.matchedKits, r.defaultRepModel, r.daysOnSite, r.householdsTarget, true);
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied campaign pitch & open budget for ${r.corridor}!`);
      } catch {
        showToast('Clipboard blocked — download Grant & MOU templates');
      }
    });
  });
}

function loadPilotIntoBuilder(r: PilotRegion): void {
  const nameInput = document.getElementById('b-name') as HTMLInputElement | null;
  const repSelect = document.getElementById('b-rep-model') as HTMLSelectElement | null;
  const daysInput = document.getElementById('b-days') as HTMLInputElement | null;
  const hhInput = document.getElementById('b-households') as HTMLInputElement | null;

  if (nameInput) nameInput.value = r.name;
  if (repSelect) repSelect.value = r.defaultRepModel;
  if (daysInput) daysInput.value = String(r.daysOnSite);
  if (hhInput) hhInput.value = String(r.householdsTarget);

  customKits.clear();
  for (const k of r.matchedKits) customKits.set(k.sku, k.qty);
  renderKitInputs();
  renderBuilderOutput();
}

function loadRotary30kPreset(): void {
  const nameInput = document.getElementById('b-name') as HTMLInputElement | null;
  const repSelect = document.getElementById('b-rep-model') as HTMLSelectElement | null;
  const daysInput = document.getElementById('b-days') as HTMLInputElement | null;
  const hhInput = document.getElementById('b-households') as HTMLInputElement | null;
  const localSolar = document.getElementById('b-local-solar') as HTMLInputElement | null;

  if (nameInput) nameInput.value = 'Rotary Global Grant 2-County Program — Kenya WASH, Solar Cold Chain & Agroforestry (VTT)';
  if (repSelect) repSelect.value = 'rotary_vtt_team';
  if (daysInput) daysInput.value = '12';
  if (hhInput) hhInput.value = '600';
  if (localSolar) localSolar.checked = true;

  customKits.clear();
  customKits.set('OSAE-WATER-05', 16);
  customKits.set('OSAE-COLDROOM-02', 12);
  customKits.set('OSAE-AGRO-M1', 16);
  customKits.set('OSAE-AGRO-M2', 12);
  customKits.set('OSAE-COOP-6IN1', 6);
  customKits.set('OSAE-POSTERS-14', 24);

  renderKitInputs();
  renderBuilderOutput();
  showToast('Loaded Rotary Global Grant $30K+ 2-County Preset (with VTT Team)!');
}

function renderKitInputs(): void {
  const container = document.getElementById('kit-alloc-inputs');
  if (!container) return;

  container.innerHTML = SHOP_CATALOG.map((s) => {
    const qty = customKits.get(s.sku) || 0;
    return `
      <div class="kit-alloc-row">
        <label for="kit-qty-${escapeHtml(s.sku)}">${escapeHtml(s.sku)}<br/><span style="font-weight:500; color:var(--muted);">${escapeHtml(s.name.slice(0, 26))}…</span></label>
        <input type="number" id="kit-qty-${escapeHtml(s.sku)}" data-sku-qty="${escapeHtml(s.sku)}" min="0" max="200" value="${qty}" />
      </div>
    `;
  }).join('');

  container.querySelectorAll<HTMLInputElement>('[data-sku-qty]').forEach((inp) => {
    inp.addEventListener('input', () => {
      const sku = inp.dataset.skuQty!;
      const val = Math.max(0, Math.min(200, Number(inp.value) || 0));
      if (val <= 0) customKits.delete(sku);
      else customKits.set(sku, val);
      renderBuilderOutput();
    });
  });
}

function getBuilderState() {
  const title = (document.getElementById('b-name') as HTMLInputElement | null)?.value.trim() || 'Custom Community Pilot';
  const repModel = ((document.getElementById('b-rep-model') as HTMLSelectElement | null)?.value ||
    'visiting_rep_plus_local') as FieldRepModel;
  const daysOnSite = Number((document.getElementById('b-days') as HTMLInputElement | null)?.value || 7);
  const householdsTarget = Number((document.getElementById('b-households') as HTMLInputElement | null)?.value || 100);
  const includeLocalSolarMaterials = Boolean((document.getElementById('b-local-solar') as HTMLInputElement | null)?.checked);
  const kits: KitAllocation[] = Array.from(customKits.entries()).map(([sku, qty]) => ({ sku, qty }));
  return { title, repModel, daysOnSite, householdsTarget, includeLocalSolarMaterials, kits };
}

function renderBuilderOutput(): void {
  const out = document.getElementById('builder-output');
  const daysVal = document.getElementById('b-days-val');
  if (!out) return;

  const st = getBuilderState();
  if (daysVal) daysVal.textContent = `${st.daysOnSite} days`;

  const b = calculateDeploymentBudget({
    kits: st.kits,
    repModel: st.repModel,
    daysOnSite: st.daysOnSite,
    householdsTarget: st.householdsTarget,
    includeLocalSolarMaterials: st.includeLocalSolarMaterials,
  });

  const rotaryReady = b.totalCampaignTargetUsd >= 30000;

  out.innerHTML = `
    <div class="builder-total-banner">
      <div class="kpi-label">OPEN-BOOK CAMPAIGN FUNDING TARGET ${rotaryReady ? '· ✅ ROTARY $30K+ ELIGIBLE' : ''}</div>
      <div class="builder-total-big">$${b.totalCampaignTargetUsd.toLocaleString()} USD</div>
      <div style="font-size:0.82rem; color:var(--muted); margin-top:0.2rem;">
        <strong>$${b.costPerHouseholdUsd.toFixed(2)}</strong> per household (${b.householdsTarget} HH) ·
        <strong>${b.totalKits}</strong> kits · 💚 <strong>${b.localSpendSharePct}%</strong> local spend
      </div>
    </div>

    <div class="builder-lines">
      <div class="builder-line"><span>Hardware Kits (Bulk DDP at cost)</span><strong>$${b.hardwareBulkCostUsd.toLocaleString()}</strong></div>
      <div class="builder-line"><span>Local 12 V Solar, Battery &amp; Lumber Stipend</span><strong>$${b.localSolarAndMaterialsUsd.toLocaleString()}</strong></div>
      <div class="builder-line"><span>Village Spare-Parts &amp; Water-Lab Bank</span><strong>$${b.sparePartsAndLabReserveUsd.toLocaleString()}</strong></div>
      <div class="builder-line"><span>Field Rep Travel, Lodging &amp; Stipend</span><strong>$${b.repTravelAndStipendUsd.toLocaleString()}</strong></div>
      <div class="builder-line"><span>Paid Local Co-Trainer &amp; Workshop Meals</span><strong>$${b.localCoTrainerStipendUsd.toLocaleString()}</strong></div>
      <div class="builder-line"><span>90-Day WhatsApp/Signal Remote Support</span><strong>$${b.remoteSupport90DayUsd.toLocaleString()}</strong></div>
      <div class="builder-line"><span>Platform Fees &amp; Open Audit Buffer (5%)</span><strong>$${b.campaignFeeAndAuditUsd.toLocaleString()}</strong></div>
    </div>

    <div class="builder-track-note">
      <strong>Recommended Funding Engine:</strong><br/>
      ${escapeHtml(b.recommendedFundingTrack)}
    </div>
  `;
}

function setupDialogs(): void {
  const nomDialog = document.getElementById('nominate-dialog') as HTMLDialogElement | null;
  const repDialog = document.getElementById('rep-dialog') as HTMLDialogElement | null;

  function updateNomPreview(): string {
    const org = (document.getElementById('nom-org') as HTMLInputElement | null)?.value.trim() || '[Community / Co-op Name]';
    const loc = (document.getElementById('nom-loc') as HTMLInputElement | null)?.value.trim() || '[Town / Region / Country]';
    const lang = (document.getElementById('nom-lang') as HTMLInputElement | null)?.value.trim() || '[Languages]';
    const hh = (document.getElementById('nom-hh') as HTMLInputElement | null)?.value.trim() || '80';
    const contact = (document.getElementById('nom-contact') as HTMLInputElement | null)?.value.trim() || '[Private Contact]';
    const kits = (document.getElementById('nom-kits') as HTMLInputElement | null)?.value.trim() || '[Needed Kits]';

    const privateBody = [
      '### Community Deployment Nomination (OpenSourceAlternativeEnergy)',
      `- **Community / Co-op:** ${org}`,
      `- **Location:** ${loc}`,
      `- **Primary Language(s):** ${lang}`,
      `- **Households / Farmers Served:** ${hh}`,
      `- **Private Contact:** ${contact}`,
      `- **Requested Kits:** ${kits}`,
      '',
      '**Community Pull & Co-Design Checklist:**',
      '- [ ] Local co-op/school/water board formally invites the 5-day Train-the-Trainer workshop',
      '- [ ] Local hardware market available for 12 V batteries/timber via Shopkeeper Cards',
      '- [ ] 1–2 local co-trainers nominated (paid stipend from campaign budget)',
    ].join('\n');

    // Public-safe GitHub issue version ALWAYS redacts personal contact PII
    const publicSafeBody = privateBody.replace(
      `- **Private Contact:** ${contact}`,
      '- **Private Contact:** [REDACTED FOR PRIVACY — shared privately via email/WhatsApp]'
    );

    const ta = document.getElementById('nom-preview') as HTMLTextAreaElement | null;
    if (ta) ta.value = privateBody;

    const mailto = document.getElementById('btn-mailto-nom') as HTMLAnchorElement | null;
    if (mailto) {
      mailto.href = `mailto:deploy@opensourcealternativeenergy.org?subject=${encodeURIComponent(
        `[Community Campaign Nomination] ${org} (${loc})`
      )}&body=${encodeURIComponent(privateBody)}`;
    }
    const ghLink = document.getElementById('btn-gh-nom') as HTMLAnchorElement | null;
    if (ghLink) {
      ghLink.href = `https://github.com/yamesAI/open-alternative-energy/issues/new?title=${encodeURIComponent(
        `[Community Campaign] ${org} (${loc})`
      )}&body=${encodeURIComponent(publicSafeBody)}`;
    }
    return privateBody;
  }

  function updateRepPreview(): string {
    const name = (document.getElementById('rep-name') as HTMLInputElement | null)?.value.trim() || '[Full Name]';
    const loc = (document.getElementById('rep-loc') as HTMLInputElement | null)?.value.trim() || '[Base Region]';
    const lang = (document.getElementById('rep-lang') as HTMLInputElement | null)?.value.trim() || '[Languages]';
    const role = (document.getElementById('rep-role') as HTMLSelectElement | null)?.value || 'Paid Local Ambassador / Co-Trainer';
    const skills = (document.getElementById('rep-skills') as HTMLInputElement | null)?.value.trim() || '[Hands-on skills]';
    const contact = (document.getElementById('rep-contact') as HTMLInputElement | null)?.value.trim() || '[Private Email / WhatsApp]';

    const body = [
      '### Private Field Representative / Local Co-Trainer Application',
      `- **Name:** ${name}`,
      `- **Base Region:** ${loc}`,
      `- **Languages:** ${lang}`,
      `- **Role:** ${role}`,
      `- **Hands-On Skills:** ${skills}`,
      `- **Private Contact:** ${contact} (kept private — never posted publicly)`,
      '',
      '**Bench Qualification & Field Ethics Pledge:**',
      '- [ ] Ready to complete 1 dry-run bench build + phone-photo wiring check before field deployment.',
      '- [ ] Commit to Train-the-Trainer pedagogy (leaving local repair mastery behind, never creating dependency).',
      '- [ ] Enforce all SAFETY.md gates (10 A fuse-first, mandatory Coliform test on Kit 05, outdoor-only biochar, non-contact fence monitoring).',
      '- [ ] Commit to 30/60/90-day WhatsApp/Signal remote support and honest open reporting.',
    ].join('\n');

    const ta = document.getElementById('rep-preview') as HTMLTextAreaElement | null;
    if (ta) ta.value = body;

    const mailto = document.getElementById('btn-mailto-rep') as HTMLAnchorElement | null;
    if (mailto) {
      mailto.href = `mailto:reps@opensourcealternativeenergy.org?subject=${encodeURIComponent(
        `[Field Rep Application] ${name} — ${loc} (${role})`
      )}&body=${encodeURIComponent(body)}`;
    }
    return body;
  }

  ['btn-nominate-top', 'btn-nominate-hero'].forEach((id) =>
    document.getElementById(id)?.addEventListener('click', () => {
      updateNomPreview();
      nomDialog?.showModal();
    })
  );
  ['btn-rep-top', 'btn-rep-hero'].forEach((id) =>
    document.getElementById(id)?.addEventListener('click', () => {
      updateRepPreview();
      repDialog?.showModal();
    })
  );

  ['nom-org', 'nom-loc', 'nom-lang', 'nom-hh', 'nom-contact', 'nom-kits'].forEach((id) =>
    document.getElementById(id)?.addEventListener('input', updateNomPreview)
  );
  ['rep-name', 'rep-loc', 'rep-lang', 'rep-role', 'rep-skills', 'rep-contact'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', updateRepPreview);
    document.getElementById(id)?.addEventListener('change', updateRepPreview);
  });

  document.getElementById('btn-copy-nom')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(updateNomPreview());
      const st = document.getElementById('nom-status');
      if (st) st.textContent = '✅ Copied private brief!';
    } catch {
      showToast('Select & copy from the box above.');
    }
  });

  document.getElementById('btn-copy-rep')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(updateRepPreview());
      const st = document.getElementById('rep-status');
      if (st) st.textContent = '✅ Copied private application!';
    } catch {
      showToast('Select & copy from the box above.');
    }
  });
}

function setupTheme(): void {
  const saved = window.localStorage.getItem('osae_theme');
  if (saved === 'light' || saved === 'dark') {
    document.documentElement.dataset.theme = saved;
  }
  document.getElementById('btn-theme')?.addEventListener('click', () => {
    const cur = document.documentElement.dataset.theme;
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem('osae_theme', next);
  });
}

function init(): void {
  setupTheme();
  setupDialogs();

  const params = new URLSearchParams(window.location.search);
  if (params.get('sponsor') === 'thanks') {
    const banner = document.getElementById('sponsor-thanks-banner');
    if (banner) banner.hidden = false;
  }

  const qLang = params.get('lang') || window.localStorage.getItem('osae_lang') || 'en';
  applyLang(qLang === 'es' || qLang === 'fr' ? qLang : 'en');
  document.querySelectorAll<HTMLButtonElement>('[data-dep-lang]').forEach((btn) => {
    btn.addEventListener('click', () => applyLang((btn.dataset.depLang as Lang) || 'en'));
  });

  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('.tab-btn'));
  function activateTab(tab: HTMLButtonElement): void {
    activeFocus = (tab.dataset.focus as 'all' | NeedFocus) || 'all';
    tabs.forEach((t) => {
      const sel = t === tab;
      t.setAttribute('aria-selected', String(sel));
      t.tabIndex = sel ? 0 : -1;
    });
    renderPilots();
  }
  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const nextIdx = e.key === 'ArrowRight' ? (idx + 1) % tabs.length : (idx - 1 + tabs.length) % tabs.length;
        tabs[nextIdx].focus();
        activateTab(tabs[nextIdx]);
      }
    });
  });

  ['b-name', 'b-rep-model', 'b-days', 'b-households', 'b-local-solar'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', renderBuilderOutput);
    document.getElementById(id)?.addEventListener('change', renderBuilderOutput);
  });

  document.getElementById('btn-rotary-30k')?.addEventListener('click', loadRotary30kPreset);
  document.getElementById('btn-print-brief')?.addEventListener('click', () => window.print());

  document.getElementById('btn-copy-campaign')?.addEventListener('click', async () => {
    const st = getBuilderState();
    const text = buildCampaignPitchText(
      st.title,
      st.kits,
      st.repModel,
      st.daysOnSite,
      st.householdsTarget,
      st.includeLocalSolarMaterials
    );
    try {
      await navigator.clipboard.writeText(text);
      showToast('Copied Complete Campaign Pitch & Open-Book Budget!');
    } catch {
      showToast('Clipboard blocked — download Grant & MOU templates');
    }
  });

  renderSponsorTiers();
  renderPilots();
  renderKitInputs();
  renderBuilderOutput();
}

init();
