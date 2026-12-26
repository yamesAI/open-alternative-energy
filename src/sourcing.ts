// SPDX-License-Identifier: MIT
import './style.css';
import './shop.css';
import './sourcing.css';
import { SHOP_CATALOG } from './shopCatalog.ts';
import {
  ALIBABA_MASTER_BOM,
  calculateBulkRun,
  type AlibabaPart,
  type FulfillmentMode,
  type SourcingRisk,
} from './sourcingData.ts';

let activeRisk: 'all' | SourcingRisk = 'all';
let searchTerm = '';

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
  }, 2600);
}

function riskLabel(risk: SourcingRisk): string {
  if (risk === 'genuine_only') return '🔴 Genuine / LCSC Only';
  if (risk === 'alibaba_verified') return '🟡 Alibaba Verified Bulk';
  return '🟢 Print / Mechanical / 3D';
}

function buildPartRfqText(p: AlibabaPart): string {
  return [
    `RFQ Component: ${p.name} [${p.partId}]`,
    `中文规格: ${p.chineseSpec}`,
    `Verified Ref: ${p.verifiedPartRef} | HS Code: ${p.hsCode} | Weight: ${p.weightGrams} g`,
    `Target Tiers: 25 pcs (~$${p.priceQty25Usd.toFixed(2)}) / 100 pcs (~$${p.priceQty100Usd.toFixed(2)}) / 500 pcs (~$${p.priceQty500Usd.toFixed(2)}) / 1,000 pcs (~$${p.priceQty1000Usd.toFixed(2)})`,
    `Delivery: EXW Shenzhen (domestic courier to our Shenzhen kitting warehouse) via Alibaba Trade Assurance`,
    `Mandatory QC Rule: ${p.qcCheckNote}`,
  ].join('\n');
}

function renderBomTable(): void {
  const tbody = document.getElementById('bom-tbody');
  if (!tbody) return;

  const q = searchTerm.trim().toLowerCase();
  const rows = ALIBABA_MASTER_BOM.filter((p) => {
    if (activeRisk !== 'all' && p.risk !== activeRisk) return false;
    if (!q) return true;
    return (
      p.partId.toLowerCase().includes(q) ||
      p.name.toLowerCase().includes(q) ||
      p.verifiedPartRef.toLowerCase().includes(q) ||
      p.usedInSkus.some((s) => s.toLowerCase().includes(q))
    );
  });

  if (rows.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:1.25rem; color:var(--muted);">No components match "${escapeHtml(searchTerm)}".</td></tr>`;
    return;
  }

  tbody.innerHTML = rows
    .map(
      (p) => `
      <tr>
        <td>
          <strong>${escapeHtml(p.name)}</strong>
          <span class="part-cn">${escapeHtml(p.chineseSpec)}</span>
          <span class="part-skus">${escapeHtml(p.partId)} · Used in: ${escapeHtml(p.usedInSkus.join(', '))}</span>
        </td>
        <td>
          <span class="risk-pill ${escapeHtml(p.risk)}">${riskLabel(p.risk)}</span>
          <div><strong>${escapeHtml(p.verifiedPartRef)}</strong></div>
          <div style="font-size:0.76rem; color:var(--muted);">${escapeHtml(p.recommendedChannel)}</div>
          <div class="qc-note">QC: ${escapeHtml(p.qcCheckNote)}</div>
        </td>
        <td>$${p.priceQty25Usd.toFixed(2)}</td>
        <td>$${p.priceQty100Usd.toFixed(2)}</td>
        <td>$${p.priceQty500Usd.toFixed(2)}</td>
        <td><strong>$${p.priceQty1000Usd.toFixed(2)}</strong></td>
        <td>
          <div class="bom-action-col">
            <a href="${escapeHtml(p.alibabaSearchUrl)}" target="_blank" rel="noopener" class="btn-mini" style="text-decoration:none; text-align:center;">🔍 Alibaba Search ↗</a>
            <button type="button" class="btn-mini" data-copy-part="${escapeHtml(p.partId)}">📋 Copy Bilingual RFQ</button>
          </div>
        </td>
      </tr>
    `
    )
    .join('');

  tbody.querySelectorAll<HTMLButtonElement>('[data-copy-part]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const part = ALIBABA_MASTER_BOM.find((item) => item.partId === btn.dataset.copyPart);
      if (!part) return;
      try {
        await navigator.clipboard.writeText(buildPartRfqText(part));
        showToast(`Copied bilingual Alibaba RFQ for ${part.partId}!`);
      } catch {
        showToast('Clipboard blocked — download sourcing-exports/alibaba_master_bom.csv');
      }
    });
  });
}

