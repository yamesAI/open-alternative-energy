// SPDX-License-Identifier: MIT
// Original vector SVG technical diagrams for the Open Percussion (Cable-Tool) Water Well Drill Manual.
// Shared by scripts/generate-pdfs.mjs (printable PDFs) and water-well-drill.html (crawlable web guide).

export const SVG_RIG_SYSTEM = `<svg viewBox="0 0 800 415" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hand-powered percussion cable-tool water well rig cutaway showing tripod, pulley, rope, jars, star bit, and water table" style="width:100%;height:auto;display:block;background:#ffffff;border:1px solid #d1dfd7;border-radius:8px;">
  <title>Hand-Powered Percussion (Cable-Tool) Water Well Rig Cutaway</title>
  <defs>
    <marker id="arr-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1b3a2d"/>
    </marker>
    <marker id="arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0369a1"/>
    </marker>
  </defs>
  <!-- Sky & Ground -->
  <rect x="0" y="0" width="800" height="240" fill="#f7fbf9"/>
  <rect x="0" y="240" width="800" height="175" fill="#efe6d5"/>
  <rect x="0" y="345" width="800" height="70" fill="#d8edf7"/>
  <line x1="0" y1="240" x2="800" y2="240" stroke="#5c4a32" stroke-width="2.5"/>
  <line x1="0" y1="345" x2="800" y2="345" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="7 5"/>

  <!-- Borehole -->
  <rect x="218" y="240" width="34" height="155" fill="#cbb99d" stroke="#5c4a32" stroke-width="1.8"/>
  <rect x="220" y="345" width="30" height="48" fill="#7dd3fc" opacity="0.7"/>
  <rect x="220" y="377" width="30" height="18" fill="#8b6f47" opacity="0.85"/>

  <!-- Tripod Poles (3 legs, feet buried 30 cm) -->
  <line x1="235" y1="54" x2="95" y2="256" stroke="#6b4423" stroke-width="8" stroke-linecap="round"/>
  <line x1="235" y1="54" x2="365" y2="256" stroke="#7c522d" stroke-width="8" stroke-linecap="round"/>
  <line x1="235" y1="54" x2="200" y2="252" stroke="#543318" stroke-width="6" stroke-linecap="round" opacity="0.65"/>
  <!-- Apex lashing -->
  <rect x="221" y="46" width="28" height="16" rx="4" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>
  <!-- Tool shelf pole -->
  <line x1="138" y1="190" x2="322" y2="190" stroke="#8c5e34" stroke-width="4.5" stroke-linecap="round"/>

  <!-- Pulley Block -->
  <line x1="235" y1="62" x2="235" y2="78" stroke="#334155" stroke-width="3"/>
  <circle cx="235" cy="90" r="14" fill="#cbd5e1" stroke="#1e293b" stroke-width="2.5"/>
  <circle cx="235" cy="90" r="4" fill="#1e293b"/>

  <!-- Braided Nylon Rope -->
  <path d="M 235 104 L 235 295" stroke="#0f172a" stroke-width="2.6"/>
  <path d="M 248 85 L 490 174 L 660 174" fill="none" stroke="#0f172a" stroke-width="2.8"/>

  <!-- Crew pulling line -->
  <g stroke="#1b3a2d" stroke-width="2.5" fill="none" stroke-linecap="round">
    <circle cx="515" cy="154" r="8" fill="#dcfce7"/>
    <line x1="515" y1="162" x2="510" y2="202"/>
    <line x1="513" y1="174" x2="530" y2="174"/>
    <line x1="510" y1="202" x2="497" y2="238"/>
    <line x1="510" y1="202" x2="525" y2="238"/>

    <circle cx="585" cy="154" r="8" fill="#dcfce7"/>
    <line x1="585" y1="162" x2="580" y2="202"/>
    <line x1="583" y1="174" x2="600" y2="174"/>
    <line x1="580" y1="202" x2="567" y2="238"/>
    <line x1="580" y1="202" x2="595" y2="238"/>

    <circle cx="655" cy="154" r="8" fill="#dcfce7"/>
    <line x1="655" y1="162" x2="650" y2="202"/>
    <line x1="653" y1="174" x2="668" y2="174"/>
    <line x1="650" y1="202" x2="637" y2="238"/>
    <line x1="650" y1="202" x2="665" y2="238"/>
  </g>

  <!-- Jar Hook + Star Bit inside borehole -->
  <rect x="230" y="293" width="10" height="22" rx="4" fill="none" stroke="#1e293b" stroke-width="2.2"/>
  <rect x="228" y="315" width="14" height="46" fill="#475569" stroke="#0f172a" stroke-width="1.5"/>
  <polygon points="222,361 248,361 248,377 235,371 222,377" fill="#1e293b"/>

  <!-- Motion arrows -->
  <line x1="206" y1="310" x2="206" y2="367" stroke="#0369a1" stroke-width="2" marker-start="url(#arr-blue)" marker-end="url(#arr-blue)"/>
  <line x1="515" y1="132" x2="655" y2="132" stroke="#1b3a2d" stroke-width="2" marker-start="url(#arr-dark)" marker-end="url(#arr-dark)"/>

  <!-- Labels & Callouts -->
  <g font-family="system-ui,sans-serif" font-size="11.5" fill="#0f1d17">
    <text x="16" y="26" font-weight="700" fill="#15803d">OPEN PERCUSSION RIG — FIELD GEOMETRY</text>
    <text x="270" y="54" font-weight="700">1. Wedged Apex Lashing</text>
    <text x="270" y="69" fill="#475569">3.6–5.5 m poles (10–15 cm dia.)</text>
    <text x="270" y="95" font-weight="700">2. Steel Pulley (≥12 mm groove)</text>

    <text x="485" y="122" font-weight="700">3. Pull &amp; Drop Rhythm (30–50/min)</text>
    <text x="485" y="262" font-weight="700">Crew Operation:</text>
    <text x="485" y="278" fill="#475569">3–6 crew lift 30–55 kg bit 0.5–1.0 m,</text>
    <text x="485" y="294" fill="#475569">then release cleanly for gravity drop.</text>

    <text x="16" y="186" font-weight="700">Tool Rest Pole</text>
    <text x="16" y="201" fill="#475569">(~1 m high)</text>
    <text x="16" y="272" font-weight="700">Feet buried 30 cm</text>
    <text x="16" y="287" fill="#475569">Equal triangle base</text>

    <text x="266" y="308" font-weight="700">4. Mechanical Jars</text>
    <text x="266" y="322" fill="#475569">300 mm upward-freeing stroke</text>
    <text x="266" y="340" font-weight="700" fill="#0369a1">Water Table (Standing Level)</text>
    <text x="266" y="368" font-weight="700">5. Hardened Star Bit (100 mm / 4 in)</text>
    <text x="266" y="383" fill="#475569">Chops rock + mixes cuttings into mud</text>
    <text x="266" y="398" fill="#475569">Swap to Bailer every 30–60 cm drilled</text>

    <text x="16" y="336" fill="#0369a1" font-weight="700">Lift / Drop</text>
    <text x="16" y="352" fill="#0369a1">0.5–1.0 m</text>
  </g>
</svg>`;

