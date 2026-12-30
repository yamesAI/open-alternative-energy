#!/usr/bin/env node
// SPDX-License-Identifier: MIT
// Generates 8 print-ready, illustrated MIT open-source PDF field manuals into public/pdfs/
// using headless Chrome (--print-to-pdf) with inline vector SVGs and embedded 16:9 posters.

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SVG_BAILER_FLAP,
  SVG_DEPTH_GAUGE,
  SVG_JARS,
  SVG_RIG_SYSTEM,
  SVG_ROPE_COMPARE,
  SVG_SANITARY_WELL,
  SVG_STAR_BIT,
} from './wellDrillSvgs.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'public', 'pdfs');
const IMG_DIR = path.join(ROOT, 'public', 'images');
const HUB_URL = 'https://open-alternative-energy.yamesai.workers.dev';

fs.mkdirSync(OUT_DIR, { recursive: true });

function imgDataUri(filename) {
  const full = path.join(IMG_DIR, filename);
  if (!fs.existsSync(full)) return '';
  const b64 = fs.readFileSync(full).toString('base64');
  return `data:image/jpeg;base64,${b64}`;
}

function wrapDoc({ title, subtitle, badge, sdgs, canonicalPath, bodyHtml }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${title}</title>
<style>
  @page {
    size: letter portrait;
    margin: 0.52in 0.52in 0.62in 0.52in;
    @top-left { content: ""; }
    @top-right { content: ""; }
    @bottom-left {
      content: "OpenSourceAlternativeEnergy · MIT Open Field Manual · ${HUB_URL}${canonicalPath}";
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 7.5pt;
      color: #4b6057;
    }
    @bottom-right {
      content: "Page " counter(page) " of " counter(pages);
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 8pt;
      font-weight: 700;
      color: #15803d;
    }
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif;
    color: #0f1d17;
    font-size: 10pt;
    line-height: 1.48;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .cover-banner {
    background: linear-gradient(135deg, #0f2e1f 0%, #15803d 100%);
    color: #ffffff;
    padding: 20px 22px;
    border-radius: 10px;
    margin-bottom: 14px;
  }
  .cover-kicker {
    font-size: 8.5pt;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #bbf7d0;
    font-weight: 700;
    margin-bottom: 6px;
  }
  .cover-banner h1 {
    margin: 0 0 6px 0;
    font-size: 20pt;
    line-height: 1.18;
    color: #ffffff;
  }
  .cover-sub {
    margin: 0 0 10px 0;
    font-size: 10.5pt;
    color: #e6f9ed;
  }
  .cover-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    font-size: 8.5pt;
  }
  .pill {
    display: inline-block;
    background: rgba(255,255,255,0.16);
    border: 1px solid rgba(255,255,255,0.28);
    padding: 2px 9px;
    border-radius: 999px;
    color: #ffffff;
    font-weight: 600;
  }
  h2 {
    font-size: 13pt;
    color: #14532d;
    border-bottom: 2px solid #bbf7d0;
    padding-bottom: 3px;
    margin: 16px 0 8px 0;
    page-break-after: avoid;
  }
  h3 {
    font-size: 10.8pt;
    color: #0f1d17;
    margin: 11px 0 5px 0;
    page-break-after: avoid;
  }
  p { margin: 0 0 8px 0; }
  ul, ol { margin: 0 0 8px 0; padding-left: 18px; }
  li { margin-bottom: 3px; }
  .lead-box {
    background: #f0fdf4;
    border-left: 4px solid #15803d;
    padding: 10px 13px;
    border-radius: 0 8px 8px 0;
    margin-bottom: 12px;
    break-inside: avoid;
  }
  .warn-box {
    background: #fef2f2;
    border: 1.5px solid #fca5a5;
    border-left: 5px solid #dc2626;
    padding: 10px 13px;
    border-radius: 6px;
    margin: 10px 0;
    break-inside: avoid;
  }
  .warn-box strong { color: #991b1b; }
  .tip-box {
    background: #fffbeb;
    border: 1px solid #fcd34d;
    border-left: 4px solid #d97706;
    padding: 9px 12px;
    border-radius: 6px;
    margin: 10px 0;
    break-inside: avoid;
  }
  .figure {
    margin: 10px 0 12px 0;
    break-inside: avoid;
  }
  .figure img {
    width: 100%;
    height: auto;
    border-radius: 8px;
    border: 1px solid #d1dfd7;
    display: block;
  }
  .figcaption {
    font-size: 8.5pt;
    color: #4b6057;
    margin-top: 4px;
    font-style: italic;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    margin: 8px 0 12px 0;
    font-size: 9pt;
    break-inside: avoid;
  }
  th, td {
    border: 1px solid #cbd5e1;
    padding: 5px 7px;
    text-align: left;
    vertical-align: top;
  }
  th {
    background: #ecfdf5;
    color: #14532d;
    font-weight: 700;
  }
  .shop-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin: 8px 0 12px 0;
  }
  .shop-card {
    border: 1.5px solid #cbd5e1;
    border-radius: 8px;
    padding: 9px 11px;
    background: #f8fafc;
    break-inside: avoid;
    font-size: 9pt;
  }
  .shop-card h4 {
    margin: 0 0 5px 0;
    color: #14532d;
    font-size: 9.8pt;
  }
  .dont-buy {
    margin-top: 5px;
    padding: 5px 7px;
    background: #fef2f2;
    border-radius: 4px;
    color: #991b1b;
    font-size: 8.5pt;
  }
  .page-break { page-break-before: always; }
  .ref-footer {
    margin-top: 14px;
    padding-top: 8px;
    border-top: 1px solid #cbd5e1;
    font-size: 8.5pt;
    color: #4b6057;
    break-inside: avoid;
  }
  code {
    background: #f1f5f9;
    padding: 1px 4px;
    border-radius: 3px;
    font-size: 8.8pt;
  }
</style>
</head>
<body>
  <div class="cover-banner">
    <div class="cover-kicker">${badge} · OpenSourceAlternativeEnergy (MIT Free Field Manual)</div>
    <h1>${title}</h1>
    <p class="cover-sub">${subtitle}</p>
    <div class="cover-meta">
      <span class="pill">License: MIT (100% Free Forever)</span>
      <span class="pill">${sdgs}</span>
      <span class="pill">Online Guide: ${HUB_URL}${canonicalPath}</span>
      <span class="pill">Updated: Dec 2026</span>
    </div>
  </div>
  ${bodyHtml}
</body>
</html>`;
}

function renderPdf(html, outFilename) {
  const tmpHtml = path.join(os.tmpdir(), `osae-${outFilename}.html`);
  const outPdf = path.join(OUT_DIR, outFilename);
  fs.writeFileSync(tmpHtml, html, 'utf8');
  execFileSync(
    '/usr/bin/google-chrome',
    [
      '--headless',
      '--disable-gpu',
      '--no-sandbox',
      '--disable-dev-shm-usage',
      '--print-to-pdf-no-header',
      `--print-to-pdf=${outPdf}`,
      `file://${tmpHtml}`,
    ],
    { stdio: 'pipe' }
  );
  fs.unlinkSync(tmpHtml);
  const kb = Math.round(fs.statSync(outPdf).size / 1024);
  console.log(`Generated ${outFilename} (${kb} KB)`);
}

