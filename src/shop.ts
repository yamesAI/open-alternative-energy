// SPDX-License-Identifier: MIT
import './style.css';
import './shop.css';
import { calculateCartSummary, SHOP_CATALOG, type ShopCategory, type ShopSku } from './shopCatalog.ts';
import stripeData from './stripeLinks.json';

interface StripeLinkRecord {
  productId: string;
  paymentLinkUrl: string;
  retailUsd: number;
}

const STRIPE_MODE: string = stripeData.mode || 'test';
const STRIPE_LINKS: Record<string, StripeLinkRecord> = stripeData.links || {};

let activeCategory: ShopCategory = 'all';
const cart = new Map<string, number>();

// Pre-seed cart with 1× Day-1 Poster Deck so first-time visitors immediately see live NGO impact math
cart.set('OSAE-POSTERS-14', 1);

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

function buildCopyListingText(sku: ShopSku): string {
  const bullets = sku.whatsInBox.map((b) => `- ${b}`).join('\n');
  return [
    `${sku.name} ($${sku.retailUsd} USD) | SKU: ${sku.sku}`,
    '',
    sku.shortTagline,
    '',
    "WHAT'S IN THE BOX:",
    bullets,
    '',
    `LOCAL PARTS NOTE: ${sku.buyLocallyNote}`,
    `100% NET PROCEEDS -> 501(c)(3) NGO: Est. $${sku.netToNgoUsd} net/unit funds rural open-hardware kits & Coliform water testing.`,
    `WEIGHT: ${sku.weightGrams} g | HS CODE: ${sku.hsCode} | ZERO LITHIUM BATTERIES SHIPPED`,
    `LIVE SIMULATOR: ${sku.simUrl}`,
    `MIT REPO: ${sku.repoUrl}`,
    `MAKER KIT NOTICE: ${sku.complianceBadge}. Not a certified consumer appliance; follow SAFETY.md.`,
  ].join('\n');
}