export const SVG_STAR_BIT = `<svg viewBox="0 0 820 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Welded star bit and forged chisel rock bit geometry with printable leaf-spring tooth notch layout" style="width:100%;height:auto;display:block;background:#ffffff;border:1px solid #d1dfd7;border-radius:8px;">
  <title>Star Bit Assembly, Forged Chisel Bit &amp; Leaf-Spring Tooth Layout</title>
  <!-- Left: Full Star Bit Elevation -->
  <g font-family="system-ui,sans-serif" font-size="11" fill="#0f1d17">
    <text x="16" y="24" font-weight="700" fill="#15803d">A. WELDED STAR BIT (1.35 m, 30–55 kg)</text>
    <path d="M 65 88 C 65 44, 105 44, 105 88" fill="none" stroke="#1e293b" stroke-width="5"/>
    <rect x="70" y="88" width="30" height="156" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/>
    <line x1="65" y1="88" x2="65" y2="122" stroke="#b45309" stroke-width="4"/>
    <line x1="105" y1="88" x2="105" y2="122" stroke="#b45309" stroke-width="4"/>
    <polygon points="56,244 114,244 114,284 85,268 56,284" fill="#334155" stroke="#0f172a" stroke-width="2"/>
    <line x1="85" y1="244" x2="85" y2="268" stroke="#f8fafc" stroke-width="2"/>
    <line x1="36" y1="54" x2="36" y2="284" stroke="#0369a1" stroke-width="1.5"/>
    <line x1="30" y1="54" x2="42" y2="54" stroke="#0369a1" stroke-width="1.5"/>
    <line x1="30" y1="284" x2="42" y2="284" stroke="#0369a1" stroke-width="1.5"/>
    <text x="14" y="176" fill="#0369a1" font-weight="700" transform="rotate(-90 14 176)">1.35 m</text>
    <line x1="56" y1="298" x2="114" y2="298" stroke="#b45309" stroke-width="1.5"/>
    <text x="52" y="315" fill="#b45309" font-weight="700">100 mm (4 in)</text>

    <text x="122" y="76" font-weight="700">12–16 mm steel loop</text>
    <text x="122" y="91" fill="#475569">Weld ≥75 mm overlap</text>
    <text x="122" y="152" font-weight="700">Solid scrap shaft</text>
    <text x="122" y="166" fill="#475569">Truck axle / 75 mm bar</text>
    <text x="122" y="180" fill="#475569">(Thinner than teeth</text>
    <text x="122" y="194" fill="#475569">for fast mud bypass)</text>
    <text x="122" y="256" font-weight="700">Inward V-taper</text>
    <text x="122" y="270" fill="#475569">Centers pebbles for</text>
    <text x="122" y="284" fill="#475569">straight holes</text>
  </g>

  <!-- Middle: Leaf-Spring Tooth Cut-Out Pattern -->
  <g transform="translate(292,0)" font-family="system-ui,sans-serif" font-size="11" fill="#0f1d17">
    <text x="0" y="24" font-weight="700" fill="#15803d">B. LEAF-SPRING TOOTH PATTERN</text>
    <polygon points="8,48 108,48 108,126 58,104 8,126" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
    <text x="16" y="72" font-weight="700">Piece 1 (Full)</text>
    <text x="16" y="86" fill="#475569">100 mm wide</text>
    <text x="16" y="99" fill="#475569">22 mm V-notch</text>

    <polygon points="124,48 170,48 170,104 124,126" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
    <polygon points="184,48 230,48 230,126 184,104" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
    <text x="126" y="72" font-weight="700">Wing 2</text>
    <text x="186" y="72" font-weight="700">Wing 3</text>
    <text x="8" y="146" fill="#475569">Cut from 8–12 mm truck leaf spring</text>

    <g transform="translate(96,232)">
      <circle cx="0" cy="0" r="50" fill="#f8fafc" stroke="#94a3b8" stroke-dasharray="4 3"/>
      <rect x="-46" y="-6" width="92" height="12" fill="#334155"/>
      <rect x="-6" y="-46" width="12" height="92" fill="#334155"/>
      <circle cx="0" cy="0" r="20" fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="3 2"/>
      <text x="-76" y="74" font-weight="700">End View: 4-Wing Cross (+)</text>
      <text x="60" y="-12" fill="#475569">Bevel edges 45°</text>
      <text x="60" y="3" fill="#475569">(not knife-sharp,</text>
      <text x="60" y="18" fill="#475569">avoids sticking!)</text>
    </g>
  </g>

  <!-- Right: Forged Chisel Rock Bit -->
  <g transform="translate(592,0)" font-family="system-ui,sans-serif" font-size="11" fill="#0f1d17">
    <text x="0" y="24" font-weight="700" fill="#15803d">C. FORGED ROCK BIT</text>
    <path d="M 65 55 C 65 40, 89 40, 89 55 L 95 235 L 106 270 L 48 270 L 59 235 Z" fill="#64748b" stroke="#0f172a" stroke-width="2"/>
    <path d="M 71 75 L 71 240" stroke="#e2e8f0" stroke-width="5" stroke-linecap="round"/>
    <rect x="48" y="264" width="58" height="10" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>
    <text x="4" y="295" font-weight="700">Hardfaced chisel tip</text>
    <text x="4" y="310" fill="#475569">Best for hard stone layers</text>
    <text x="118" y="130" font-weight="700">Side mud</text>
    <text x="118" y="144" font-weight="700">flutes</text>
    <text x="118" y="162" fill="#475569">Lets slurry</text>
    <text x="118" y="176" fill="#475569">rush past</text>
    <text x="118" y="190" fill="#475569">each drop</text>
  </g>
</svg>`;

