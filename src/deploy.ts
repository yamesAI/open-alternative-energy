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

let activeFocus: 'all' | NeedFocus = 'all';
const customKits = new Map<string, number>();

// Initialize custom builder from Pilot #1 (Oaxaca & Chiapas)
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

  return [
    '========================================================================',
    `OPENSOURCEALTERNATIVEENERGY — COMMUNITY DEPLOYMENT CAMPAIGN BRIEF`,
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
        showToast('Clipboard blocked — see campaign-exports/crowdfunding_and_grant_templates.md');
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

  out.innerHTML = `
    <div class="builder-total-banner">
      <div class="kpi-label">OPEN-BOOK CAMPAIGN FUNDING TARGET</div>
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
    const contact = (document.getElementById('nom-contact') as HTMLInputElement | null)?.value.trim() || '[Contact]';
    const kits = (document.getElementById('nom-kits') as HTMLInputElement | null)?.value.trim() || '[Needed Kits]';

    const body = [
      '### Community Deployment Nomination (OpenSourceAlternativeEnergy)',
      `- **Community / Co-op:** ${org}`,
      `- **Location:** ${loc}`,
      `- **Primary Language(s):** ${lang}`,
      `- **Households / Farmers Served:** ${hh}`,
      `- **Local Contact:** ${contact}`,
      `- **Requested Kits:** ${kits}`,
      '',
      '**Community Pull & Co-Design Checklist:**',
      '- [ ] Local co-op/school/water board formally invites the 5-day Train-the-Trainer workshop',
      '- [ ] Local hardware market available for 12 V batteries/timber via Shopkeeper Cards',
      '- [ ] 1–2 local co-trainers nominated (paid stipend from campaign budget)',
    ].join('\n');

    const ta = document.getElementById('nom-preview') as HTMLTextAreaElement | null;
    if (ta) ta.value = body;
    const ghLink = document.getElementById('btn-gh-nom') as HTMLAnchorElement | null;
    if (ghLink) {
      ghLink.href = `https://github.com/yamesAI/open-alternative-energy/issues/new?title=${encodeURIComponent(
        `[Community Campaign] ${org} (${loc})`
      )}&body=${encodeURIComponent(body)}`;
    }
    return body;
  }

  function updateRepPreview(): string {
    const name = (document.getElementById('rep-name') as HTMLInputElement | null)?.value.trim() || '[Full Name]';
    const loc = (document.getElementById('rep-loc') as HTMLInputElement | null)?.value.trim() || '[Base Region]';
    const lang = (document.getElementById('rep-lang') as HTMLInputElement | null)?.value.trim() || '[Languages]';
    const role = (document.getElementById('rep-role') as HTMLSelectElement | null)?.value || 'Paid Local Ambassador / Co-Trainer';
    const skills = (document.getElementById('rep-skills') as HTMLInputElement | null)?.value.trim() || '[Hands-on skills]';
    const contact = (document.getElementById('rep-contact') as HTMLInputElement | null)?.value.trim() || '[Email / GitHub]';

    const body = [
      '### Field Representative / Local Trainer Application',
      `- **Name:** ${name}`,
      `- **Base Region:** ${loc}`,
      `- **Languages:** ${lang}`,
      `- **Role:** ${role}`,
      `- **Hands-On Skills:** ${skills}`,
      `- **Contact:** ${contact}`,
      '',
      '**Field Ethics & Safety Pledge:**',
      '- [ ] I commit to Train-the-Trainer pedagogy (leaving local repair mastery behind, never creating dependency).',
      '- [ ] I enforce all SAFETY.md gates (10 A fuse-first, phone-photo check, mandatory Coliform test on Kit 05, outdoor-only biochar, non-contact fence monitoring).',
      '- [ ] I commit to 30/60/90-day post-deployment remote support and honest impact logging.',
    ].join('\n');

    const ta = document.getElementById('rep-preview') as HTMLTextAreaElement | null;
    if (ta) ta.value = body;
    const ghLink = document.getElementById('btn-gh-rep') as HTMLAnchorElement | null;
    if (ghLink) {
      ghLink.href = `https://github.com/yamesAI/open-alternative-energy/issues/new?title=${encodeURIComponent(
        `[Field Rep Roster] ${name} — ${loc} (${role})`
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
  ['rep-name', 'rep-loc', 'rep-lang', 'rep-role', 'rep-skills', 'rep-contact'].forEach((id) =>
    document.getElementById(id)?.addEventListener('input', updateRepPreview)
  );

  document.getElementById('btn-copy-nom')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(updateNomPreview());
      const st = document.getElementById('nom-status');
      if (st) st.textContent = '✅ Copied brief!';
    } catch {
      showToast('Select & copy from the box above.');
    }
  });

  document.getElementById('btn-copy-rep')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(updateRepPreview());
      const st = document.getElementById('rep-status');
      if (st) st.textContent = '✅ Copied application!';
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
      showToast('Clipboard blocked — download campaign-exports/crowdfunding_and_grant_templates.md');
    }
  });

  renderPilots();
  renderKitInputs();
  renderBuilderOutput();
}

init();