function renderCatalog(): void {
  const grid = document.getElementById('sku-grid');
  if (!grid) return;

  const items = activeCategory === 'all' ? SHOP_CATALOG : SHOP_CATALOG.filter((s) => s.category === activeCategory);

  grid.innerHTML = items
    .map((s) => {
      const qty = cart.get(s.sku) || 0;
      const ngoPct = Math.round((s.netToNgoUsd / s.retailUsd) * 100);
      const cogsPct = (s.cogsUsd / s.retailUsd) * 100;
      const compPct = (s.complianceReserveUsd / s.retailUsd) * 100;
      const feesPct = (s.fulfillmentFeesUsd / s.retailUsd) * 100;
      const ngoBarPct = (s.netToNgoUsd / s.retailUsd) * 100;
      const stripeRec = STRIPE_LINKS[s.sku];
      const checkoutLabel = STRIPE_MODE === 'live' ? `💳 Buy Now ($${s.retailUsd}) ↗` : `🧪 Test Checkout ($${s.retailUsd}) ↗`;

      const cartControl =
        qty === 0
          ? `<button type="button" class="btn btn-primary" data-add="${escapeHtml(s.sku)}">+ Add to Cart</button>`
          : `<div class="qty-stepper" aria-label="Quantity for ${escapeHtml(s.sku)}">
               <button type="button" class="qty-btn" data-dec="${escapeHtml(s.sku)}" aria-label="Decrease quantity">−</button>
               <span class="qty-val">${qty}</span>
               <button type="button" class="qty-btn" data-inc="${escapeHtml(s.sku)}" aria-label="Increase quantity">+</button>
             </div>`;

      return `
        <article class="sku-card">
          <div class="sku-media">
            <img src="${escapeHtml(s.image)}" alt="${escapeHtml(s.name)}" loading="lazy" width="640" height="360" />
            <div class="sku-media-badges">
              <span class="sku-code-pill">${escapeHtml(s.sku)}</span>
              <span class="ioss-pill ${s.euIossEligible ? '' : 'b2b'}">${
                s.euIossEligible ? '🇪🇺 EU IOSS &lt;€150 · Zero Li' : '🏛️ Institutional B2B · Zero Li'
              }</span>
            </div>
          </div>

          <div class="sku-body">
            <div class="sku-wave">${escapeHtml(s.wave)}</div>
            <div class="sku-title-row">
              <h3 class="sku-title">${escapeHtml(s.name)}</h3>
              <div class="sku-price-col">
                <div class="sku-price">$${s.retailUsd}</div>
                <span class="sku-ngo-badge">💚 $${s.netToNgoUsd} (${ngoPct}%) → NGO</span>
              </div>
            </div>

            <p class="sku-tagline">${escapeHtml(s.shortTagline)}</p>

            <div class="cost-bar-wrap" aria-label="Price breakdown for ${escapeHtml(s.sku)}">
              <div class="cost-bar">
                <span class="seg-cogs" style="width:${cogsPct.toFixed(1)}%" title="COGS $${s.cogsUsd}"></span>
                <span class="seg-comp" style="width:${compPct.toFixed(1)}%" title="Compliance/QA $${s.complianceReserveUsd}"></span>
                <span class="seg-fees" style="width:${feesPct.toFixed(1)}%" title="Fees/Pack $${s.fulfillmentFeesUsd}"></span>
                <span class="seg-ngo" style="width:${ngoBarPct.toFixed(1)}%" title="Net to 501(c)(3) NGO $${s.netToNgoUsd}"></span>
              </div>
              <div class="cost-legend">
                <span>Parts: <strong>$${s.cogsUsd}</strong></span>
                <span>QA/Ins: <strong>$${s.complianceReserveUsd}</strong></span>
                <span>Pack/Fee: <strong>$${s.fulfillmentFeesUsd}</strong></span>
                <span>NGO: <strong>$${s.netToNgoUsd}</strong></span>
              </div>
            </div>

            <details class="sku-details">
              <summary>📦 What's in the Box &amp; Local Parts (${s.weightGrams} g · HS ${escapeHtml(s.hsCode)})</summary>
              <ul>
                ${s.whatsInBox.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
              </ul>
              <p class="sku-meta-note"><strong>Buy locally:</strong> ${escapeHtml(s.buyLocallyNote)}</p>
              <p class="sku-meta-note"><strong>Notice:</strong> ${escapeHtml(s.complianceBadge)}</p>
            </details>

            <div class="channel-chips" aria-label="Planned sales channels">
              ${s.shops.map((sh) => `<span class="channel-chip">${escapeHtml(sh)}</span>`).join('')}
            </div>

            <div class="sku-actions">
              <div class="sku-actions-primary">
                ${cartControl}
                ${
                  stripeRec
                    ? `<a href="${escapeHtml(stripeRec.paymentLinkUrl)}" target="_blank" rel="noopener" class="btn" title="${
                        STRIPE_MODE === 'live' ? 'Stripe Live Checkout' : 'Stripe Test Mode Sandbox — zero real card charges'
                      }">${checkoutLabel}</a>`
                    : ''
                }
              </div>
              <div class="sku-actions-secondary">
                <button type="button" class="btn-mini" data-copy-listing="${escapeHtml(s.sku)}">📋 Copy Tindie/Etsy Listing</button>
                <a href="${escapeHtml(s.simUrl)}" target="_blank" rel="noopener" class="btn-mini" style="text-decoration:none;">🔬 Free Sim ↗</a>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  grid.querySelectorAll<HTMLButtonElement>('[data-add]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sku = btn.dataset.add!;
      cart.set(sku, (cart.get(sku) || 0) + 1);
      renderAll();
      showToast(`Added ${sku} to Impact Cart`);
    });
  });

  grid.querySelectorAll<HTMLButtonElement>('[data-inc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sku = btn.dataset.inc!;
      cart.set(sku, Math.min(200, (cart.get(sku) || 0) + 1));
      renderAll();
    });
  });

  grid.querySelectorAll<HTMLButtonElement>('[data-dec]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sku = btn.dataset.dec!;
      const next = (cart.get(sku) || 0) - 1;
      if (next <= 0) cart.delete(sku);
      else cart.set(sku, next);
      renderAll();
    });
  });

  grid.querySelectorAll<HTMLButtonElement>('[data-copy-listing]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const skuCode = btn.dataset.copyListing!;
      const found = SHOP_CATALOG.find((s) => s.sku === skuCode);
      if (!found) return;
      try {
        await navigator.clipboard.writeText(buildCopyListingText(found));
        showToast(`Copied ${skuCode} listing for Tindie/Lectronz/Etsy!`);
      } catch {
        showToast('Clipboard blocked — view full listings in shop-exports/');
      }
    });
  });
}

function getCartEntries(): Array<{ sku: string; qty: number }> {
  return Array.from(cart.entries()).map(([sku, qty]) => ({ sku, qty }));
}