function getSelectedCalc() {
  const sku = (document.getElementById('calc-sku') as HTMLSelectElement | null)?.value || 'OSAE-AGRO-M1';
  const mode = ((document.getElementById('calc-mode') as HTMLSelectElement | null)?.value ||
    'shenzhen_3pl_dropship') as FulfillmentMode;
  const qty = Number((document.getElementById('calc-qty') as HTMLInputElement | null)?.value || 100);
  const tariff = Number((document.getElementById('calc-tariff') as HTMLSelectElement | null)?.value || 0);
  return calculateBulkRun(sku, qty, mode, tariff);
}

function renderCalculator(): void {
  const out = document.getElementById('calc-output');
  const qtyLabel = document.getElementById('calc-qty-label');
  if (!out) return;

  const q = getSelectedCalc();
  if (qtyLabel) qtyLabel.textContent = `${q.qty.toLocaleString()} units`;

  out.innerHTML = `
    <div class="kpi-box">
      <div class="kpi-label">Unit Landed Cost (Incl. ${q.tariffRatePct}% Tariff)</div>
      <div class="kpi-value">$${q.unitLandedCostUsd.toFixed(2)}</div>
      <div class="kpi-sub">BOM $${q.unitBomCogsUsd.toFixed(2)} + Kit/QC $${q.unitKittingQcUsd.toFixed(2)} + Ship $${q.unitFreightDdpUsd.toFixed(2)} + Tariff $${q.unitTariffUsd.toFixed(2)} + Ins $${q.unitComplianceReserveUsd.toFixed(2)}</div>
    </div>
    <div class="kpi-box">
      <div class="kpi-label">${q.discountPct > 0 ? `B2B Wholesale Price (−${q.discountPct}%)` : 'Direct Retail Price'}</div>
      <div class="kpi-value">$${q.unitWholesaleUsd.toFixed(2)}</div>
      <div class="kpi-sub">Retail $${q.sku.retailUsd} · Total Revenue: <strong>$${q.totalRevenueUsd.toLocaleString()}</strong></div>
    </div>
    <div class="kpi-box highlight">
      <div class="kpi-label">💚 100% Net → 501(c)(3) NGO</div>
      <div class="kpi-value">$${q.totalNetToNgoUsd.toLocaleString()}</div>
      <div class="kpi-sub">$${q.unitNetToNgoUsd.toFixed(2)}/unit (${q.ngoSharePct}% net margin) · Funds ~${Math.floor(q.totalNetToNgoUsd / 35).toLocaleString()} rural kits</div>
    </div>
    <div class="kpi-box">
      <div class="kpi-label">Escrow Split &amp; Logistics</div>
      <div class="kpi-value">${q.totalWeightKg.toLocaleString()} kg</div>
      <div class="kpi-sub">50% PO Deposit: <strong>$${q.deposit50Usd.toLocaleString()}</strong> · 50% Pre-Ship: $${q.balancePreShip50Usd.toLocaleString()} · ${escapeHtml(q.leadTimeDays)}</div>
    </div>
  `;
}