// ============================================================================
// 1. NEW: Hand-Powered Percussion (Cable-Tool) Water Well Drill Manual
// ============================================================================
const WELL_DRILL_BODY = `
<div class="lead-box">
  <strong>Plain-English Summary:</strong> A hand-powered percussion (cable-tool) water well drill uses gravity instead of fuel. A crew of 3–6 people lifts and drops a heavy hardened steel bit (30–55 kg) on a braided rope suspended from a wooden or steel tripod, chipping soil and soft rock into wet mud that is lifted out with a hinged-valve bailer tube. Typical hand-drilled depths reach <strong>10–40 m (30–130 ft)</strong> for <strong>$80–$250 in locally welded scrap steel</strong>.
</div>

<div class="warn-box">
  <strong>Safety &amp; Public-Health Notice (Read First):</strong> Open-source educational plans only (MIT license) — not a certified civil/geotechnical design. Always (1) verify underground utilities (power, gas, water lines) before digging, (2) wear steel-toe boots, eye protection, and leather gloves during welding and rope hauling, (3) keep bystanders clear of the tripod drop zone, (4) locate drinking wells at least <strong>15–30 m uphill</strong> of latrines, septic tanks, and livestock pens, and (5) shock-chlorinate and pass a mandatory <strong>Coliform / E. coli</strong> water test before drinking.
</div>

<h2>1. How Hand Percussion (Cable-Tool) Drilling Works</h2>
<p>Percussion drilling is the world's oldest deep-well method (over 3,000 years old). Unlike rotary rigs that need diesel engines and mud pumps, a cable-tool rig needs only four core parts: a <strong>tripod + pulley</strong>, a <strong>12 mm braided rope</strong>, a <strong>heavy drill bit</strong>, and a <strong>flap-valve bailer</strong>. Add water to dry holes so the falling bit turns cuttings into pourable mud slurry.</p>
<div class="figure">
  ${SVG_RIG_SYSTEM}
  <div class="figcaption">Figure 1 — Complete field geometry of a hand-powered cable-tool percussion well rig. Lift 0.5–1.0 m and release cleanly so gravity does the cutting.</div>
</div>

<table>
  <thead>
    <tr><th>Parameter</th><th>Hand-Powered Crew (3–6 people)</th><th>Small Winch / Solar-Assisted</th><th>Why It Matters</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Typical Well Depth</strong></td><td>10–35 m (30–115 ft)</td><td>25–60 m (80–200 ft)</td><td>Hand lifting slows past 35 m as wet rope + tool weight climbs</td></tr>
    <tr><td><strong>Bit Diameter</strong></td><td>100 mm (4 in) for 100 mm casing</td><td>100–150 mm (4–6 in)</td><td>Bit wobbles slightly, cutting a ~140–160 mm hole in soft ground</td></tr>
    <tr><td><strong>Bit Weight &amp; Length</strong></td><td>30–55 kg (65–120 lb) · 1.2–1.35 m</td><td>55–110 kg (120–240 lb) · 1.5 m</td><td>Heavy shaft keeps hole plumb; avoid lightweight narrow bits</td></tr>
    <tr><td><strong>Local Fabrication Cost</strong></td><td>$80–$250 USD (scrap steel + weld)</td><td>$400–$1,200 USD (with winch)</td><td>Every steel part can be forged or welded at a village metal shop</td></tr>
  </tbody>
</table>

<div class="page-break"></div>
<h2>2. Fabricating the Drill Bit (Welded Star Bit &amp; Forged Chisel Bit)</h2>
<p>The bit has one job: <strong>crush earth and small stones into fine mud without sticking</strong>. Always make the steel shaft narrower than the cutting face so mud and water rush upward past the bit during every drop. Use solid scrap steel (heavy truck axle, hydraulic piston rod, or welded bundle of 25 mm steel bars) for the shaft, and cut the cutting teeth from <strong>hardened automotive or truck leaf spring steel</strong> (8–12 mm thick).</p>
<div class="figure">
  ${SVG_STAR_BIT}
  <div class="figcaption">Figure 2 — (A) 1.35 m welded star bit; (B) 3-piece interlocking leaf-spring tooth layout; (C) forged rock chisel bit with mud bypass flutes.</div>
</div>
<ul>
  <li><strong>Bevel, never knife-sharpen:</strong> A razor-sharp point stabs into clay and jams. Bevel cutting edges to ~45° so each blow takes small, steady chips.</li>
  <li><strong>Inward V-taper (25–50 mm):</strong> Outer wings stand slightly lower than the center so pebbles tumble inward and get crushed cleanly instead of pushing the bit sideways into a crooked hole.</li>
  <li><strong>Inspect welds every hour:</strong> A tooth or top loop that snaps 25 m downhole can force abandoning the borehole.</li>
</ul>

<h2>3. Building the Sludge Bailer &amp; Hinged Flap Valve</h2>
<p>After chopping 30–60 cm of new mud, swap the bit for the <strong>bailer</strong>—a 1.35 m hollow steel tube with a one-way trapdoor at its base. Drop and pump it up and down 3–5 times to gulp mud slurry, then haul it up and tip it out.</p>
<div class="figure">
  ${SVG_BAILER_FLAP}
  <div class="figcaption">Figure 3 — Bailer tube dimensions and hinged flap-valve cycle: opens upward on drop, seals flat under mud weight on lift.</div>
</div>
<ul>
  <li><strong>Tube sizing:</strong> Use 100–150 mm steel pipe with 4.5–6 mm (3/16–1/4 in) wall thickness so it holds ~12–18 L of slurry without exceeding what your crew can haul.</li>
  <li><strong>Reinforced inner shoe:</strong> Weld a 50 mm tall inner steel ring (6–12 mm thick) inside the bottom lip and bevel the outer edge inward. The flap valve rests flat on top of this inner ring.</li>
  <li><strong>Hinge material:</strong> Either a heavy steel pin hinge or a bolted flap cut from thick conveyor belt / reinforced truck tire sidewall. Taper the upper pipe rim smoothly around the top loop so it never catches on borehole walls or temporary casing.</li>
</ul>

<div class="page-break"></div>
<h2>4. Mechanical Jars, 90° Safety Hook &amp; Fishing Tools</h2>
<p>Instead of tying the rope directly to a fixed loop, weld a <strong>sliding jar loop</strong> (giving ~300 mm / 1 ft of vertical play) paired with a long <strong>90° locking jar hook</strong>. If the bit wedges in clay or gravel, slacken the rope 30 cm and jerk sharply upward—the hook slams the top of the loop like an upward slide-hammer to knock the tool free.</p>
<div class="figure">
  ${SVG_JARS}
  <div class="figcaption">Figure 4 — Sliding percussion jars (300 mm stroke) and 90° keyhole safety hook that stays locked inside narrow boreholes.</div>
</div>

<h2>5. Tripod, Pulley, Rope &amp; Acoustic Water-Table Depth Gauge</h2>
<ul>
  <li><strong>Tripod geometry:</strong> Use three green, straight, non-brittle timber poles (3.6–5.5 m long; ≥15 cm base, ≥10 cm top) or Schedule 40 steel pipes with base plates. Space feet in an equal triangle centered over the hole, bury feet 30 cm deep, lash the apex with chain/heavy rope, and drive hardwood wedges tight into the apex lashing. Lash a horizontal rest pole 1 m above ground to lean wet tools cleanly.</li>
  <li><strong>Pulley:</strong> Use a steel bearing pulley with a groove ≥12 mm wide (or a smooth, burr-free rim of a scrap motorcycle/trailer wheel with the tire removed).</li>
</ul>
<div class="figure">
  ${SVG_ROPE_COMPARE}
  <div class="figcaption">Figure 5 — Rope choice directly affects crew safety and tool control. Always fit a metal rope thimble (eye) at the tool end.</div>
</div>
<div class="figure">
  ${SVG_DEPTH_GAUGE}
  <div class="figcaption">Figure 6 — (A) Cupped bamboo or pinched-pipe acoustic "plop" water-table depth sounder; (B) mosquito-mesh formation &amp; gravel-pack sieve.</div>
</div>

<div class="page-break"></div>
<h2>6. Ground Conditions &amp; Sanitary Well Completion (AWWA A100 / C654)</h2>
<p>Drilling the hole is only half the job. Most unsafe village wells fail because polluted surface rainwater seeps straight down the outside of the pipe. Follow these sanitary completion engineering rules:</p>
<div class="figure">
  ${SVG_SANITARY_WELL}
  <div class="figcaption">Figure 7 — Sanitary well completion cutaway: sloped concrete apron, tremie bentonite-cement seal, washed siliceous gravel filter pack, and slotted screen.</div>
</div>

<table>
  <thead>
    <tr><th>Ground Layer</th><th>Percussion Behavior</th><th>Field Action Required</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Firm Clay / Silt</strong></td><td>Holds open well; sticky</td><td>Add water slowly so mud stays soupy; use beveled (not knife-sharp) star bit</td></tr>
    <tr><td><strong>Loose Sand / Gravel</strong></td><td>Walls cave inward</td><td>Drive temporary steel/PVC casing ahead of the bit; bail from inside casing</td></tr>
    <tr><td><strong>Soft Sandstone / Shale</strong></td><td>Steady 0.5–2 m/day</td><td>Ideal for forged chisel bit + 45–55 kg weight; sharpen tip daily</td></tr>
    <tr><td><strong>Hard Granite / Basalt</strong></td><td>Very slow (&lt;0.3 m/day)</td><td>Hand percussion reaches practical limit; use rotary/DTH rig or relocate site</td></tr>
  </tbody>
</table>

<div class="tip-box">
  <strong>Critical PVC Casing Engineering Guard:</strong> Never pour hot, neat Portland cement slurry around an empty thin-wall PVC well pipe—exothermic curing heat softens PVC and can collapse the casing! Use low-heat bentonite-cement grout placed bottom-up via a tremie pipe while keeping the PVC casing filled with cool water. After development (&lt;5 mg/L sand), shock-chlorinate to <strong>≥100 mg/L</strong> available chlorine, flush until residual is safe, and pass a <strong>Coliform / E. coli</strong> test before drinking.
</div>

<h2>7. Printable "Show This to the Shopkeeper &amp; Welder" Cards (EN / ES / FR)</h2>
<div class="shop-grid">
  <div class="shop-card">
    <h4>🔧 English — Welding &amp; Scrap Metal Shop</h4>
    <p><em>"I am making a hand-powered cable-tool water well drill. I need: (1) one 1.3 m solid steel shaft (truck axle or 75 mm bar, 30–50 kg), (2) truck leaf-spring steel (8–12 mm thick) welded into a 100 mm 4-wing star bit, (3) 1.35 m of 100–125 mm steel pipe (5 mm wall) with a bottom flap-valve shoe for a bailer, and (4) 16 mm + 25 mm smooth steel rod for sliding jars and a 90° jar hook."</em></p>
    <div class="dont-buy"><strong>❌ DO NOT USE:</strong> Brittle cast iron, thin exhaust tubing, or weak tack welds—broken downhole steel can ruin the well.</div>
  </div>
  <div class="shop-card">
    <h4>🔧 Español — Taller de Soldadura / Ferretería</h4>
    <p><em>"Estoy fabricando una perforadora manual de percusión para pozo de agua. Necesito: (1) eje sólido de acero de 1.3 m (30–50 kg), (2) acero de muelle/ballesta de camión (8–12 mm) soldado en broca estrella de 100 mm, (3) tubo de acero de 100–125 mm x 1.35 m con válvula de charnela inferior (achicador/bailer), y (4) cuerda de nailon trenzado de 12 mm + polea de acero + guardacabo."</em></p>
    <div class="dont-buy"><strong>❌ NO COMPRAR SI:</strong> Es hierro fundido frágil o cuerda fina (&lt;12 mm) que se estira o deshilacha en la polea.</div>
  </div>
  <div class="shop-card">
    <h4>🔧 Français — Atelier Soudure / Quincaillerie</h4>
    <p><em>"Je construis une foreuse manuelle à percussion (battage) pour puits d'eau. Il me faut : (1) un arbre en acier plein de 1,3 m (30–50 kg), (2) lame de ressort de camion (8–12 mm) soudée en trépan étoile de 100 mm, (3) tube acier 100–125 mm x 1,35 m avec clapet à battant (curette/bailer), et (4) corde nylon tressée 12 mm + poulie acier + cosse-cœur."</em></p>
    <div class="dont-buy"><strong>❌ NE PAS ACHETER SI :</strong> Acier cassant (fonte), corde torsadée fine ou soudure légère sur l'axe du crochet.</div>
  </div>
  <div class="shop-card">
    <h4>💧 Plumbing &amp; Water-Testing Store</h4>
    <p><em>"For well completion I need: 100 mm (4 in) Schedule 40/80 drinking-water PVC casing &amp; slotted screen, washed coarse siliceous gravel (not limestone), bentonite clay + cement for sanitary seal, household unscented bleach for shock disinfection, and a Coliform / E. coli water test kit."</em></p>
    <div class="dont-buy"><strong>❌ DO NOT SKIP:</strong> Sanitary surface grout seal and Coliform / E. coli water testing before drinking.</div>
  </div>
</div>

<div class="ref-footer">
  <strong>Open References &amp; Historical Pioneers:</strong> Hand-powered percussion drilling has been documented by generations of rural water practitioners including the Rural Water Supply Network (RWSN), Practica Foundation, Practical Action, EnterpriseWorks Worldwide, and Wellspring Africa. This field manual is an original MIT-licensed technical edition by OpenSourceAlternativeEnergy combining field percussion mechanics with ANSI/AWWA A100 &amp; C654 sanitary well completion practices. Pair with our <strong>12 V Solar Rainwater UV-C Purifier</strong> at <code>${HUB_URL}/guides</code>.
</div>
`;