export const SVG_BAILER_FLAP = `<svg viewBox="0 0 820 305" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sludge bailer cylinder and hinged flap valve cutaway showing open drop stroke and sealed lift stroke" style="width:100%;height:auto;display:block;background:#ffffff;border:1px solid #d1dfd7;border-radius:8px;">
  <title>Sludge Bailer Cylinder &amp; Hinged Flap Valve Mechanics</title>
  <g font-family="system-ui,sans-serif" font-size="11" fill="#0f1d17">
    <text x="16" y="24" font-weight="700" fill="#15803d">A. SLUDGE BAILER (100–150 mm × 1.35 m)</text>
    <path d="M 65 86 L 65 262 L 135 262 L 135 86 Q 100 108 65 86 Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.2"/>
    <path d="M 69 92 C 69 38, 131 38, 131 92" fill="none" stroke="#1e293b" stroke-width="5"/>
    <rect x="65" y="232" width="10" height="30" fill="#475569"/>
    <rect x="125" y="232" width="10" height="30" fill="#475569"/>
    <line x1="75" y1="232" x2="124" y2="220" stroke="#b45309" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="77" cy="232" r="4" fill="#0f172a"/>
    <text x="150" y="64" font-weight="700">1. Tapered Smooth Lip</text>
    <text x="150" y="79" fill="#475569">Prevents snagging walls</text>
    <text x="150" y="138" font-weight="700">2. Steel Tube (4.5–6 mm wall)</text>
    <text x="150" y="153" fill="#475569">Holds ~12–18 L of wet mud</text>
    <text x="150" y="168" fill="#475569">(keep weight liftable by crew)</text>
    <text x="150" y="224" font-weight="700">3. Reinforced Cutting Shoe</text>
    <text x="150" y="239" fill="#475569">50 mm inner steel sleeve</text>
    <text x="150" y="254" fill="#475569">Beveled inward to shave walls</text>
  </g>

  <g transform="translate(362,0)" font-family="system-ui,sans-serif" font-size="11" fill="#0f1d17">
    <text x="0" y="24" font-weight="700" fill="#0369a1">B. DROPPING: FLAP OPENS UP</text>
    <rect x="14" y="45" width="160" height="205" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect x="40" y="55" width="14" height="175" fill="#475569"/>
    <rect x="134" y="55" width="14" height="175" fill="#475569"/>
    <rect x="54" y="180" width="14" height="50" fill="#334155"/>
    <rect x="120" y="180" width="14" height="50" fill="#334155"/>
    <line x1="65" y1="178" x2="108" y2="115" stroke="#15803d" stroke-width="6" stroke-linecap="round"/>
    <circle cx="65" cy="178" r="5" fill="#0f172a"/>
    <path d="M 94 240 L 94 165" stroke="#0369a1" stroke-width="3" stroke-dasharray="5 3"/>
    <polygon points="87,168 94,154 101,168" fill="#0369a1"/>
    <text x="14" y="272" font-weight="700">Mud &amp; cuttings rush INSIDE</text>
    <text x="14" y="287" fill="#475569">Pump bailer up/down 3–5× to fill</text>
  </g>

  <g transform="translate(590,0)" font-family="system-ui,sans-serif" font-size="11" fill="#0f1d17">
    <text x="0" y="24" font-weight="700" fill="#b45309">C. LIFTING: FLAP SEALS SHUT</text>
    <rect x="14" y="45" width="160" height="205" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect x="54" y="70" width="80" height="106" fill="#a68a64" opacity="0.65"/>
    <rect x="40" y="55" width="14" height="175" fill="#475569"/>
    <rect x="134" y="55" width="14" height="175" fill="#475569"/>
    <rect x="54" y="180" width="14" height="50" fill="#334155"/>
    <rect x="120" y="180" width="14" height="50" fill="#334155"/>
    <line x1="63" y1="176" x2="125" y2="176" stroke="#b45309" stroke-width="6" stroke-linecap="round"/>
    <circle cx="64" cy="176" r="5" fill="#0f172a"/>
    <text x="14" y="272" font-weight="700">Mud weight seals flap tightly</text>
    <text x="14" y="287" fill="#475569">Hinge: steel pin or tire rubber</text>
  </g>
</svg>`;