function renderCart(): void {
  const itemsEl = document.getElementById('cart-items');
  const summaryEl = document.getElementById('cart-summary');
  const clearBtn = document.getElementById('btn-clear-cart') as HTMLButtonElement | null;
  const navCount = document.getElementById('nav-cart-count');
  if (!itemsEl || !summaryEl) return;

  const entries = getCartEntries();
  const summary = calculateCartSummary(entries);

  if (navCount) navCount.textContent = String(summary.totalUnits);
  if (clearBtn) clearBtn.hidden = summary.totalUnits === 0;

  if (summary.totalUnits === 0) {
    itemsEl.innerHTML = `<div class="cart-empty">Your Impact Cart is empty. Add any kit on the left to calculate live 501(c)(3) NGO proceeds or generate a School/Co-op PO Quote.</div>`;
  } else {
    itemsEl.innerHTML = entries
      .map(({ sku, qty }) => {
        const item = SHOP_CATALOG.find((s) => s.sku === sku);
        if (!item) return '';
        return `
          <div class="cart-row">
            <div>
              <div class="cart-row-title">${escapeHtml(item.sku)} × ${qty}</div>
              <div class="cart-row-sub">$${item.retailUsd * qty} gross · 💚 $${item.netToNgoUsd * qty} → NGO</div>
            </div>
            <div class="qty-stepper">
              <button type="button" class="qty-btn" data-cart-dec="${escapeHtml(sku)}" aria-label="Remove one ${escapeHtml(sku)}">−</button>
              <span class="qty-val">${qty}</span>
              <button type="button" class="qty-btn" data-cart-inc="${escapeHtml(sku)}" aria-label="Add one ${escapeHtml(sku)}">+</button>
            </div>
          </div>
        `;
      })
      .join('');

    itemsEl.querySelectorAll<HTMLButtonElement>('[data-cart-inc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sku = btn.dataset.cartInc!;
        cart.set(sku, Math.min(200, (cart.get(sku) || 0) + 1));
        renderAll();
      });
    });

    itemsEl.querySelectorAll<HTMLButtonElement>('[data-cart-dec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sku = btn.dataset.cartDec!;
        const next = (cart.get(sku) || 0) - 1;
        if (next <= 0) cart.delete(sku);
        else cart.set(sku, next);
        renderAll();
      });
    });
  }

  const weightKg = (summary.totalWeightGrams / 1000).toFixed(2);
  summaryEl.innerHTML = `
    <div class="summary-line"><span>Hardware Parts (COGS)</span><span>$${summary.cogsUsd}</span></div>
    <div class="summary-line"><span>QA / Compliance / Insurance Reserve</span><span>$${summary.complianceReserveUsd}</span></div>
    <div class="summary-line"><span>Fulfillment &amp; Payment Fees</span><span>$${summary.fulfillmentFeesUsd}</span></div>
    <div class="summary-line"><span>Est. Parcel Weight (Zero Lithium)</span><span>${weightKg} kg</span></div>
    <div class="summary-line total"><span>Order Total (${summary.totalUnits} unit${summary.totalUnits === 1 ? '' : 's'})</span><span>$${summary.grossUsd} USD</span></div>
    <div class="summary-ngo-box">
      <div class="summary-ngo-big">💚 $${summary.netToNgoUsd} USD (${summary.ngoSharePct}%) → 501(c)(3) NGO</div>
      <div style="font-size:0.77rem; color:var(--muted);">
        Modeled impact (<code>verified: false</code>): funds ~<strong>${summary.coliformTestsFunded}</strong> community Coliform water tests OR ~<strong>${summary.ruralBrainKitsFunded}</strong> donated rural ESP32/Pico 2 brain kits.
      </div>
    </div>
  `;

  updatePoQuoteText();
}