renderPdf(
  wrapDoc({
    title: 'Open Hand-Powered Percussion (Cable-Tool) Water Well Drill',
    subtitle: 'Original MIT-Licensed Illustrated Field Manual — Bit & Bailer Fabrication, Mechanical Jars, Rope Guide & Sanitary Well Completion',
    badge: 'Field Manual #01 · Clean Water',
    sdgs: 'SDG 3 · SDG 6 · SDG 8',
    canonicalPath: '/water-well-drill',
    bodyHtml: WELL_DRILL_BODY,
  }),
  'open-percussion-water-well-drill-manual.pdf'
);

// ============================================================================
// 2–7. Illustrated Field Manuals for All 6 Electronic/Solar Open Hardware Kits
// ============================================================================
const KIT_MANUALS = [
  {
    file: 'open-solar-rainwater-purifier-manual.pdf',
    badge: 'Field Manual #02 · Clean Drinking Water',
    title: 'Open 12 V Solar Rainwater UV-C LED Purifier',
    subtitle: 'Zero-Mercury Deep UV-C (265–275 nm) Disinfection with Automatic Fail-Closed Valve & 1-Click Firmware',
    sdgs: 'SDG 3 · SDG 6 · SDG 7 · SDG 13',
    canonicalPath: '/guides#rainwater',
    repo: 'https://github.com/yamesAI/open-solar-rainwater-purifier-kit',
    sim: 'https://open-solar-rainwater-purifier-kit.yamesai.workers.dev/',
    poster1: 'water-5-pieces-overview.jpg',
    poster2: 'water-step-by-step-guide.jpg',
    summary:
      'Turns roof rainwater into clear, disinfected drinking water strictly on safe 12 V solar DC (no mains AC, no toxic mercury lamps). Combines a roof first-flush diverter, twin 10-inch pre-filters (5 µm sediment + 1 µm solid carbon block), a sealed stainless 265–275 nm UV-C LED reactor, and a spring-closed NC solenoid valve guarded by an ESP32/Pico 2 brain. Local build cost: ~$140–$220 USD.',
    safety: [
      '<strong>NEVER look at an energized UV-C LED</strong> — direct 265–275 nm light causes painful eye burns ("welder\'s flash") in seconds. Always keep the module sealed inside its stainless housing before powering on.',
      '<strong>NEVER substitute UV-A (365–405 nm)</strong> purple/blacklight LEDs — UV-A does NOT sterilize drinking water.',
      '<strong>NEVER bypass the twin pre-filters (&lt;1 NTU clarity)</strong> — germs hide in the shadow of mud particles.',
      '<strong>Mandatory Water Test (NOT NSF-55 certified):</strong> Pass a 48-hour <strong>Coliform / E. coli</strong> presence-absence vial or municipal lab test before drinking the first glass and every 6 months.',
      '<strong>Safe Roof Only:</strong> Never drink runoff from asbestos cement, lead flashing, copper-treated shingles, or fresh tar roofs.',
    ],
    specs: [
      ['Power Bus', '12 V DC off-grid (20–30 W panel + 10 A LiFePO4 controller + sealed 12 V 10–12 Ah LiFePO4 with BMS)'],
      ['Main Protection', '10 A automotive blade fuse on RED (+) within 15 cm of battery; IP65 box mounted ABOVE all plumbing with drip loops'],
      ['Pre-Filtration', 'First-flush roof diverter + 10" 5 µm sediment + 10" 1 µm solid coconut CTO carbon block (flush 15 L before UV-C)'],
      ['UV-C Interlocks', 'Sealed 265–275 nm LED + 1.5 L/min flow limiter + YF-S201 sensor + INA219 LED-health monitor + NC solenoid + 1N4007 diode'],
      ['Brain & Install', '$5 ESP32 (1-click ESP Web Tools in Chrome) or Raspberry Pi Pico 2 (drag-and-drop .uf2) — zero coding required'],
    ],
    shopCards: [
      {
        title: '🔧 English — Plumbing & Solar/Electronics Shops',
        text: 'Plumbing: Two 10" food-grade filter housings, 5 µm sediment + 1 µm solid CTO carbon block, 1.5 L/min flow restrictor, NSF-61 tubing, PTFE tape, lead-free stainless faucet, PVC first-flush tee. Solar/Electronics: 20–30 W 12 V panel, 10 A LiFePO4 controller, sealed 12 V 10–12 Ah LiFePO4 battery with BMS, 10 A blade fuse, 12 V food-grade NC solenoid + 1N4007 diode, YF-S201 flow sensor, INA219, DS18B20, sealed 265–275 nm UV-C LED reactor, ESP32/Pico 2, Coliform/E. coli test vials.',
        dont: 'DO NOT BUY garden hose vinyl, leaded brass, loose GAC carbon, Normally-Open (NO) valves, or 365–405 nm UV-A LEDs.',
      },
      {
        title: '🔧 Español & Français — Tarjeta / Carte Rapide',
        text: 'ES: 2 portafiltros 10" alimenticios, sedimentos 5 µm + bloque carbón 1 µm (CTO), restrictor 1.5 L/min, manguera agua potable, panel 12 V 20–30 W, batería sellada 12 V LiFePO4 con BMS, fusible 10 A, electroválvula 12 V Normalmente Cerrada (NC), reactor UV-C 265–275 nm (NO UV-A), prueba Coliformes/E. coli. FR: 2 porte-filtres 10" alimentaires, 5 µm + bloc charbon 1 µm, limiteur 1,5 L/min, électrovanne 12 V Normalement Fermée (NF/NC), réacteur UV-C 265–275 nm (JAMAIS UV-A), test Coliformes/E. coli.',
        dont: 'NO COMPRAR / NE PAS ACHETER: UV-A (365–405 nm), manguera de jardín / tuyau d\'arrosage, válvula NO / vanne NO.',
      },
    ],
  },
  {
    file: 'open-solar-coldroom-manual.pdf',
    badge: 'Field Manual #03 · Post-Harvest Cold Chain',
    title: 'Open Solar Cold Room (Thermal Ice-Jug PCM Battery)',
    subtitle: 'Cut Farm Spoilage 30–50% Overnight Using Saltwater Ice Jugs Instead of Expensive Lithium Banks',
    sdgs: 'SDG 2 · SDG 7 · SDG 12 · SDG 13',
    canonicalPath: '/guides#coldroom',
    repo: 'https://github.com/yamesAI/open-solar-coldroom-kit',
    sim: 'https://open-solar-coldroom-kit.yamesai.workers.dev/',
    poster1: 'coldroom-5-pieces-overview.jpg',
    poster2: 'coldroom-step-by-step-guide.jpg',
    summary:
      'Stores daytime solar cooling inside simple jugs of 3–5% saltwater (Phase-Change Thermal Battery) frozen during peak sun, keeping milk, vegetables, and harvests at 2–8 °C all night without huge lithium batteries. Works with a retrofitted chest freezer or 2–5 ton cooperative insulated room. Controller cost: ~$55–$90 USD (local parts); full market room scales by size.',
    safety: [
      '<strong>Licensed HVAC Tech ONLY (R290 / R600a):</strong> Hydrocarbon refrigerants are flammable. Never cut or charge refrigerant pipes yourself; mount all relays, electronics, and batteries OUTSIDE the cold box with clear ventilation.',
      '<strong>Mains AC &amp; High-Current Isolation:</strong> Have a qualified electrician wire any 120 V / 230 V AC contactor/SSR (rated ≥2× compressor LRA) with 30 mA GFCI/RCD protection.',
      '<strong>Walk-In Entrapment Release:</strong> Any walk-in chamber MUST include a glow-in-the-dark mechanical inside push-to-open release handle plus an independent battery-backed emergency bell.',
      '<strong>PCM Jug Expansion &amp; Hardware Guards:</strong> Fill saltwater ice jugs only to <strong>90%</strong> so freezing never bursts jugs. Fit a 10 kΩ pull-down resistor on <code>COMP_EN</code> and keep the 300 s anti-short-cycle lock active. Not for vaccines/medical cold chain.',
    ],
    specs: [
      ['Thermal Storage (PCM)', 'Food-grade HDPE jugs filled 90% with 3–5% NaCl saltwater brine (freezes ~−2 to −3 °C) + 3D-printed/wood airflow spacers'],
      ['Sensors &amp; Safety', '3× waterproof DS18B20 probes (T_room, T_coil, T_pcm + 4.7 kΩ pull-up) + Normally-Closed (NC) magnetic door switch'],
      ['Compressor Switch', 'Opto-isolated SSR (25–40 A + heatsink) or DIN HVAC contactor rated ≥2× compressor LRA + 10 kΩ pull-down resistor'],
      ['Power &amp; Firmware', '12 V/24 V DC compressor or solar inverter AC unit; ESP32 (1-click Web Serial) or Pico 2 (.uf2); Pi Zero 2 W optional logger'],
    ],
    shopCards: [
      {
        title: '🔧 English — Hardware, HVAC &amp; Electronics Shops',
        text: 'Hardware/Insulation: 100 mm PIR/XPS foam panels, aluminum foil vapor-barrier tape, food-grade HDPE water jugs + table salt, inside safety push-release latch. Licensed HVAC Shop: 12 V/24 V DC or R290 cooling unit + UL/IEC 25–40 A SSR/contactor (≥2× LRA). Electronics: ESP32/Pico 2, 3× waterproof DS18B20 probes, NC magnetic door reed switch, 4.7 kΩ &amp; 10 kΩ resistors, IP55 evaporator fan.',
        dont: 'DO NOT BUY Normally-Open (NO) door switch, undersized 10 A hobby relays for compressors, or 32 V car blade fuses for 48 V solar banks.',
      },
      {
        title: '🔧 Español & Français — Tarjeta / Carte Rapide',
        text: 'ES: Paneles aislantes PIR/XPS 100 mm, cinta aluminio, garrafas HDPE (llenar al 90% con agua+sal 4%), cerrojo interior anti-encierro, SSR/contactor ≥2× LRA (técnico HVAC), 3 sondas DS18B20 impermeables, interruptor magnético puerta NC, ESP32/Pico 2. FR: Panneaux isolants 100 mm, bidons HDPE remplis à 90% (saumure 4%), poignée intérieure anti-enfermement, relais SSR/contacteur ≥2× LRA (frigoriste agréé), 3 sondes DS18B20, contact porte NF/NC.',
        dont: 'NO COMPRAR / NE PAS ACHETER: Relé pequeño 10 A para compresor; nunca manipular gas refrigerante R290 sin técnico.',
      },
    ],
  },
  {
    file: 'open-agroecology-6in1-manual.pdf',
    badge: 'Field Manual #04 · Regenerative Farming (6-in-1)',
    title: 'Open Agroecology Modules v1.1.0 (6-in-1 Solar Farm Platform)',
    subtitle: 'One Shared $5 Solar Brain Powers 6 Farming Tools: Crop Dryer, Tree Nursery, Compost/Biochar, Soil CO₂ FluxBox, Fence Guardian &amp; IPM Trap',
    sdgs: 'SDG 2 · SDG 6 · SDG 12 · SDG 13 · SDG 15',
    canonicalPath: '/guides#agroecology',
    repo: 'https://github.com/yamesAI/open-agroecology-modules',
    sim: 'https://open-agroecology-modules.yamesai.workers.dev/',
    poster1: 'agro-3-modules-overview.jpg',
    poster2: 'agro-modules-4-5-6-overview.jpg',
    summary:
      'One weather-sealed 12 V solar controller box switches between 6 essential regenerative farm modules via a simple mode selector (M1–M6): (M1) Solar Crop &amp; Seed Dehydrator (≤38 °C seed-safe + night-dew servo damper), (M2) Agroforestry Nursery VPD Mist, (M3) Aerated Compost &amp; Biochar Kiln Temp Guard, (M4) Open FluxBox Soil CO₂ &amp; Infiltration Monitor, (M5) Silvopasture Electric-Fence &amp; Trough Guardian, and (M6) Zero-Pesticide Pheromone IPM Trap.',
    safety: [
      '<strong>Strictly 12 V DC Solar Power:</strong> Fit a 10 A inline blade fuse on RED (+) within 15 cm of the sealed 12 V battery, plus a 1N5408 flyback diode across every 12 V fan, pump, valve, or blower.',
      '<strong>Biochar Flame-Cap Kiln (M3):</strong> Outdoors ONLY, ≥10 m from buildings/dry brush, 200 L water quench drum on hand, never leave unattended, cool ≥48 h to &lt;60 °C before bagging (CO &amp; re-ignition hazard).',
      '<strong>Electric Fence Sense (M5):</strong> Certified IEC 60335-2-76 energizer ONLY. Keep ≥10 mm creepage + 10 MΩ divider + 3.3 V TVS diode isolation; never wire fence HV directly to microcontroller pins.',
      '<strong>Bee-Safe IPM (M6) &amp; Seed/Food Hygiene (M1):</strong> Use species-specific pheromone lures (never broad UV lamps that kill pollinators); dry grain/coffee to &lt;12% moisture (&lt;8% seeds) to prevent aflatoxin mold.',
    ],
    specs: [
      ['Shared Core (M0)', 'ESP32 or Pico 2 + 12 V 20–50 W panel + 10 A controller + sealed 12 V LiFePO4 + 10 A fuse + IP65 box + 12 V→5 V buck + MOSFETs'],
      ['M1 Solar Dryer', '2× SHT31 temp/RH sensors + 12 V DC fan + night-dew servo damper (locks ≤38 °C in seed mode)'],
      ['M2 Tree Nursery', 'SHT31 VPD calculator + 12 V NC misting solenoid + 120-mesh inline filter (prevents nozzle clogs)'],
      ['M3 Compost / Biochar', 'Waterproof DS18B20 (68–75 °C fire/sterility guard) + K-type MAX6675 thermocouple (350–700 °C kiln)'],
      ['M4 / M5 / M6', 'SCD41 CO₂ FluxBox (verified:false) · 10 MΩ isolated fence &amp; float-switch trough monitor · IR break-beam bee-safe pheromone counter'],
    ],
    shopCards: [
      {
        title: '🔧 English — Farm Hardware &amp; Electronics Shops',
        text: 'Core: 20–50 W 12 V solar panel, 10 A LiFePO4 controller, sealed 12 V 12–20 Ah LiFePO4 battery with BMS, 10 A fuse, IP65 box, 6× cable glands, 12 V→5 V buck, 2× logic MOSFET boards, 1N5408 diodes, ESP32/Pico 2. Pick 1 module: SHT31 + 12 V fan + servo (M1); 12 V NC valve + 120-mesh filter (M2); DS18B20 + MAX6675 K-type probe (M3); SCD41 CO₂ sensor (M4); 10 MΩ HV resistors + float switch (M5); IR break-beam + pheromone lure (M6).',
        dont: 'DO NOT BUY unsealed raw lithium cells, NO valves for misting, or non-isolated voltage dividers for electric fences.',
      },
      {
        title: '🔧 Español & Français — Tarjeta / Carte Rapide',
        text: 'ES: Panel 12 V 20–50 W, controlador 10 A LiFePO4, batería sellada 12 V LiFePO4 con BMS, fusible 10 A, caja IP65, módulos MOSFET, diodos 1N5408, ESP32/Pico 2 + sensores del módulo elegido (SHT31, válvula NC + filtro 120-mesh, termopar tipo K MAX6675, SCD41 CO₂). FR: Panneau 12 V 20–50 W, batterie 12 V LiFePO4 scellée avec BMS, fusible 10 A, boîtier IP65, diodes 1N5408, électrovanne NF/NC + filtre 120-mesh.',
        dont: 'NO COMPRAR / NE PAS ACHETER: Lámparas UV de insectos (matan abejas) ni hornos de carbón en interiores.',
      },
    ],
  },
  {
    file: 'open-ebike-conversion-manual.pdf',
    badge: 'Field Manual #05 · Clean Mobility',
    title: 'Open 48 V E-Bike &amp; Optional Solar Conversion Kit',
    subtitle: 'Convert Any Standard Pedal Bicycle Using Local Bike-Shop Parts, 250 W Legal Cap &amp; Open VESC Control',
    sdgs: 'SDG 7 · SDG 11 · SDG 13',
    canonicalPath: '/guides#ebike',
    repo: 'https://github.com/yamesAI/open-ebike-kit',
    sim: 'https://open-ebike-kit.yamesai.workers.dev/',
    poster1: 'ebike-5-pieces-overview.jpg',
    poster2: 'ebike-step-by-step-guide.jpg',
    summary:
      'Turns an ordinary pedal bicycle into a quiet 250 W electric-assist bike (plus optional solar charging) using generic, repairable parts available worldwide. Core build uses a 48 V geared rear hub motor, sealed 13S (54.6 V full) battery with smart BMS, ≥60 V VESC controller capped at 4.58 A (250 W), normally-closed brake cutoffs, and an ESP32/Pico 2 logic board. Local build cost: ~$280–$450 USD.',
    safety: [
      '<strong>54.6 V DC Battery &amp; 60 V+ Ratings:</strong> A full 13S lithium battery reaches 54.6 V DC. EVERY fuse, switch, relay, controller, and buck converter on the battery side MUST be rated <strong>≥60 V DC</strong> (NEVER use 12 V/32 V car blade fuses!).',
      '<strong>Steel Torque Arms Required:</strong> Always fit proper steel torque arms on the hub-motor axle so motor torque never strips aluminum bicycle dropouts.',
      '<strong>Fail-Safe NC Brake Levers &amp; Power Cap:</strong> Use Normally-Closed (NC) brake cutoffs so a broken wire stops assist instantly. Set <strong>4.58 A max battery current (250 W @ 54.6 V)</strong> and 0 A regen in VESC Tool; check local e-bike laws.',
      '<strong>Qualified Review &amp; Wheel-Off-Ground Test:</strong> Uncertified open plans—have a qualified technician/bike mechanic review wiring, brakes, and wheel spokes, and run all bench tests with the rear wheel lifted off the ground.',
    ],
    specs: [
      ['Motor &amp; Mechanical', '48 V 250 W geared rear hub motor + heavy steel torque arms + NC e-brake levers + cadence PAS magnet disk'],
      ['Battery &amp; Protection', '13S Li-ion (54.6 V full) or 15S/16S LiFePO4 pack with smart BMS + 15 A ≥60 V DC fuse + 14 AWG silicone wire + XT60'],
      ['Controller &amp; Brain', 'Unmodified ≥60 V VESC controller (4.58 A cap, MOSFET 70–85 °C cutoff) + ESP32/Pico 2 + ≥60 V-to-5 V buck converter'],
      ['Optional Add-Ons', 'Boost MPPT solar charger (54.6 V CV) with default-off relay; Raspberry Pi Zero 2 W CSV/SDG ride dashboard'],
    ],
    shopCards: [
      {
        title: '🔧 English — Bike Shop &amp; Solar/Electronics Shops',
        text: 'Bike Shop: 48 V 250 W geared rear hub wheel, steel torque arms, Normally-Closed (NC) e-brake levers, cadence PAS sensor. Solar/EV Shop: Sealed 48 V (13S 54.6 V) battery with smart BMS + matching charger, 15 A DC fuse rated ≥60 V DC, 14 AWG silicone wire, XT60 connectors. Electronics: ≥60 V VESC controller, ≥60 V→5 V buck converter, ESP32/Pico 2, PETG/ASA 3D-printed mounts.',
        dont: 'DO NOT BUY 12 V/32 V car blade fuses, 12 V USB converters, controllers rated &lt;60 V, or PLA outdoor plastic mounts.',
      },
      {
        title: '🔧 Español & Français — Tarjeta / Carte Rapide',
        text: 'ES: Motor cubo trasero 48 V 250 W, brazos de par de acero, manetas freno NC, sensor PAS, batería sellada 48 V (13S 54.6 V) con BMS, fusible 15 A ≥60 V CC (NO fusible de auto 32 V), controlador VESC ≥60 V, convertidor ≥60 V a 5 V, ESP32/Pico 2. FR: Moteur moyeu arrière 48 V 250 W, bras de couple acier, leviers frein NF/NC, batterie scellée 48 V avec BMS, fusible 15 A ≥60 V CC (JAMAIS 32 V auto), VESC ≥60 V.',
        dont: 'NO COMPRAR / NE PAS ACHETER: Fusible auto 12 V/32 V, controlador &lt;60 V, piezas impresas en PLA.',
      },
    ],
  },
  {
    file: 'open-electric-farm-cart-manual.pdf',
    badge: 'Field Manual #06 · Zero-Emission Farm Hauling',
    title: 'Open 48 V Electric Farm &amp; Permaculture Cart Kit',
    subtitle: 'Haul 100–200 kg of Harvest, Compost or Water Cans Uphill at Safe Walking Speed (≤6.0 km/h) on a Swappable Battery',
    sdgs: 'SDG 2 · SDG 7 · SDG 8 · SDG 13',
    canonicalPath: '/guides#farmcart',
    repo: 'https://github.com/yamesAI/open-electric-farm-cart-kit',
    sim: 'https://open-electric-farm-cart-kit.yamesai.workers.dev/',
    poster1: 'farmcart-5-pieces-overview.jpg',
    poster2: 'farmcart-step-by-step-guide.jpg',
    summary:
      'Motorizes a sturdy farm wheelbarrow or 2-wheel hand cart to haul 100–200 kg loads uphill without gasoline or back strain. Uses the exact same swappable 48 V battery pack as the Open E-Bike Kit, paired with a high-torque 16"–20" hub wheel, 6–8 mm steel torque arms, a Normally-Closed (NC) dead-man handle switch, ≤6.0 km/h walk-speed governor, and automatic 35° tip-over motor cutoff.',
    safety: [
      '<strong>Walk-Speed &amp; Dead-Man Safety:</strong> Firmware caps forward speed at <strong>≤6.0 km/h</strong> and reverse at <strong>≤2.5 km/h</strong>. Release the NC dead-man handle trigger and motor power cuts immediately.',
      '<strong>6–8 mm Steel Torque Arms:</strong> Heavy farm loads exert massive axle twist—weld or bolt 6–8 mm steel torque arms to the frame (NEVER use 3D-printed plastic torque arms!).',
      '<strong>60 V+ Fuse &amp; 35° Tilt Cutoff:</strong> Install a <strong>25 A ≥60 V DC fuse</strong> within 15 cm of the sealed 48 V battery (never a 32 V car blade fuse) and test the 35° MPU6050 tilt-cutoff buzzer before hauling.',
      '<strong>Mechanical Brake Mandatory:</strong> Electric regen alone cannot hold a 150 kg cart parked on a hill—fit a mechanical parking brake or wheel chock.',
    ],
    specs: [
      ['Drive Wheel &amp; Frame', 'High-torque 16"–20" 48 V 500–750 W hub motor (NOT tall 26"–29" bike rim) + 6–8 mm steel torque arms + heavy cart frame'],
      ['Power &amp; Fuse', 'Swappable sealed 48 V (13S 54.6 V) battery with smart BMS + 25 A ≥60 V DC fuse + ≥60 V (75 V+) VESC &amp; buck converter'],
      ['Safety Controls', 'NC dead-man lever + thumb throttle + MPU6050 35° tilt sensor + audible alarm buzzer + mechanical parking brake'],
      ['Brain &amp; Flashing', 'Shared $5 ESP32 (1-click ESP Web Tools) or Raspberry Pi Pico 2 (.uf2 drag-and-drop); optional solar boost MPPT'],
    ],
    shopCards: [
      {
        title: '🔧 English — Welding/Hardware &amp; EV/Electronics Shops',
        text: 'Hardware/Welding: Steel wheelbarrow/cart frame (≥150 kg rated), 6–8 mm flat steel bar for torque arms, mechanical parking brake, IP65 box. EV/Solar: 16"–20" 48 V 500–750 W high-torque hub wheel, sealed 48 V battery with BMS, 25 A ≥60 V DC fuse, 75 V+ VESC controller, ≥60 V→5 V buck. Electronics: NC dead-man handle lever, thumb throttle, MPU6050 tilt sensor, piezo buzzer, ESP32/Pico 2.',
        dont: 'DO NOT BUY 26"–29" thin bicycle wheels, 12 V/32 V car fuses, Normally-Open (NO) dead-man triggers, or PLA mounts.',
      },
      {
        title: '🔧 Español & Français — Tarjeta / Carte Rapide',
        text: 'ES: Rueda motor cubo 16"–20" 48 V 500–750 W, pletina acero 6–8 mm (brazos de par), batería sellada 48 V con BMS, fusible 25 A ≥60 V CC (NO 32 V auto), gatillo hombre-muerto NC, controlador VESC ≥60 V, sensor MPU6050, ESP32/Pico 2. FR: Roue moteur 16"–20" 48 V 500–750 W, bras de couple acier 6–8 mm, batterie 48 V scellée avec BMS, fusible 25 A ≥60 V CC, gâchette homme-mort NF/NC, VESC ≥60 V.',
        dont: 'NO COMPRAR / NE PAS ACHETER: Fusible auto 32 V, rueda fina 26"–29", gatillo/gâchette NO.',
      },
    ],
  },
  {
    file: 'open-permaculture-biohub-manual.pdf',
    badge: 'Field Manual #07 · Smart Drip &amp; Biodiversity',
    title: 'Open Solar Permaculture &amp; Biodiversity Hub (12 V)',
    subtitle: 'Cut Garden Water Use in Half with Rust-Proof Soil Sensors, Fail-Closed Drip Control &amp; Privacy-Safe Pollinator Monitoring',
    sdgs: 'SDG 2 · SDG 6 · SDG 13 · SDG 15',
    canonicalPath: '/guides#biohub',
    repo: 'https://github.com/yamesAI/open-permaculture-biohub-kit',
    sim: 'https://open-permaculture-biohub-kit.yamesai.workers.dev/',
    poster1: 'biohub-5-pieces-overview.jpg',
    poster2: 'biohub-step-by-step-guide.jpg',
    summary:
      'Automates gravity-fed drip irrigation strictly on safe 12 V solar DC using rust-proof capacitive soil moisture probes, an air temp/humidity sensor, a normally-closed 12 V drip valve with anti-flood pulse caps, and an optional privacy-preserving bio-acoustic microphone (analyzes 2–8 kHz bird/pollinator energy on-device without recording human speech) plus optional LoRa telemetry.',
    safety: [
      '<strong>Battery FIRST, Solar Panel SECOND:</strong> Always connect the sealed 12.8 V LiFePO4 battery (with built-in BMS and 0 °C cold-charge cutoff) + <strong>5 A DC fuse</strong> on RED (+) before connecting the solar panel.',
      '<strong>Anti-Flood Fail-Safe Interlocks:</strong> Use a 12 V Normally-Closed (NC) valve with a 1N4007 flyback diode. Firmware enforces <code>MAX_PULSE_MIN = 15 min</code>, <code>MIN_COOLDOWN_MIN = 90 min</code>, daily liter caps, and faulty-probe (&lt;5% / &gt;98%) lockout.',
      '<strong>Privacy &amp; Radio Compliance:</strong> The optional INMP441 microphone computes band energy only—zero audio saved or transmitted. Never power on a LoRa module without its regional antenna (EU868 / US915 / AU915) screwed in first.',
    ],
    specs: [
      ['Solar Power', '10–20 W 12 V panel + 10 A LiFePO4 controller + sealed 12.8 V 6–12 Ah LiFePO4 battery (with BMS) + 5 A blade fuse'],
      ['Irrigation Hardware', '12 V DC gravity-capable Normally-Closed (NC) solenoid + 1N4007 diode + logic MOSFET + inline drip filter'],
      ['Sensors &amp; Enclosure', '2× waterproofed capacitive soil probes (v1.2/v2.0) + SHT31/BME280 in radiation shield + IP65 dry box with bottom drip loops'],
      ['Optional Biodiversity', 'INMP441 I2S bio-acoustic mic (2–8 kHz summary only) + SX1262/RFM95 LoRa radio; ESP32 or Pico 2 brain'],
    ],
    shopCards: [
      {
        title: '🔧 English — Garden, Solar &amp; Electronics Shops',
        text: 'Garden/Plumbing: Gravity drip tubing, inline mesh filter, 12 V DC gravity-capable Normally-Closed (NC) solenoid valve, plant saucers for DIY radiation shield. Solar: 10–20 W 12 V panel, 10 A LiFePO4 controller, sealed 12 V 6–12 Ah LiFePO4 battery with BMS, 5 A inline fuse. Electronics: Capacitive soil probes (coated, NOT bare resistive forks), SHT31/BME280, logic MOSFET + 1N4007 diode, 12 V→5 V buck, OLED, ESP32/Pico 2.',
        dont: 'DO NOT BUY bare metal resistive soil forks (corrode in 2 weeks), Normally-Open (NO) valves, or unsealed lithium cells.',
      },
      {
        title: '🔧 Español & Français — Tarjeta / Carte Rapide',
        text: 'ES: Panel 12 V 10–20 W, batería sellada 12 V LiFePO4 con BMS, fusible 5 A, electroválvula riego 12 V Normalmente Cerrada (NC) baja presión + diodo 1N4007, sondas suelo capacitivas (NO resistivas), sensor SHT31, caja IP65, ESP32/Pico 2. FR: Panneau 12 V 10–20 W, batterie 12 V LiFePO4 scellée avec BMS, fusible 5 A, électrovanne 12 V NF/NC gravitaire + diode 1N4007, sondes sol capacitives, SHT31, ESP32/Pico 2.',
        dont: 'NO COMPRAR / NE PAS ACHETER: Sondas resistivas desnudas / fourches résistives, válvulas/vannes NO.',
      },
    ],
  },
];