export const SVG_JARS = `<svg viewBox="0 0 820 285" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mechanical percussion jars showing 300 mm upward jarring stroke and 90 degree safety keyhole jar hook" style="width:100%;height:auto;display:block;background:#ffffff;border:1px solid #d1dfd7;border-radius:8px;">
  <title>Mechanical Percussion Jars &amp; 90° Safety Jar Hook</title>
  <g font-family="system-ui,sans-serif" font-size="11" fill="#0f1d17">
    <text x="16" y="24" font-weight="700" fill="#15803d">A. SLIDING JAR LOOP (300 mm STROKE)</text>
    <rect x="64" y="52" width="32" height="142" rx="16" fill="none" stroke="#1e293b" stroke-width="5"/>
    <rect x="60" y="184" width="40" height="55" fill="#64748b" stroke="#0f172a" stroke-width="2"/>
    <rect x="75" y="42" width="10" height="122" rx="3" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>
    <rect x="60" y="152" width="40" height="12" rx="3" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>
    <circle cx="80" cy="52" r="3" fill="#fff"/>
    <line x1="120" y1="68" x2="120" y2="156" stroke="#0369a1" stroke-width="2"/>
    <polygon points="115,72 120,60 125,72" fill="#0369a1"/>
    <polygon points="115,152 120,164 125,152" fill="#0369a1"/>
    <text x="132" y="106" font-weight="700" fill="#0369a1">300 mm (12 in)</text>
    <text x="132" y="121" fill="#475569">free sliding play</text>
    <text x="132" y="146" fill="#475569">If bit sticks:</text>
    <text x="132" y="160" fill="#475569">slacken rope, then</text>
    <text x="132" y="174" fill="#475569">snap UP to hammer</text>
    <text x="132" y="188" fill="#475569">top of loop free!</text>
    <text x="16" y="264" fill="#475569">12–16 mm smooth steel rod · ≥75 mm weld overlap</text>
  </g>

  <g transform="translate(330,0)" font-family="system-ui,sans-serif" font-size="11" fill="#0f1d17">
    <text x="0" y="24" font-weight="700" fill="#15803d">B. 90° LOCKING JAR HOOK (SAFE IN BOREHOLE)</text>
    <rect x="24" y="48" width="16" height="145" rx="4" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
    <circle cx="32" cy="60" r="4.5" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>
    <rect x="10" y="168" width="44" height="14" rx="4" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
    <text x="10" y="214" font-weight="700">In Borehole (0°)</text>
    <text x="10" y="229" fill="#475569">Too narrow to tilt;</text>
    <text x="10" y="244" fill="#475569">stays 100% locked!</text>

    <g transform="translate(148,48)">
      <rect x="0" y="20" width="90" height="14" rx="4" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
      <rect x="64" y="8" width="12" height="38" rx="3" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
      <path d="M 45 55 A 25 25 0 0 1 70 30" fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="3 2"/>
      <text x="0" y="74" font-weight="700" fill="#15803d">At Surface (Tilt 90°)</text>
      <text x="0" y="89" fill="#475569">Slips out of loop in 3 seconds</text>
      <text x="0" y="103" fill="#475569">to swap Bit ↔ Bailer cleanly.</text>

      <rect x="0" y="118" width="320" height="76" rx="6" fill="#fef2f2" stroke="#fca5a5"/>
      <text x="12" y="137" font-weight="700" fill="#991b1b">CRITICAL WELD INSPECTION POINT</text>
      <text x="12" y="153" fill="#7f1d1d">Drill hole through flat bar, insert 25 mm (1 in) solid</text>
      <text x="12" y="168" fill="#7f1d1d">steel pin, weld BOTH sides deeply. Inspect daily for</text>
      <text x="12" y="183" fill="#7f1d1d">cracks — a broken pin drops the tool down the well.</text>
    </g>
  </g>
</svg>`;

