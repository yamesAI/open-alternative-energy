#!/usr/bin/env node
// SPDX-License-Identifier: MIT
// Generates the static, 100% crawlable SEO/AEO pillar page water-well-drill.html
// embedding the exact same 6 crisp vector SVGs from scripts/wellDrillSvgs.mjs used in the PDF manual.

import fs from 'node:fs';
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

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>DIY Hand-Powered Percussion Water Well Drill Guide + Free PDF</title>
    <meta
      name="description"
      content="Build a hand-powered percussion (cable-tool) water well drill for $80-$250 using scrap steel. Illustrated star bit, bailer flap valve, mechanical jars, sanitary well seal &amp; free 8-page PDF."
    />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
    <link rel="canonical" href="https://open-alternative-energy.yamesai.workers.dev/water-well-drill" />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="OpenSourceAlternativeEnergy" />
    <meta property="og:title" content="How to Build a Hand-Powered Percussion (Cable-Tool) Water Well Drill + Free PDF" />
    <meta
      property="og:description"
      content="Original MIT illustrated guide: weld a 100 mm leaf-spring star bit, sludge bailer, 90° locking jars, tripod, depth gauge &amp; sanitary well completion. Free 8-page PDF."
    />
    <meta property="og:url" content="https://open-alternative-energy.yamesai.workers.dev/water-well-drill" />
    <meta property="og:image" content="https://open-alternative-energy.yamesai.workers.dev/images/water-5-pieces-overview.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="DIY Hand-Powered Percussion Water Well Drill Guide + Free PDF" />
    <meta
      name="twitter:description"
      content="Drill 10–40 m water wells by hand with zero fuel using locally welded scrap steel. Includes 6 vector schematics, EN/ES/FR shop cards &amp; free 8-page PDF."
    />
    <link rel="stylesheet" href="./src/style.css" />
    <link rel="stylesheet" href="./src/guides.css" />
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://open-alternative-energy.yamesai.workers.dev/"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Free PDF Field Manuals",
                "item": "https://open-alternative-energy.yamesai.workers.dev/guides"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": "Hand-Powered Percussion Water Well Drill",
                "item": "https://open-alternative-energy.yamesai.workers.dev/water-well-drill"
              }
            ]
          },
          {
            "@type": "TechArticle",
            "headline": "How to Build a Hand-Powered Percussion (Cable-Tool) Water Well Drill",
            "description": "Original MIT-licensed illustrated guide for fabricating a hand-powered cable-tool percussion water well drill from scrap steel—covering star bits, flap-valve bailers, mechanical jars, braided nylon rope, tripod geometry, and AWWA A100/C654 sanitary well completion.",
            "author": {
              "@type": "Organization",
              "name": "OpenSourceAlternativeEnergy",
              "url": "https://open-alternative-energy.yamesai.workers.dev/"
            },
            "publisher": {
              "@type": "Organization",
              "name": "OpenSourceAlternativeEnergy",
              "url": "https://open-alternative-energy.yamesai.workers.dev/"
            },
            "datePublished": "2026-12-30",
            "dateModified": "2026-12-30",
            "inLanguage": "en",
            "license": "https://opensource.org/licenses/MIT",
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://open-alternative-energy.yamesai.workers.dev/water-well-drill"
            },
            "associatedMedia": {
              "@type": "DigitalDocument",
              "name": "Open Hand-Powered Percussion Water Well Drill Illustrated Field Manual (PDF)",
              "encodingFormat": "application/pdf",
              "url": "https://open-alternative-energy.yamesai.workers.dev/pdfs/open-percussion-water-well-drill-manual.pdf"
            }
          },
          {
            "@type": "HowTo",
            "name": "How to Build and Operate a Hand-Powered Percussion Water Well Drill",
            "description": "Fabricate a 100 mm welded star bit, hinged flap-valve sludge bailer, mechanical jars, and 3-pole tripod to drill 10–40 m water wells without diesel fuel.",
            "estimatedCost": {
              "@type": "MonetaryAmount",
              "currency": "USD",
              "minValue": "80",
              "maxValue": "250"
            },
            "step": [
              {
                "@type": "HowToStep",
                "name": "Weld the 100 mm leaf-spring star bit",
                "text": "Weld three notched 8–12 mm truck leaf-spring steel plates into a 4-wing cross tapered slightly inward onto a 1.2–1.35 m solid scrap steel shaft (30–55 kg) narrower than the cutting face."
              },
              {
                "@type": "HowToStep",
                "name": "Fabricate the sludge bailer and hinged flap valve",
                "text": "Cut a 1.35 m length of 100–150 mm steel pipe (4.5–6 mm wall), weld a 50 mm beveled inner cutting shoe at the bottom, and bolt a hinged steel or heavy tire-rubber flap valve resting on top of the inner shoe."
              },
              {
                "@type": "HowToStep",
                "name": "Build mechanical jars and a 90-degree locking jar hook",
                "text": "Weld a 12–16 mm steel sliding jar loop giving 300 mm of vertical play onto both the bit and bailer, and pair it with a long flat-bar jar hook fitted with a deeply welded 25 mm cross-pin that can only detach at 90 degrees outside the hole."
              },
              {
                "@type": "HowToStep",
                "name": "Erect the tripod, pulley, and braided nylon rope",
                "text": "Lash three 3.6–5.5 m straight timber or steel poles in an equal triangle with feet buried 30 cm deep, wedge the apex tight, hang a >=12 mm steel bearing pulley, and rig 12–14 mm braided nylon rope with a metal thimble eye."
              },
              {
                "@type": "HowToStep",
                "name": "Drill, bail cuttings, and track water depth",
                "text": "Add water to dry holes, lift and drop the bit 0.5–1.0 m at 30–50 drops per minute to turn earth into mud, swap to the bailer every 30–60 cm drilled, and measure depth and static water level with an acoustic cupped depth gauge."
              },
              {
                "@type": "HowToStep",
                "name": "Install sanitary casing, gravel pack, surface seal, and test water",
                "text": "Install 100 mm slotted well screen and casing, pack washed siliceous coarse sand/gravel 3 m above the screen, tremie-grout the top 3–6 m with low-heat bentonite-cement while keeping PVC full of cool water, shock-chlorinate to >=100 mg/L, flush, and pass a Coliform/E. coli water test."
              }
            ]
          },
          {
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "How deep can a hand-powered percussion water well drill go?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "A 3–6 person crew using a hand-powered cable-tool percussion drill typically reaches 10–35 meters (30–115 feet) in clay, sand, silt, and soft sandstone, and up to 40+ meters with patience. Adding a small geared winch or solar-assisted hoist extends practical depth to 60 meters (200 feet)."
                }
              },
              {
                "@type": "Question",
                "name": "How much does it cost to build a DIY cable-tool water well drill?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Local fabrication using scrap truck axles, leaf springs, steel pipe, a steel bearing pulley, and 12 mm braided rope typically costs $80–$250 USD at a neighborhood welding shop—far less than commercial rotary rigs costing $15,000–$100,000+. Well casing, screen, gravel pack, cement seal, and water testing are budgeted per well."
                }
              },
              {
                "@type": "Question",
                "name": "How does a hand-powered percussion water well drill work?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "A crew pulls and releases a rope running over a tripod pulley to repeatedly lift and drop a heavy 30–55 kg steel drill bit 0.5–1.0 meters. Gravity drives the bit into wet soil or soft rock, turning cuttings into mud slurry that is periodically lifted out with a hinged flap-valve steel bailer tube."
                }
              },
              {
                "@type": "Question",
                "name": "What rope is best for hand percussion well drilling?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "12–14 mm (1/2 inch) braided nylon rope is the strongest and safest choice because it will not untwist, kink, or rot in wet mud and is gentle on hands. Twisted polypropylene is cheaper and rot-proof but stretches and untwists; manila hemp grips well but requires gloves and daily sun-drying to prevent rot."
                }
              },
              {
                "@type": "Question",
                "name": "How do you free a stuck drill bit using mechanical jars?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Welding a sliding jar loop with 300 mm (1 foot) of vertical play onto the tool lets the crew slacken the rope and yank sharply upward. The locking jar hook slams the top of the loop like an upward slide-hammer, breaking suction or freeing bits wedged in clay or pebbles without snapping the rope."
                }
              },
              {
                "@type": "Question",
                "name": "How do you seal a hand-drilled well so surface runoff does not contaminate it?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Site the well at least 15–30 m uphill of latrines, septic tanks, and livestock, then seal the top 3–6 m outside the casing with low-heat bentonite-cement grout placed bottom-up via a tremie pipe (keeping PVC casing filled with cool water to prevent heat collapse) topped by a sloped concrete apron."
                }
              },
              {
                "@type": "Question",
                "name": "Can a hand-powered percussion drill cut through hard rock, clay, and loose sand?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Percussion drilling excels in firm clay, silt, alluvium, and weathered sandstone/shale (0.5–2 m/day). In loose collapsing sand, temporary steel or PVC casing must be driven ahead of the bit. Very hard unfractured granite or basalt slows hand percussion below 0.3 m/day, where pneumatic DTH or rotary rigs are needed."
                }
              },
              {
                "@type": "Question",
                "name": "Is there a free printable PDF manual for building a percussion water well drill?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes. You can download our free, MIT-licensed 8-page illustrated PDF field manual directly from this page—including all 6 vector engineering diagrams, star-bit tooth layout, bailer flap-valve cutaway, sanitary well-seal cross-section, and printable English, Spanish, and French shopkeeper cards."
                }
              }
            ]
          }
        ]
      }
    </script>
  </head>
  <body>
    <header class="site-nav">
      <div class="site-nav-inner">
        <a href="./" class="brand">
          <span class="brand-dot" aria-hidden="true"></span>
          <span>OpenSourceAlternativeEnergy</span>
          <span class="brand-tag">💧 Percussion Well Drill</span>
        </a>
        <nav class="nav-links" aria-label="Well drill manual navigation">
          <a href="./">← All Kits Hub</a>
          <a href="./guides">📚 All 8 Free PDFs</a>
          <a href="#sanitary-well">Sanitary Seal</a>
          <a href="#faq">FAQ</a>
          <a href="./shop">🛒 Kit Shop</a>
          <button type="button" id="btn-theme" class="btn-mini">🌓 Theme</button>
        </nav>
      </div>
    </header>

    <main class="guide-shell">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="./">Home</a>
        <span aria-hidden="true">/</span>
        <a href="./guides">Free PDF Field Manuals</a>
        <span aria-hidden="true">/</span>
        <span>Hand-Powered Percussion Water Well Drill</span>
      </nav>

      <!-- Encyclopedia-Style Opening (AEO First-30% Rule) -->
      <section class="guide-hero">
        <div class="guide-kicker">MIT Open-Source Illustrated Field Manual · Updated December 30, 2026</div>
        <h1>How to Build a Hand-Powered Percussion (Cable-Tool) Water Well Drill</h1>
        <p class="guide-lead">
          A <strong>hand-powered percussion (cable-tool) water well drill</strong> is a zero-fuel manual drilling rig
          that uses gravity instead of a diesel engine. A crew of 3–6 people repeatedly lifts and drops a heavy
          <strong>30–55 kg (65–120 lb) hardened steel bit</strong> suspended from a tripod pulley to crush soil and soft
          rock into wet mud slurry, then lifts the cuttings out with a hinged flap-valve steel bailer. Locally welded
          from scrap truck axles, leaf springs, and steel pipe for <strong>$80–$250 USD</strong>, hand percussion rigs
          typically reach <strong>10–40 m (30–130 ft)</strong> and are 100% open-source under the MIT license.
        </p>
        <div class="hero-pills">
          <span class="hero-pill">📏 Depth: 10–40 m (30–130 ft)</span>
          <span class="hero-pill">💰 Local Steel Cost: $80–$250</span>
          <span class="hero-pill">⚡ Fuel Required: Zero (Gravity)</span>
          <span class="hero-pill">📄 Free 8-Page Illustrated PDF</span>
        </div>
        <div class="cta-row">
          <a href="./pdfs/open-percussion-water-well-drill-manual.pdf" download class="btn btn-primary"
            >⬇ Download Free 8-Page PDF Manual</a
          >
          <a href="#signup" class="btn">📦 Get All 8 Off-Grid PDFs Free</a>
          <a href="./guides" class="btn">📚 Browse Full Library</a>
        </div>
        <nav class="toc-strip" aria-label="Jump to section">
          <a href="#how-it-works">1. How It Works</a>
          <a href="#star-bit">2. Star Bit &amp; Chisel Bit</a>
          <a href="#bailer">3. Bailer &amp; Flap Valve</a>
          <a href="#jars">4. Mechanical Jars</a>
          <a href="#tripod-rope">5. Tripod, Rope &amp; Depth Gauge</a>
          <a href="#sanitary-well">6. Sanitary Well Completion</a>
          <a href="#shopkeeper">7. EN/ES/FR Shop Cards</a>
          <a href="#faq">8. FAQ</a>
        </nav>
      </section>

      <div class="safety-callout">
        <strong>Safety &amp; Public-Health Notice (Read Before Building):</strong> These plans are MIT-licensed
        open-source educational documentation—not a certified civil or geotechnical engineering stamp. Always:
        (1) call your local utility-locate service (e.g., 811 in the US) before digging to avoid buried electric, gas,
        or water lines; (2) wear eye protection, leather gloves, and steel-toe boots during welding and rope hauling;
        (3) keep bystanders outside the tripod drop radius; (4) site drinking wells at least
        <strong>15–30 m uphill</strong> of latrines, septic tanks, and livestock; and (5) shock-chlorinate and pass a
        mandatory <strong>Coliform / E. coli</strong> water test before drinking.
      </div>

      <!-- Section 1 -->
      <section id="how-it-works" class="article-section">
        <h2>1. How Does a Hand-Powered Percussion (Cable-Tool) Water Well Drill Work?</h2>
        <p class="direct-answer">
          <strong>Direct Answer:</strong> Percussion (cable-tool) drilling works by lifting a 30–55 kg steel drill bit
          0.5–1.0 m above the bottom of a wet borehole and letting gravity drop it 30–50 times per minute. Each blow
          chips soil or soft rock and mixes cuttings with added water into pourable mud slurry, which is scooped out
          every 30–60 cm using a hollow steel bailer fitted with a one-way bottom flap valve.
        </p>
        <figure class="diagram-frame">
          ${SVG_RIG_SYSTEM}
          <figcaption>
            Figure 1 — Complete field geometry of a hand-powered cable-tool percussion rig: 3.6–5.5 m tripod with buried
            feet, steel bearing pulley, braided nylon line, sliding jars, and 100 mm star bit in wet mud slurry.
          </figcaption>
        </figure>
        <div class="spec-table-wrap">
          <table class="spec-table">
            <thead>
              <tr>
                <th>Specification</th>
                <th>Hand-Powered Crew (3–6 People)</th>
                <th>Small Winch / Solar-Assisted</th>
                <th>Engineering Rationale</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Typical Depth</strong></td>
                <td>10–35 m (30–115 ft)</td>
                <td>25–60 m (80–200 ft)</td>
                <td>Hand haul weight increases with depth as wet rope weight adds to tool weight</td>
              </tr>
              <tr>
                <td><strong>Bit Diameter</strong></td>
                <td>100 mm (4 in) for 100 mm casing</td>
                <td>100–150 mm (4–6 in)</td>
                <td>Natural bit wobble cuts a 140–160 mm hole in loose soils, leaving room for casing &amp; gravel pack</td>
              </tr>
              <tr>
                <td><strong>Bit Weight &amp; Length</strong></td>
                <td>30–55 kg (65–120 lb) · 1.2–1.35 m</td>
                <td>55–110 kg (120–240 lb) · 1.5 m</td>
                <td>Long, heavy shaft tracks plumb; light or short bits wander sideways on pebbles</td>
              </tr>
              <tr>
                <td><strong>Local Steel Cost</strong></td>
                <td>$80–$250 USD (scrap + welding)</td>
                <td>$400–$1,200 USD (with winch)</td>
                <td>Every steel component can be forged or arc-welded at a village metal shop</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Section 2 -->
      <section id="star-bit" class="article-section">
        <h2>2. How Do You Make the Drill Bit (Welded Star Bit vs. Forged Chisel Bit)?</h2>
        <p class="direct-answer">
          <strong>Direct Answer:</strong> Weld three notched plates of hardened 8–12 mm truck leaf-spring steel into a
          100 mm 4-wing cross ("star bit") onto a narrower 1.2–1.35 m solid steel shaft (such as a scrap truck axle).
          Taper the outer wings slightly lower than the center so stones tumble inward, and bevel edges to 45°—never
          knife-sharp—so the bit chips steadily without sticking in clay.
        </p>
        <figure class="diagram-frame">
          ${SVG_STAR_BIT}
          <figcaption>
            Figure 2 — (A) 1.35 m welded star bit; (B) 3-piece interlocking truck leaf-spring tooth layout; (C) forged
            chisel rock bit with side mud-bypass flutes.
          </figcaption>
        </figure>
        <ul>
          <li>
            <strong>Shaft narrower than bit face:</strong> Always leave generous clearance around the shaft so water and
            mud slurry rush upward during every drop instead of cushioning the impact.
          </li>
          <li>
            <strong>Hardened cutting teeth:</strong> Mild steel rounds off quickly and merely packs clay down. Salvaged
            automobile or heavy truck leaf springs provide high-carbon tough steel at scrap prices.
          </li>
          <li>
            <strong>Strict weld inspection:</strong> A tooth or top loop that snaps 25 m downhole is almost impossible
            to drill past and can force abandoning the well. Inspect and re-weld hairline cracks at the surface daily.
          </li>
        </ul>
      </section>

      <!-- Section 3 -->
      <section id="bailer" class="article-section">
        <h2>3. How Do You Build a Sludge Bailer &amp; Hinged Flap Valve?</h2>
        <p class="direct-answer">
          <strong>Direct Answer:</strong> A percussion bailer is a 1.35 m length of 100–150 mm steel pipe (4.5–6 mm wall)
          with a beveled 50 mm inner steel cutting shoe welded inside its bottom rim and a hinged steel or heavy
          tire-rubber flap resting flat on that shoe. Dropping the bailer pushes the flap open to gulp mud; lifting
          slams the flap shut under mud weight.
        </p>
        <figure class="diagram-frame">
          ${SVG_BAILER_FLAP}
          <figcaption>
            Figure 3 — Sludge bailer construction and one-way flap-valve cycle: opens upward on the drop stroke, seals
            tightly on the lift stroke.
          </figcaption>
        </figure>
        <ul>
          <li>
            <strong>Keep total wet weight liftable:</strong> A 150 mm × 1.35 m tube holds roughly 15–18 L of dense mud
            slurry (~30 kg of mud plus steel tube weight). Use 100–125 mm pipe for smaller crews or deeper holes.
          </li>
          <li>
            <strong>Taper the upper pipe rim:</strong> Shape the top of the bailer smoothly into the bailer loop so the
            square edge of the pipe never snags borehole ledges or temporary casing joints on the way up.
          </li>
        </ul>
      </section>

      <!-- Section 4 -->
      <section id="jars" class="article-section">
        <h2>4. Why Use Mechanical Jars &amp; a 90° Locking Jar Hook?</h2>
        <p class="direct-answer">
          <strong>Direct Answer:</strong> Mechanical jars pair a long sliding steel loop (300 mm / 12 in of vertical
          play) on each tool with a 90° locking jar hook on the rope. If the bit jams in sticky clay or gravel, the crew
          slackens the rope and snaps sharply upward—hammering the tool free from below while making surface Bit ↔
          Bailer swaps take three seconds.
        </p>
        <figure class="diagram-frame">
          ${SVG_JARS}
          <figcaption>
            Figure 4 — Sliding percussion jars (300 mm stroke) and 90° keyhole safety hook. Because the borehole is too
            narrow for the hook to tilt 90°, it cannot unhook downhole.
          </figcaption>
        </figure>
      </section>

      <!-- Section 5 -->
      <section id="tripod-rope" class="article-section">
        <h2>5. Tripod, Pulley, Rope Choice &amp; Acoustic Water-Table Depth Gauge</h2>
        <p class="direct-answer">
          <strong>Direct Answer:</strong> Build a 3.6–5.5 m tripod from three straight, green timber poles (≥15 cm base)
          or steel pipes buried 30 cm deep with wedged apex lashing, hang a ≥12 mm steel bearing pulley, and rig
          <strong>12–14 mm braided nylon rope</strong> with a steel thimble eye. Track exact depth and water level with
          a cupped bamboo or pinched-pipe acoustic "plop" depth sounder.
        </p>
        <figure class="diagram-frame">
          ${SVG_ROPE_COMPARE}
          <figcaption>
            Figure 5 — Drilling rope comparison: braided nylon resists untwisting and rot; twisted polypropylene needs
            early re-twisting; manila hemp requires gloves and daily sun-drying.
          </figcaption>
        </figure>
        <figure class="diagram-frame">
          ${SVG_DEPTH_GAUGE}
          <figcaption>
            Figure 6 — (A) Cupped bamboo or pinched steel-pipe acoustic water-table depth gauge (±10 cm accuracy); (B)
            60 × 60 cm mosquito-mesh formation sampler and gravel-pack sieve.
          </figcaption>
        </figure>
      </section>

      <!-- Section 6 -->
      <section id="sanitary-well" class="article-section">
        <h2>6. Ground Conditions &amp; Sanitary Well Completion (AWWA A100 / C654)</h2>
        <p class="direct-answer">
          <strong>Direct Answer:</strong> Safe well construction depends on blocking contaminated surface rainwater from
          leaking down the outside of the pipe. Pack clean, washed siliceous coarse sand/gravel 3–6 m above the slotted
          screen, tremie-grout the top 3–6 m with low-heat bentonite-cement (keeping PVC full of cool water to prevent
          heat collapse), pour a sloped concrete apron, shock-chlorinate to ≥100 mg/L, and pass a Coliform/E. coli test.
        </p>
        <figure class="diagram-frame">
          ${SVG_SANITARY_WELL}
          <figcaption>
            Figure 7 — Sanitary well completion cross-section: sloped concrete apron, tremie bentonite-cement surface
            seal, washed siliceous gravel filter pack, and slotted screen inside the water-bearing aquifer.
          </figcaption>
        </figure>
        <div class="spec-table-wrap">
          <table class="spec-table">
            <thead>
              <tr>
                <th>Formation / Soil Layer</th>
                <th>Hand Percussion Behavior</th>
                <th>Recommended Field Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Firm Clay / Silt</strong></td>
                <td>Stands open cleanly; sticky</td>
                <td>Add water steadily so cuttings form thin soup; keep star bit beveled 45° (not knife-sharp)</td>
              </tr>
              <tr>
                <td><strong>Loose Sand / Gravel</strong></td>
                <td>Hole walls cave inward</td>
                <td>Drive temporary steel or thick PVC casing ahead of the bit; bail from inside the casing</td>
              </tr>
              <tr>
                <td><strong>Soft Sandstone / Shale</strong></td>
                <td>Steady 0.5–2.0 m/day</td>
                <td>Switch to forged chisel rock bit (45–55 kg); dress hardfaced tip at the end of each shift</td>
              </tr>
              <tr>
                <td><strong>Hard Granite / Basalt</strong></td>
                <td>Very slow (&lt;0.3 m/day)</td>
                <td>Practical limit of hand percussion; relocate borehole or use a pneumatic DTH / rotary rig</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="safety-callout">
          <strong>PVC Casing Heat-of-Hydration Collapse Guard:</strong> Never pour hot, neat Portland cement slurry
          around an empty thin-wall PVC well pipe—exothermic curing heat softens thermoplastic PVC and can collapse the
          casing! Use low-heat bentonite-cement grout placed bottom-up via a tremie pipe while keeping the PVC casing
          completely filled with cool water.
        </div>
      </section>

      <!-- Section 7: Printable Shopkeeper Cards -->
      <section id="shopkeeper" class="article-section">
        <h2>7. Printable "Show This to the Shopkeeper &amp; Welder" Cards (EN / ES / FR)</h2>
        <div class="shop-cards-grid">
          <div class="shop-counter-card">
            <h3>🔧 English — Welding &amp; Scrap Metal Shop</h3>
            <p>
              "I am building a hand-powered cable-tool water well drill. I need: (1) one 1.3 m solid steel shaft (truck
              axle or 75 mm bar, 30–50 kg), (2) 8–12 mm truck leaf-spring steel welded into a 100 mm 4-wing star bit,
              (3) 1.35 m of 100–125 mm steel pipe (5 mm wall) with an inner bottom shoe &amp; flap valve for a bailer,
              and (4) 16 mm + 25 mm solid steel rod for sliding jars and a 90° jar hook."
            </p>
            <div class="dont-buy-strip">
              ❌ DO NOT USE brittle cast iron, thin exhaust pipe, or light tack welds—broken downhole steel ruins wells.
            </div>
          </div>
          <div class="shop-counter-card">
            <h3>🔧 Español — Taller de Soldadura / Ferretería</h3>
            <p>
              "Estoy fabricando una perforadora manual de percusión para pozo de agua. Necesito: (1) eje sólido de acero
              de 1.3 m (30–50 kg), (2) acero de ballesta/muelle de camión (8–12 mm) soldado en broca estrella de 100 mm,
              (3) tubo de acero de 100–125 mm × 1.35 m con válvula de charnela inferior (achicador), y (4) cuerda de
              nailon trenzado de 12 mm + polea de acero + guardacabo."
            </p>
            <div class="dont-buy-strip">
              ❌ NO COMPRAR hierro fundido frágil ni cuerda fina (&lt;12 mm) que se deshilache o atore en la polea.
            </div>
          </div>
          <div class="shop-counter-card">
            <h3>🔧 Français — Atelier Soudure / Quincaillerie</h3>
            <p>
              "Je construis une foreuse manuelle à percussion (battage) pour puits d'eau. Il me faut : (1) un arbre en
              acier plein de 1,3 m (30–50 kg), (2) lame de ressort de camion (8–12 mm) soudée en trépan étoile de 100
              mm, (3) tube acier 100–125 mm × 1,35 m avec clapet à battant (curette), et (4) corde nylon tressée 12 mm +
              poulie acier + cosse-cœur."
            </p>
            <div class="dont-buy-strip">
              ❌ NE PAS ACHETER de fonte cassante ni de corde torsadée fine ; inspecter la soudure du crochet chaque jour.
            </div>
          </div>
        </div>
      </section>

      <!-- Free PDF Sign-Up Box -->
      <section id="signup" class="signup-card" data-pdf-signup aria-labelledby="well-signup-heading">
        <h2 id="well-signup-heading">⬇ Download the Free 8-Page Percussion Well Drill PDF + All 7 Off-Grid Guides</h2>
        <p>
          Get this complete illustrated manual as a print-ready PDF (with all 6 vector diagrams and EN/ES/FR welder
          cards), plus our <strong>Complete 7-System Off-Grid Starter Pack</strong> (Solar Rainwater UV-C Purifier,
          Solar Cold Room, Agroecology 6-in-1, E-Bike &amp; Farm Cart).
        </p>
        <form
          class="signup-form"
          data-pdf-signup-form
          data-default-pdf="./pdfs/open-percussion-water-well-drill-manual.pdf"
          data-default-filename="open-percussion-water-well-drill-manual.pdf"
        >
          <input type="text" name="website" tabindex="-1" autocomplete="off" style="display:none" aria-hidden="true" />
          <div class="signup-field">
            <label for="w-name">First Name (optional)</label>
            <input id="w-name" name="name" type="text" autocomplete="given-name" placeholder="Your name" />
          </div>
          <div class="signup-field">
            <label for="w-email">Email Address *</label>
            <input id="w-email" name="email" type="email" required autocomplete="email" placeholder="you@example.com" />
          </div>
          <input type="hidden" name="interest" value="water" />
          <div class="signup-field">
            <label for="w-lang">Preferred Language</label>
            <select id="w-lang" name="lang">
              <option value="en">English (EN)</option>
              <option value="es">Español (ES)</option>
              <option value="fr">Français (FR)</option>
            </select>
          </div>
          <button type="submit" class="signup-submit">⬇ Download Free Well Drill PDF</button>
        </form>
        <p class="signup-note">
          Or grab the direct PDF without signing up:
          <a href="./pdfs/open-percussion-water-well-drill-manual.pdf" download>open-percussion-water-well-drill-manual.pdf</a> ·
          <a href="https://github.com/yamesAI/open-percussion-water-well-drill" target="_blank" rel="noopener">GitHub Repo (OpenSCAD + BOM + EN/ES/FR) ↗</a> ·
          Pair your well with our <a href="./solar-rainwater-purifier">12 V Solar UV-C Water Purifier Guide</a>!
        </p>
        <div class="signup-unlocked" data-signup-unlocked hidden role="status" aria-live="polite">
          <h3>✅ Free Well Drill PDF &amp; Library Unlocked!</h3>
          <p data-signup-status></p>
          <div class="cta-row">
            <a href="./pdfs/open-percussion-water-well-drill-manual.pdf" download class="btn btn-primary"
              >⬇ Well Drill PDF (8 pp)</a
            >
            <a href="./pdfs/osae-complete-offgrid-starter-pack.pdf" download class="btn">📦 7-System Starter Pack PDF</a>
            <button type="button" class="btn" data-download-bundle-index>📋 Save All-8-PDFs Link Sheet (.txt)</button>
          </div>
        </div>
      </section>

      <!-- Section 8: AEO Question-Led FAQ (Matches FAQPage JSON-LD 1:1) -->
      <section id="faq" class="article-section" aria-labelledby="well-faq-heading">
        <h2 id="well-faq-heading">8. Frequently Asked Questions: DIY Hand Percussion Water Well Drilling</h2>
        <div class="faq-grid">
          <div class="faq-item">
            <h3>How deep can a hand-powered percussion water well drill go?</h3>
            <p>
              A 3–6 person crew using a hand-powered cable-tool percussion drill typically reaches 10–35 meters (30–115
              feet) in clay, sand, silt, and soft sandstone, and up to 40+ meters with patience. Adding a small geared
              winch or solar-assisted hoist extends practical depth to 60 meters (200 feet).
            </p>
          </div>
          <div class="faq-item">
            <h3>How much does it cost to build a DIY cable-tool water well drill?</h3>
            <p>
              Local fabrication using scrap truck axles, leaf springs, steel pipe, a steel bearing pulley, and 12 mm
              braided rope typically costs $80–$250 USD at a neighborhood welding shop—far less than commercial rotary
              rigs costing $15,000–$100,000+. Well casing, screen, gravel pack, cement seal, and water testing are
              budgeted per well.
            </p>
          </div>
          <div class="faq-item">
            <h3>How does a hand-powered percussion water well drill work?</h3>
            <p>
              A crew pulls and releases a rope running over a tripod pulley to repeatedly lift and drop a heavy 30–55 kg
              steel drill bit 0.5–1.0 meters. Gravity drives the bit into wet soil or soft rock, turning cuttings into
              mud slurry that is periodically lifted out with a hinged flap-valve steel bailer tube.
            </p>
          </div>
          <div class="faq-item">
            <h3>What rope is best for hand percussion well drilling?</h3>
            <p>
              12–14 mm (1/2 inch) braided nylon rope is the strongest and safest choice because it will not untwist,
              kink, or rot in wet mud and is gentle on hands. Twisted polypropylene is cheaper and rot-proof but
              stretches and untwists; manila hemp grips well but requires gloves and daily sun-drying to prevent rot.
            </p>
          </div>
          <div class="faq-item">
            <h3>How do you free a stuck drill bit using mechanical jars?</h3>
            <p>
              Welding a sliding jar loop with 300 mm (1 foot) of vertical play onto the tool lets the crew slacken the
              rope and yank sharply upward. The locking jar hook slams the top of the loop like an upward slide-hammer,
              breaking suction or freeing bits wedged in clay or pebbles without snapping the rope.
            </p>
          </div>
          <div class="faq-item">
            <h3>How do you seal a hand-drilled well so surface runoff does not contaminate it?</h3>
            <p>
              Site the well at least 15–30 m uphill of latrines, septic tanks, and livestock, then seal the top 3–6 m
              outside the casing with low-heat bentonite-cement grout placed bottom-up via a tremie pipe (keeping PVC
              casing filled with cool water to prevent heat collapse) topped by a sloped concrete apron.
            </p>
          </div>
          <div class="faq-item">
            <h3>Can a hand-powered percussion drill cut through hard rock, clay, and loose sand?</h3>
            <p>
              Percussion drilling excels in firm clay, silt, alluvium, and weathered sandstone/shale (0.5–2 m/day). In
              loose collapsing sand, temporary steel or PVC casing must be driven ahead of the bit. Very hard
              unfractured granite or basalt slows hand percussion below 0.3 m/day, where pneumatic DTH or rotary rigs
              are needed.
            </p>
          </div>
          <div class="faq-item">
            <h3>Is there a free printable PDF manual for building a percussion water well drill?</h3>
            <p>
              Yes. You can download our free, MIT-licensed 8-page illustrated PDF field manual directly from this
              page—including all 6 vector engineering diagrams, star-bit tooth layout, bailer flap-valve cutaway,
              sanitary well-seal cross-section, and printable English, Spanish, and French shopkeeper cards.
            </p>
          </div>
        </div>
        <p style="margin-top: 16px; font-size: 0.88rem; color: var(--muted)">
          <strong>Historical Inspiration &amp; Open References:</strong> Hand-powered percussion drilling builds on
          decades of rural water engineering shared by the Rural Water Supply Network (RWSN), Practica Foundation,
          Practical Action, EnterpriseWorks Worldwide, and Wellspring Africa, combined here with ANSI/AWWA A100 &amp;
          C654 sanitary completion standards in an original MIT-licensed edition.
        </p>
      </section>
    </main>

    <footer class="site-footer">
      <div class="site-footer-inner">
        <p>
          <strong>OpenSourceAlternativeEnergy</strong> — Free MIT open-source off-grid &amp; clean-water hardware.
          <a href="./">Home Hub</a> · <a href="./guides">All 8 Free PDFs</a> ·
          <a href="./shop">Ready-to-Wire Kit Shop</a> · <a href="./deploy">Field Campaigns</a> ·
          <a href="./llms.txt">llms.txt</a>
        </p>
      </div>
    </footer>

    <script type="module" src="./src/guides.ts"></script>
  </body>
</html>
`;

fs.writeFileSync(path.join(ROOT, 'water-well-drill.html'), html, 'utf8');
console.log('Generated static crawlable water-well-drill.html (' + Math.round(html.length / 1024) + ' KB)');