for (const kit of KIT_MANUALS) {
  const p1 = imgDataUri(kit.poster1);
  const p2 = imgDataUri(kit.poster2);
  const body = `
    <div class="lead-box">
      <strong>Plain-English Summary:</strong> ${kit.summary}
    </div>
    <div class="warn-box">
      <strong>Critical Safety Rules (Read Before Buying or Wiring):</strong>
      <ul>${kit.safety.map((s) => `<li>${s}</li>`).join('')}</ul>
    </div>
    ${p1 ? `<div class="figure"><img src="${p1}" alt="${kit.title} overview diagram" /><div class="figcaption">Figure 1 — Plain-English 5-piece visual architecture poster (MIT open-source).</div></div>` : ''}
    <div class="page-break"></div>
    <h2>1. Core Specifications &amp; Architecture</h2>
    <table>
      <thead><tr><th style="width:24%">Subsystem</th><th>Open-Source Standard Specification</th></tr></thead>
      <tbody>${kit.specs.map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${v}</td></tr>`).join('')}</tbody>
    </table>
    ${p2 ? `<div class="figure"><img src="${p2}" alt="${kit.title} step-by-step build poster" /><div class="figcaption">Figure 2 — Step-by-step beginner assembly &amp; safety checklist poster.</div></div>` : ''}
    <h2>2. 10-Minute First Win (No Coding Required)</h2>
    <ol>
      <li><strong>Plug in the $5 brain board</strong> (ESP32 or Raspberry Pi Pico 2) using a USB <em>data</em> cable before wiring any battery or sensors.</li>
      <li><strong>Install firmware in 1 click:</strong> Open Chrome/Edge to <code>${HUB_URL}/#flasher</code> for ESP32 Web Serial, or drag-and-drop the <code>.uf2</code> file onto Pico 2 in BOOTSEL mode.</li>
      <li><strong>Run the 30-Second Phone Photo Safety Check</strong> before connecting battery power: photograph your open box and verify fuse placement, RED (+)/BLACK (−) polarity, and zero stray copper strands.</li>
    </ol>
    <h2>3. Printable "Show This to the Shopkeeper" Cards (EN / ES / FR)</h2>
    <div class="shop-grid">
      ${kit.shopCards
        .map(
          (c) => `<div class="shop-card"><h4>${c.title}</h4><p>${c.text}</p><div class="dont-buy"><strong>❌ ${c.dont}</strong></div></div>`
        )
        .join('')}
    </div>
    <div class="ref-footer">
      <strong>Full Open-Source Blueprints, Live Simulator, CAD &amp; EN/ES/FR Docs:</strong><br/>
      Live Browser Simulator: <code>${kit.sim}</code> · GitHub Repo &amp; Releases: <code>${kit.repo}</code> · Free PDF Library: <code>${HUB_URL}/guides</code><br/>
      <em>Uncertified MIT open-source educational plans. Read full SAFETY.md (EN/ES/FR) in the repository before building.</em>
    </div>
  `;
  renderPdf(
    wrapDoc({
      title: kit.title,
      subtitle: kit.subtitle,
      badge: kit.badge,
      sdgs: kit.sdgs,
      canonicalPath: kit.canonicalPath,
      bodyHtml: body,
    }),
    kit.file
  );
}

// ============================================================================
// 8. Master Bundle PDF: Complete 7-System Off-Grid & Clean Water Starter Pack
// ============================================================================
const MASTER_BODY = `
<div class="lead-box">
  <strong>Welcome to the Free Open-Source Off-Grid Field Library!</strong> Every system below is <strong>100% free under the MIT license</strong>, built from generic parts you can buy in local hardware, plumbing, welding, bike, and solar shops in any country—with zero cloud lock-in, zero monthly subscriptions, and zero coding required.