export const SVG_DEPTH_GAUGE = `<svg viewBox="0 0 820 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Acoustic water-table depth gauge made from bamboo or steel pipe and mosquito-mesh cuttings sand screen" style="width:100%;height:auto;display:block;background:#ffffff;border:1px solid #d1dfd7;border-radius:8px;">
  <title>Acoustic Water-Table Depth Gauge &amp; Formation Cuttings Sand Screen</title>
  <g font-family="system-ui,sans-serif" font-size="11" fill="#0f1d17">
    <text x="16" y="24" font-weight="700" fill="#15803d">A. ACOUSTIC WATER-TABLE DEPTH GAUGE</text>
    <line x1="80" y1="38" x2="80" y2="96" stroke="#0f172a" stroke-width="2"/>
    <circle cx="80" cy="54" r="4" fill="#b45309"/>
    <circle cx="80" cy="76" r="4" fill="#b45309"/>
    <text x="94" y="57" fill="#b45309" font-weight="700">1 m knots on cheap cord</text>
    <text x="94" y="72" fill="#475569">(keeps tape measure clean)</text>

    <rect x="64" y="96" width="32" height="92" rx="4" fill="#fde68a" stroke="#78350f" stroke-width="2"/>
    <line x1="64" y1="158" x2="96" y2="158" stroke="#78350f" stroke-width="4"/>
    <circle cx="74" cy="144" r="5" fill="#64748b"/>
    <circle cx="85" cy="146" r="6" fill="#475569"/>
    <circle cx="79" cy="134" r="5" fill="#64748b"/>
    <rect x="68" y="160" width="24" height="28" fill="#e0f2fe"/>
    <line x1="35" y1="196" x2="128" y2="196" stroke="#0284c7" stroke-width="2.5"/>
    <path d="M 52 188 Q 44 176 54 166" fill="none" stroke="#0284c7" stroke-width="1.8"/>
    <path d="M 108 188 Q 116 176 106 166" fill="none" stroke="#0284c7" stroke-width="1.8"/>

    <text x="134" y="118" font-weight="700">1. Weight Chamber</text>
    <text x="134" y="133" fill="#475569">Small stones or pinched</text>
    <text x="134" y="148" fill="#475569">20 mm steel pipe (10 cm)</text>
    <text x="134" y="174" font-weight="700" fill="#0369a1">2. Hollow Bottom Cup (25 mm)</text>
    <text x="134" y="189" fill="#475569">Makes an unmistakable loud</text>
    <text x="134" y="204" fill="#475569">"PLOP!" on hitting water</text>
    <text x="16" y="232" fill="#475569">Accuracy: ±10 cm for total hole depth &amp; static water level.</text>
  </g>

  <g transform="translate(428,0)" font-family="system-ui,sans-serif" font-size="11" fill="#0f1d17">
    <text x="0" y="24" font-weight="700" fill="#15803d">B. FORMATION &amp; GRAVEL-PACK SAND SCREEN</text>
    <rect x="12" y="48" width="160" height="120" rx="4" fill="#fef3c7" stroke="#92400e" stroke-width="6"/>
    <g stroke="#64748b" stroke-width="0.9">
      <line x1="32" y1="51" x2="32" y2="165"/>
      <line x1="52" y1="51" x2="52" y2="165"/>
      <line x1="72" y1="51" x2="72" y2="165"/>
      <line x1="92" y1="51" x2="92" y2="165"/>
      <line x1="112" y1="51" x2="112" y2="165"/>
      <line x1="132" y1="51" x2="132" y2="165"/>
      <line x1="152" y1="51" x2="152" y2="165"/>
      <line x1="15" y1="68" x2="169" y2="68"/>
      <line x1="15" y1="88" x2="169" y2="88"/>
      <line x1="15" y1="108" x2="169" y2="108"/>
      <line x1="15" y1="128" x2="169" y2="128"/>
      <line x1="15" y1="148" x2="169" y2="148"/>
    </g>
    <circle cx="80" cy="100" r="4" fill="#78350f"/>
    <circle cx="96" cy="112" r="5" fill="#92400e"/>
    <circle cx="110" cy="98" r="4.5" fill="#78350f"/>
    <circle cx="88" cy="122" r="4" fill="#b45309"/>

    <text x="188" y="68" font-weight="700">60 × 60 cm Wood Frame</text>
    <text x="188" y="83" fill="#475569">+ wire mosquito screen</text>
    <text x="188" y="108" font-weight="700">Two Essential Uses:</text>
    <text x="188" y="124" fill="#475569">1. Wash bailer mud to</text>
    <text x="188" y="139" fill="#475569">   identify aquifer sand</text>
    <text x="188" y="158" fill="#475569">2. Sieve clean coarse</text>
    <text x="188" y="173" fill="#475569">   siliceous filter-pack</text>
    <text x="0" y="206" fill="#475569">Discard fine silt; pack only clean rounded coarse sand/pea gravel</text>
    <text x="0" y="221" fill="#475569">(never crushed limestone or clay) around the slotted well screen.</text>
  </g>
</svg>`;