function buildProductionBriefText(): string {
  const q = getSelectedCalc();
  return [
    '======================================================================',
    'OPENSOURCEALTERNATIVEENERGY — BULK BUILD & FULFILLMENT BRIEF',
    '======================================================================',
    `SKU:                  ${q.sku.sku} — ${q.sku.name}`,
    `Quantity:             ${q.qty} units`,
    `Fulfillment Mode:     ${q.mode}`,
    `Tariff Assumption:    ${q.tariffRatePct}% ($${q.unitTariffUsd.toFixed(2)}/unit)`,
    `Lead Time Target:     ${q.leadTimeDays}`,
    `Est. Total Weight:    ${q.totalWeightKg} kg (ZERO LITHIUM BATTERIES / NON-HAZMAT)`,
    `HS Code:              ${q.sku.hsCode}`,
    '',
    'UNIT ECONOMICS (USD):',
    `  Volume BOM COGS:         $${q.unitBomCogsUsd.toFixed(2)}`,
    `  Shenzhen Kit + Flash QC: $${q.unitKittingQcUsd.toFixed(2)}`,
    `  DDP Freight / Last-Mile: $${q.unitFreightDdpUsd.toFixed(2)}`,
    `  Import Tariff Buffer:    $${q.unitTariffUsd.toFixed(2)}`,
    `  QA/Insurance Reserve:    $${q.unitComplianceReserveUsd.toFixed(2)}`,
    `  Total Landed Cost/Unit:  $${q.unitLandedCostUsd.toFixed(2)} (Total Batch Cost: $${q.totalLandedCostUsd.toLocaleString()})`,
    '',
    'B2B SALES & 501(c)(3) NGO PROCEEDS:',
    `  Sale Price / Unit:       $${q.unitWholesaleUsd.toFixed(2)} (${q.discountPct}% wholesale discount)`,
    `  Total Contract Value:    $${q.totalRevenueUsd.toLocaleString()} USD`,
    `  50% PO Deposit:          $${q.deposit50Usd.toLocaleString()} USD (funds Alibaba/LCSC procurement)`,
    `  50% Pre-Ship Balance:    $${q.balancePreShip50Usd.toLocaleString()} USD (released after AQL 1.5 QC pass)`,
    `  100% Net -> NGO Mission: $${q.totalNetToNgoUsd.toLocaleString()} USD (${q.ngoSharePct}%)`,
    '',
    'MANDATORY QC GATES:',
    '  - Genuine LCSC/authorized chips ONLY for ESP32 / SHT40 / SCD41 / BME280.',
    '  - Run scripts/bulk_flash_qc.py on 100% of MCUs + ANSI AQL 1.5 sample inspection.',
    '======================================================================',
  ].join('\n');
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

  const skuSelect = document.getElementById('calc-sku') as HTMLSelectElement | null;
  if (skuSelect) {
    skuSelect.innerHTML = SHOP_CATALOG.map(
      (s) => `<option value="${escapeHtml(s.sku)}">${escapeHtml(s.sku)} — ${escapeHtml(s.name)} ($${s.retailUsd})</option>`
    ).join('');
    skuSelect.value = 'OSAE-AGRO-M1';
    skuSelect.addEventListener('change', renderCalculator);
  }

  document.getElementById('calc-mode')?.addEventListener('change', renderCalculator);
  document.getElementById('calc-tariff')?.addEventListener('change', renderCalculator);
  const qtyInput = document.getElementById('calc-qty') as HTMLInputElement | null;
  qtyInput?.addEventListener('input', renderCalculator);

  document.querySelectorAll<HTMLButtonElement>('[data-preset-qty]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (qtyInput) qtyInput.value = btn.dataset.presetQty || '100';
      renderCalculator();
    });
  });

  document.getElementById('btn-copy-brief')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(buildProductionBriefText());
      showToast('Copied Bulk Production & B2B Quote Brief!');
    } catch {
      showToast('Clipboard blocked — see docs/ALIBABA-DROPSHIP-BULK-PROTOCOL.md');
    }
  });

  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('.tab-btn'));
  function activateTab(tab: HTMLButtonElement): void {
    activeRisk = (tab.dataset.risk as 'all' | SourcingRisk) || 'all';
    tabs.forEach((t) => {
      const sel = t === tab;
      t.setAttribute('aria-selected', String(sel));
      t.tabIndex = sel ? 0 : -1;
    });
    renderBomTable();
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

  document.getElementById('bom-search')?.addEventListener('input', (e) => {
    searchTerm = (e.target as HTMLInputElement).value;
    renderBomTable();
  });

  renderCalculator();
  renderBomTable();
}

init();