</div>

<h2>1. Master Comparison Matrix — Pick Your First Off-Grid Project</h2>
<table>
  <thead>
    <tr>
      <th>#</th>
      <th>Open-Source System</th>
      <th>Real-World Problem Solved</th>
      <th>Power / Fuel</th>
      <th>Skill Tier</th>
      <th>Local Build Est.</th>
      <th>Full PDF &amp; Online Link</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>01</strong></td>
      <td><strong>Percussion Water Well Drill</strong></td>
      <td>Drill 10–40 m water wells by hand</td>
      <td>Zero fuel (gravity)</td>
      <td>🟡 Welding shop</td>
      <td>$80–$250</td>
      <td><code>/water-well-drill</code></td>
    </tr>
    <tr>
      <td><strong>02</strong></td>
      <td><strong>Solar Rainwater UV-C Purifier</strong></td>
      <td>Safe drinking water from roof rain</td>
      <td>12 V Solar DC</td>
      <td>🟢 + Coliform test</td>
      <td>$140–$220</td>
      <td><code>/pdfs/open-solar-rainwater-purifier-manual.pdf</code></td>
    </tr>
    <tr>
      <td><strong>03</strong></td>
      <td><strong>Solar Cold Room (Ice-Jug PCM)</strong></td>
      <td>Keep harvests/milk cold overnight</td>
      <td>12/24 V or AC + Solar</td>
      <td>🟡 + 🔴 HVAC Pro</td>
      <td>$55 ctrl + box</td>
      <td><code>/pdfs/open-solar-coldroom-manual.pdf</code></td>
    </tr>
    <tr>
      <td><strong>04</strong></td>
      <td><strong>Agroecology 6-in-1 Farm Kit</strong></td>
      <td>Crop dryer, nursery, biochar, CO₂, fence, IPM</td>
      <td>12 V Solar DC</td>
      <td>🟢 Total beginner</td>
      <td>$65–$160/mod</td>
      <td><code>/pdfs/open-agroecology-6in1-manual.pdf</code></td>
    </tr>
    <tr>
      <td><strong>05</strong></td>
      <td><strong>48 V E-Bike Conversion Kit</strong></td>
      <td>250 W pedal-assist bike + solar</td>
      <td>48 V Li-ion/LFP</td>
      <td>🟡 Bike shop help</td>
      <td>$280–$450</td>
      <td><code>/pdfs/open-ebike-conversion-manual.pdf</code></td>
    </tr>
    <tr>
      <td><strong>06</strong></td>
      <td><strong>48 V Electric Farm Cart</strong></td>
      <td>Haul 100–200 kg uphill at walk speed</td>
      <td>48 V Swappable</td>
      <td>🟡 Welding + EV</td>
      <td>$320–$520</td>
      <td><code>/pdfs/open-electric-farm-cart-manual.pdf</code></td>
    </tr>
    <tr>
      <td><strong>07</strong></td>
      <td><strong>Permaculture BioHub (12 V)</strong></td>
      <td>Smart drip watering + pollinator monitor</td>
      <td>12 V Solar DC</td>
      <td>🟢 Total beginner</td>
      <td>$85–$140</td>
      <td><code>/pdfs/open-permaculture-biohub-manual.pdf</code></td>
    </tr>
  </tbody>