export const SVG_SANITARY_WELL = `<svg viewBox="0 0 820 355" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sanitary water well completion cross-section showing sloped concrete apron, tremie bentonite-cement seal, PVC casing, gravel filter pack, and slotted screen" style="width:100%;height:auto;display:block;background:#ffffff;border:1px solid #d1dfd7;border-radius:8px;">
  <title>Sanitary Well Completion, Surface Seal &amp; Filter-Pack Engineering</title>
  <rect x="0" y="0" width="820" height="76" fill="#f7fbf9"/>
  <rect x="0" y="76" width="820" height="92" fill="#e7dcc8"/>
  <rect x="0" y="168" width="820" height="60" fill="#d6c2a1"/>
  <rect x="0" y="228" width="820" height="127" fill="#cfe9f7"/>

  <!-- Sloped Concrete Sanitary Apron -->
  <polygon points="95,76 325,76 305,56 115,56" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
  <path d="M 122 50 L 88 64" stroke="#0369a1" stroke-width="2"/>
  <path d="M 298 50 L 332 64" stroke="#0369a1" stroke-width="2"/>

  <!-- Borehole annulus (150 mm) -->
  <rect x="175" y="76" width="70" height="260" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>
  <rect x="176" y="76" width="68" height="110" fill="#94a3b8"/>
  <rect x="176" y="186" width="68" height="150" fill="#fde68a"/>
  <g fill="#92400e" opacity="0.6">
    <circle cx="183" cy="198" r="2.2"/><circle cx="237" cy="202" r="2.2"/>
    <circle cx="186" cy="216" r="2.2"/><circle cx="234" cy="222" r="2.2"/>
    <circle cx="182" cy="238" r="2.2"/><circle cx="238" cy="244" r="2.2"/>
    <circle cx="185" cy="262" r="2.2"/><circle cx="235" cy="268" r="2.2"/>
    <circle cx="183" cy="288" r="2.2"/><circle cx="237" cy="294" r="2.2"/>
    <circle cx="186" cy="314" r="2.2"/><circle cx="234" cy="320" r="2.2"/>
  </g>

  <!-- 100 mm PVC / 304SS Casing -->
  <rect x="193" y="34" width="34" height="290" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
  <rect x="195" y="228" width="30" height="94" fill="#7dd3fc" opacity="0.65"/>
  <g stroke="#0f172a" stroke-width="1.6">
    <line x1="195" y1="244" x2="225" y2="244"/>
    <line x1="195" y1="254" x2="225" y2="254"/>
    <line x1="195" y1="264" x2="225" y2="264"/>
    <line x1="195" y1="274" x2="225" y2="274"/>
    <line x1="195" y1="284" x2="225" y2="284"/>
    <line x1="195" y1="294" x2="225" y2="294"/>
    <line x1="195" y1="304" x2="225" y2="304"/>
  </g>
  <rect x="193" y="322" width="34" height="8" fill="#334155"/>
  <rect x="189" y="28" width="42" height="10" rx="2" fill="#15803d"/>

  <g font-family="system-ui,sans-serif" font-size="11" fill="#0f1d17">
    <text x="16" y="20" font-weight="700" fill="#15803d">SANITARY WELL COMPLETION (AWWA A100 / C654)</text>

    <text x="352" y="36" font-weight="700">1. Sealed Wellhead &amp; Sloped Concrete Apron</text>
    <text x="352" y="51" fill="#475569">Drains surface water away; ≥15–30 m uphill of latrines/septic.</text>

    <text x="352" y="100" font-weight="700">2. Tremie Sanitary Grout Seal (Top 3–6 m)</text>
    <text x="352" y="115" fill="#475569">Low-heat bentonite-cement placed bottom-up via tremie pipe.</text>
    <text x="352" y="130" fill="#991b1b" font-weight="700">Keep PVC casing full of cool water to prevent heat collapse!</text>

    <text x="352" y="198" font-weight="700">3. Washed Siliceous Gravel Filter Pack</text>
    <text x="352" y="213" fill="#475569">Extends 3 m above screen top to allow settling safely.</text>

    <text x="352" y="258" font-weight="700" fill="#0369a1">4. Slotted Screen Inside Water-Bearing Aquifer</text>
    <text x="352" y="273" fill="#475569">Slot width retains ≥90% of filter pack (0.5–1.0 mm slots).</text>

    <text x="352" y="308" font-weight="700">5. Develop, Shock-Chlorinate &amp; Test Before Drinking</text>
    <text x="352" y="323" fill="#475569">Bail/surge clear (&lt;5 mg/L sand), dose ≥100 mg/L chlorine,</text>
    <text x="352" y="338" fill="#475569">flush, and pass mandatory Coliform / E. coli water test!</text>

    <text x="16" y="122" fill="#475569" font-weight="700">Topsoil / Clay</text>
    <text x="16" y="202" fill="#475569" font-weight="700">Confining Layer</text>
    <text x="16" y="280" fill="#0369a1" font-weight="700">Aquifer Sand</text>
  </g>
</svg>`;