function buildPoQuoteText(): string {
  const org = (document.getElementById('po-org') as HTMLInputElement | null)?.value.trim() || '[Organization / School / Co-op Name]';
  const contact = (document.getElementById('po-contact') as HTMLInputElement | null)?.value.trim() || '[Contact Name & Email]';
  const country = (document.getElementById('po-country') as HTMLInputElement | null)?.value.trim() || 'United States';

  const entries = getCartEntries().length > 0 ? getCartEntries() : [{ sku: 'OSAE-COOP-6IN1', qty: 1 }];
  const summary = calculateCartSummary(entries);
  const dateStr = new Date().toISOString().slice(0, 10);

  const lines = [
    '====================================================================',
    'OPENSOURCEALTERNATIVEENERGY — INSTITUTIONAL / CO-OP PO QUOTE REQUEST',
    '====================================================================',
    `Date:           ${dateStr}`,
    `Organization:   ${org}`,
    `Contact:        ${contact}`,
    `Ship-To Country:${country}`,
    `Status:         Pre-Launch PBC Planning Quote (Zero Live Charge)`,
    '',
    'LINE ITEMS:',
  ];

  for (const { sku, qty } of entries) {
    const item = SHOP_CATALOG.find((s) => s.sku === sku);
    if (!item) continue;
    lines.push(
      `- ${qty}x [${item.sku}] ${item.name} @ $${item.retailUsd} = $${item.retailUsd * qty} USD (HS ${item.hsCode}, ${item.weightGrams * qty} g)`
    );
  }

  lines.push(
    '',
    'TRANSPARENT COST & NGO PROCEEDS SUMMARY:',
    `  Total Units:              ${summary.totalUnits}`,
    `  Total Gross Quote:        $${summary.grossUsd} USD (excl. international freight/duties)`,
    `  Parts COGS + QA + Fees:   $${summary.cogsUsd + summary.complianceReserveUsd + summary.fulfillmentFeesUsd} USD`,
    `  100% Net Proceeds -> NGO: $${summary.netToNgoUsd} USD (${summary.ngoSharePct}%)`,
    `  Est. Parcel Weight:       ${(summary.totalWeightGrams / 1000).toFixed(2)} kg`,
    '',
    'SHIPPING & SAFETY DECLARATIONS:',
    '- ZERO lithium-ion / LiFePO4 batteries shipped (non-hazmat air/ground parcel).',
    '- Educational / laboratory MIT open-source hardware kits (not UL/CE/FCC/NSF certified).',
    '- Full open BOM, CAD, firmware & simulators: https://open-alternative-energy.yamesai.workers.dev/',
    '===================================================================='
  );
  return lines.join('\n');
}

function updatePoQuoteText(): void {
  const ta = document.getElementById('po-textarea') as HTMLTextAreaElement | null;
  if (ta) ta.value = buildPoQuoteText();
}

function renderAll(): void {
  renderCatalog();
  renderCart();
}

function setupTabs(): void {
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('.tab-btn'));
  function activate(tab: HTMLButtonElement): void {
    activeCategory = (tab.dataset.cat as ShopCategory) || 'all';
    tabs.forEach((t) => {
      const selected = t === tab;
      t.setAttribute('aria-selected', String(selected));
      t.tabIndex = selected ? 0 : -1;
    });
    renderCatalog();
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const nextIdx = e.key === 'ArrowRight' ? (idx + 1) % tabs.length : (idx - 1 + tabs.length) % tabs.length;
        tabs[nextIdx].focus();
        activate(tabs[nextIdx]);
      }
    });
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

function setupPoDialog(): void {
  const dialog = document.getElementById('po-dialog') as HTMLDialogElement | null;
  const openBtns = [document.getElementById('btn-open-po'), document.getElementById('btn-open-po-top')];
  const statusEl = document.getElementById('po-status');

  openBtns.forEach((btn) =>
    btn?.addEventListener('click', () => {
      updatePoQuoteText();
      dialog?.showModal();
    })
  );

  ['po-org', 'po-contact', 'po-country'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', updatePoQuoteText);
  });

  document.getElementById('btn-copy-po')?.addEventListener('click', async () => {
    const text = buildPoQuoteText();
    try {
      await navigator.clipboard.writeText(text);
      if (statusEl) statusEl.textContent = '✅ Copied to clipboard!';
    } catch {
      if (statusEl) statusEl.textContent = 'Select & copy from the box above.';
    }
  });

  document.getElementById('btn-download-po')?.addEventListener('click', () => {
    const blob = new Blob([buildPoQuoteText()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `OSAE-PO-Quote-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    if (statusEl) statusEl.textContent = '⬇️ Downloaded .txt quote!';
  });
}

function init(): void {
  const modeBadge = document.getElementById('stripe-mode-badge');
  if (modeBadge && STRIPE_MODE === 'live') {
    modeBadge.textContent = '✅ LIVE PBC STOREFRONT · 100% NET PROCEEDS → 501(c)(3) NGO';
    modeBadge.classList.add('is-live');
  }

  const params = new URLSearchParams(window.location.search);
  if (params.get('order') === 'thanks') {
    const banner = document.getElementById('order-thanks-banner');
    if (banner) banner.hidden = false;
  }

  document.getElementById('btn-clear-cart')?.addEventListener('click', () => {
    cart.clear();
    renderAll();
    showToast('Cleared Impact Cart');
  });

  setupTheme();
  setupTabs();
  setupPoDialog();
  renderAll();
}

init();