</table>

<h2>2. The Shared $5 Brain Philosophy (Why These Kits Are Easy)</h2>
<p>Six of the seven kits run on the exact same <strong>$5 ESP32 or Raspberry Pi Pico 2</strong> board. Learn how to plug it in once—via our 1-click Chrome browser flasher at <code>${HUB_URL}/#flasher</code> or drag-and-drop <code>.uf2</code>—and you can flash, repair, or swap brains across a rainwater purifier, cold room, crop dryer, garden hub, e-bike, or farm cart in under 2 minutes.</p>

<h2>3. Universal Golden Safety Rules (Never Skip)</h2>
<div class="warn-box">
  <ul>
    <li><strong>Match Fuse Voltage to Battery Voltage:</strong> 12 V systems use 5 A–10 A automotive blade fuses; 48 V systems (54.6 V full) MUST use fuses, switches, and converters rated <strong>≥60 V DC</strong>. Always mount the fuse on the <strong>RED (+)</strong> wire within 15 cm of the battery.</li>
    <li><strong>Battery First, Solar Second:</strong> Connect the sealed battery (with built-in BMS) to the solar charge controller before connecting solar panels.</li>
    <li><strong>Keep Licensed Pros for Pro Hazards:</strong> Never open R290/refrigerant pipes or improvise 120 V / 230 V mains AC—hire a local HVAC/electrical pro for those connections.</li>
    <li><strong>Verify Drinking Water Biologically:</strong> For both hand-drilled wells and UV-C rainwater purifiers, pass a <strong>Coliform / E. coli</strong> test before drinking and every 6 months afterward.</li>
  </ul>