export const SVG_ROPE_COMPARE = `<svg viewBox="0 0 820 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparison of braided nylon rope versus twisted polypropylene and manila hemp rope for cable-tool well drilling" style="width:100%;height:auto;display:block;background:#ffffff;border:1px solid #d1dfd7;border-radius:8px;">
  <title>Drilling Rope Comparison: Braided Nylon vs. Twisted Polypropylene vs. Manila Hemp</title>
  <g font-family="system-ui,sans-serif" font-size="11" fill="#0f1d17">
    <rect x="14" y="14" width="254" height="147" rx="6" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
    <text x="26" y="35" font-weight="700" fill="#15803d">BEST: Braided Nylon (12–14 mm)</text>
    <path d="M 28 56 Q 50 46 72 56 T 116 56 T 160 56 T 204 56 T 248 56" fill="none" stroke="#1e293b" stroke-width="7"/>
    <path d="M 28 56 Q 50 66 72 56 T 116 56 T 160 56 T 204 56 T 248 56" fill="none" stroke="#64748b" stroke-width="3" stroke-dasharray="6 4"/>
    <text x="26" y="84">• Will NOT untwist or kink under spin</text>
    <text x="26" y="100">• Rot-proof in wet mud; soft on hands</text>
    <text x="26" y="116">• Highest strength-to-diameter ratio</text>
    <text x="26" y="140" font-weight="700" fill="#15803d">Pair with steel rope thimble (eye)</text>

    <rect x="283" y="14" width="254" height="147" rx="6" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.5"/>
    <text x="295" y="35" font-weight="700" fill="#b45309">COMMON: Twisted Polypropylene</text>
    <path d="M 297 56 C 317 42, 337 70, 357 56 C 377 42, 397 70, 417 56 C 437 42, 457 70, 515 56" fill="none" stroke="#d97706" stroke-width="6"/>
    <text x="295" y="84">• Widely sold &amp; affordable; rot-proof</text>
    <text x="295" y="100">• Stretches under load &amp; untwists</text>
    <text x="295" y="116">• Re-twist early before permanent</text>
    <text x="295" y="132">  knots jam the pulley &amp; pinch hands!</text>

    <rect x="552" y="14" width="254" height="147" rx="6" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>
    <text x="564" y="35" font-weight="700" fill="#991b1b">BUDGET: Manila / Sisal Fiber</text>
    <path d="M 566 56 C 586 44, 606 68, 626 56 C 646 44, 666 68, 686 56 C 706 44, 726 68, 786 56" fill="none" stroke="#78350f" stroke-width="6"/>
    <text x="564" y="84">• Low stretch &amp; easy to grip</text>
    <text x="564" y="100">• MUST wear gloves (fiber splinters)</text>
    <text x="564" y="116">• Rots fast if stored wet — wash &amp;</text>
    <text x="564" y="132">  sun-dry completely after every day!</text>
  </g>
</svg>`;