</div>

<h2>4. How to Run a Weekend Community or School Workshop</h2>
<p>Every repository includes a ready-to-run <strong>2-Day Cooperative Workshop Blueprint</strong> (<code>docs/COOP-WORKSHOP.md</code>), trilingual <strong>EN / ES / FR</strong> build &amp; safety guides, printable shopkeeper sourcing cards, and 14 illustrated assembly posters. Prefer pre-flashed, zero-lithium hardware boxes for your school or village co-op? Browse our 12 ready-to-wire SKUs ($29–$495) at <code>${HUB_URL}/shop</code> or plan a sponsored village build at <code>${HUB_URL}/deploy</code> (100% of net proceeds fund rural community builds).</p>

<div class="ref-footer">
  <strong>Bookmark &amp; Share Freely (MIT License):</strong><br/>
  Hub &amp; Simulators: <code>${HUB_URL}/</code> · Free PDF Library: <code>${HUB_URL}/guides</code> · Percussion Well Drill Manual: <code>${HUB_URL}/water-well-drill</code> · Ready-to-Wire Kits: <code>${HUB_URL}/shop</code> · Field Campaigns: <code>${HUB_URL}/deploy</code>
</div>
`;

renderPdf(
  wrapDoc({
    title: 'Complete Off-Grid & Clean Water Starter Pack (7 Systems)',
    subtitle: 'Free Printable Field Directory — Comparison Matrix, Budgets, Universal Safety Rules & Direct Links to All 7 Open-Source Manuals',
    badge: 'Master Bundle · Free Sign-Up Edition',
    sdgs: 'SDG 2 · 3 · 6 · 7 · 8 · 11 · 12 · 13 · 15',
    canonicalPath: '/guides',
    bodyHtml: MASTER_BODY,
  }),
  'osae-complete-offgrid-starter-pack.pdf'
);

console.log('All 8 PDF field manuals generated successfully in public/pdfs/!');
