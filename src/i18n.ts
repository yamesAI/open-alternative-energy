// SPDX-License-Identifier: MIT
// Full English / Español / Français localization catalog for OpenSourceAlternativeEnergy Unified Hub.

import type { KitEntry } from './kitsData.ts';

export type Lang = 'en' | 'es' | 'fr';

export const SUPPORTED_LANGS: readonly Lang[] = ['en', 'es', 'fr'] as const;

export interface KitCopyOverride {
  number: string;
  name: string;
  tagline: string;
  skillBadge: string;
  summary: string;
  partsCostNote: string;
  commercialNote: string;
  safetyHighlight: string;
  stepsCaption: string;
}

export const KIT_TRANSLATIONS: Record<Exclude<Lang, 'en'>, Record<KitEntry['id'], KitCopyOverride>> = {
  es: {
    agro: {
      number: 'KIT 06 · MÓDULOS AGROECOLÓGICOS 6 EN 1 (v1.1.0)',
      name: 'Módulos Abiertos de Agroecología (6 Herramientas en un Cerebro de $5)',
      tagline: 'Secador Solar · Vivero VPD · Composta/Biochar · FluxBox CO₂ · Silvopastoreo · Trampa IPM Sin Pesticidas',
      skillBadge: '🟢 Plataforma Modular Solar 12 V (6 Módulos)',
      summary:
        'Resuelve los 6 mayores cuellos de botella de la agricultura regenerativa y agroforestería con un solo ESP32/Pico 2 de $5: secado solar anti-aflatoxinas, nebulización VPD de viveros, composta ASP / biochar Kon-Tiki, cámara CO₂ de suelo FluxBox, monitor de cerca/bebedero silvopastoril y trampa IPM solar.',
      partsCostNote: '~$45–$125 por módulo enchufable (NO VERIFICADO)',
      commercialNote: 'Reemplaza equipos comerciales de $450–$25,000 (LI-COR, Gallagher, Trapview, Reotemp)',
      safetyHighlight:
        'Fusible 10 A en ROJO (+), diodos 1N5408 (franja plateada a +12 V), semillas ≤ 38 °C, biochar al aire libre ≥ 10 m y monitor de cerca SIN contacto (jamás energizador casero).',
      stepsCaption:
        'Módulos 4–6: FluxBox CO₂ e infiltración, monitor silvopastoril sin contacto y trampa IPM segura para polinizadores.',
    },
    biohub: {
      number: 'KIT 03 · PRIMER PROYECTO MÁS SEGURO',
      name: 'Centro Solar Abierto de Permacultura y Biodiversidad',
      tagline: 'Humedad del Suelo 12 V · Válvula de Goteo Segura · Bioacústica de Aves y Polinizadores',
      skillBadge: '🟢 Primer Proyecto 12 V Más Fácil',
      summary:
        'Riega huertos y bosques comestibles solo cuando la raíz realmente se seca—ahorrando 40–60% de agua frente a temporizadores ciegos—mientras registra el regreso de aves y polinizadores (2–8 kHz) en el propio dispositivo.',
      partsCostNote: '~$65–$135 piezas locales básicas (NO VERIFICADO)',
      commercialNote: 'Sistemas comerciales LoRaWAN: $450–$1,500+ y suscripciones en la nube',
      safetyHighlight:
        'Solo 12 V DC solar de muy baja tensión; fusible de 5 A en el cable ROJO (+), diodo 1N4007 en la válvula y cierre Normalmente Cerrado ante fallos.',
      stepsCaption:
        'Sellado de silicona en la parte superior del sensor, agujeros solo abajo, polaridad del diodo 1N4007 y orden Batería Primero → Solar.',
    },
    water: {
      number: 'KIT 05 · AGUA POTABLE SEGURA',
      name: 'Purificador Solar UV-LED de Agua de Lluvia 12 V',
      tagline: '5 µm + Carbón 1 µm · LED UV-C 265–275 nm Sin Mercurio · Válvula NC · Tarjetas EN/ES/FR',
      skillBadge: '🟢 12 V DIY + 🔴 Prueba Coliformes Obligatoria',
      summary:
        'Purifica agua de lluvia captada del techo con un panel solar de 20 W—cerrando automáticamente la válvula Normalmente Cerrada si falla el LED UV-C, el flujo supera 2 L/min o la turbidez pasa de 1 NTU.',
      partsCostNote: '~$165–$290 piezas genéricas locales (NO VERIFICADO)',
      commercialNote: 'Purificadores solares UV comerciales: $1,200–$3,500+ y lámparas propietarias',
      safetyHighlight:
        'Nunca mires un LED UV-C encendido, monta la caja seca SIEMPRE ARRIBA de las tuberías con lazos de goteo y realiza SIEMPRE una prueba de Coliformes / E. coli antes de beber.',
      stepsCaption:
        'Orden exacto de filtros y lavado de carbón 10 min, lazos de goteo, Batería Primero + fusible 10 A + diodo 1N4007 y prueba de Coliformes.',
    },
    ebike: {
      number: 'KIT 01 · MOVILIDAD LIMPIA',
      name: 'Kit Abierto de Conversión E-Bike y Solar 48 V',
      tagline: 'Convierte Cualquier Bicicleta · Controlador VESC · Solar MPPT Opcional · Simulador 3D',
      skillBadge: '🟡 Recomendado Apoyo de Taller de Bicis',
      summary:
        'Convierte una bicicleta común en una bicicleta eléctrica reparable de asistencia al pedaleo (o triciclo solar) sin baterías bloqueadas, con cortes de freno seguros y soportes paramétricos en 3D.',
      partsCostNote: 'Motor de buje, VESC y batería sellada locales (NO VERIFICADO)',
      commercialNote: 'Evita bicicletas eléctricas cerradas de $1,500–$4,000',
      safetyHighlight:
        'Solo batería sellada con BMS (nunca celdas sueltas), fusible DC ≥ 60 V en el ROJO (+), cortes de freno NC y primera prueba con la rueda en el aire.',
      stepsCaption:
        'Primera victoria USB en 10 min, imán de pedal a 1–2 mm, cableado con batería desconectada y prueba de freno con rueda elevada.',
    },
    farmcart: {
      number: 'KIT 04 · BATERÍA 48 V COMPARTIDA',
      name: 'Carretilla Eléctrica Agrícola y de Permacultura 48 V',
      tagline: 'Carretilla de Acero Motorizada · Gatillo Hombre Muerto · Tope 6 km/h · Freno en Pendiente',
      skillBadge: '🟡 Brazos de Torque con Soldador / Taller',
      summary:
        'Electrifica una carretilla de acero usando la misma batería intercambiable de 48 V, controlador VESC y cerebro de $5 del Kit 01—subiendo 100–150 kg de composta o cosecha por pendientes con lodo sin esfuerzo.',
      partsCostNote: 'Comparte batería y cargador de 48 V con el Kit E-Bike (NO VERIFICADO)',
      commercialNote: 'Carretillas eléctricas comerciales: $1,800–$6,000+',
      safetyHighlight:
        'Dos brazos de torque de acero de 6–8 mm atornillados al eje, palanca hombre muerto, tope 6 km/h adelante / 2.5 km/h reversa y freno mecánico de parqueo.',
      stepsCaption:
        'Brazos de torque atornillados, fusible 60 V+ en ROJO desconectado, palanca hombre muerto y prueba vacía sobre bloques de madera.',
    },
    coldroom: {
      number: 'KIT 02 · CONSERVACIÓN DE ALIMENTOS',
      name: 'Cámara Fría Solar Abierta (Batería Térmica de Bidones de Hielo)',
      tagline: 'Conserva 1–5 Toneladas de Cosecha · Batería Térmica PCM de Agua Salada · Sim 24h/48h',
      skillBadge: '🔴 Técnico HVAC Certificado para Refrigerante',
      summary:
        'Reemplaza más de $3,000 en baterías de litio gigantes por bidones plásticos de grado alimenticio con agua ligeramente salada congelados al mediodía—manteniendo verduras, frutas o lácteos entre 2 °C y 8 °C toda la noche.',
      partsCostNote: '~$90–$180 controlador y sensores base (NO VERIFICADO)',
      commercialNote: 'Cámaras frías solares comerciales: $15,000–$40,000+',
      safetyHighlight:
        'Pestillo obligatorio de apertura interior, toda la electrónica montada FUERA de la caja fría y técnico HVAC certificado para tuberías de refrigerante.',
      stepsCaption:
        '10% de aire en cada bidón, prueba de sondas a 0.0 °C en hielo, canales de aire entre bidones y orden Batería Primero → Solar.',
    },
  },
  fr: {
    agro: {
      number: 'KIT 06 · MODULES AGROÉCOLOGIQUES 6-EN-1 (v1.1.0)',
      name: 'Modules Ouverts d’Agroécologie (6 Outils sur un Cerveau à 5 $)',
      tagline: 'Séchoir Solaire · Pépinière VPD · Compost/Biochar · FluxBox CO₂ · Sylvopastoralisme · Piège IPM Zéro-Pesticide',
      skillBadge: '🟢 Plateforme Modulaire Solaire 12 V (6 Modules)',
      summary:
        'Résout les 6 grands verrous de l’agriculture régénératrice et de l’agroforesterie sur un seul ESP32/Pico 2 à 5 $ : séchoir solaire anti-aflatoxines, brumisation VPD pépinière, compost ASP / biochar Kon-Tiki, chambre CO₂ FluxBox, garde-clôture/abreuvoir sylvopastoral et piège IPM solaire.',
      partsCostNote: '~45–125 $ par module enfichable (NON VÉRIFIÉ)',
      commercialNote: 'Remplace du matériel commercial à 450–25 000 $ (LI-COR, Gallagher, Trapview, Reotemp)',
      safetyHighlight:
        'Fusible 10 A sur ROUGE (+), diodes 1N5408 (bande argent vers +12 V), semences ≤ 38 °C, biochar en extérieur ≥ 10 m et capteur clôture SANS contact (jamais d’électrificateur DIY).',
      stepsCaption:
        'Modules 4–6 : FluxBox CO₂ & infiltration, garde-clôture sans contact et piège IPM sûr pour les pollinisateurs.',
    },
    biohub: {
      number: 'KIT 03 · PREMIER PROJET LE PLUS SÛR',
      name: 'Station Solaire Ouverte Permaculture & Biodiversité',
      tagline: 'Humidité du Sol 12 V · Vanne Goutte-à-Goutte Sûre · Bioacoustique Oiseaux & Pollinisateurs',
      skillBadge: '🟢 Premier Montage 12 V Le Plus Simple',
      summary:
        'Arrose vos planches et forêts-jardins uniquement quand le sol sèche—économisant 40 à 60 % d’eau par rapport aux programmateurs aveugles—tout en mesurant localement le retour des oiseaux et pollinisateurs (2–8 kHz).',
      partsCostNote: '~65–135 $ de pièces locales de base (NON VÉRIFIÉ)',
      commercialNote: 'Stations agricoles LoRaWAN commerciales : 450–1 500 $+ et abonnements cloud',
      safetyHighlight:
        'Uniquement 12 V DC solaire très basse tension ; fusible 5 A sur le fil ROUGE (+), diode 1N4007 sur la vanne et fermeture Normalement Fermée en cas de défaut.',
      stepsCaption:
        'Silicone uniquement en haut de la sonde, trous par le bas, polarité diode 1N4007 et ordre Batterie d’abord → Panneau solaire.',
    },
    water: {
      number: 'KIT 05 · EAU POTABLE PROPRE',
      name: 'Purificateur Solaire Eau de Pluie UV-LED 12 V',
      tagline: '5 µm + Charbon 1 µm · LED UV-C 265–275 nm Sans Mercure · Vanne NF · Fiches EN/ES/FR',
      skillBadge: '🟢 DIY 12 V + 🔴 Test Coliformes Obligatoire',
      summary:
        'Purifie l’eau de pluie de toiture avec un panneau solaire de 20 W—fermant instantanément l’électrovanne Normalement Fermée si la LED UV-C faiblit, si le débit dépasse 2 L/min ou si la turbidité dépasse 1 NTU.',
      partsCostNote: '~165–290 $ de pièces locales génériques (NON VÉRIFIÉ)',
      commercialNote: 'Purificateurs solaires UV commerciaux : 1 200–3 500 $+ et lampes propriétaires',
      safetyHighlight:
        'Ne regardez jamais une LED UV-C allumée, montez le boîtier sec TOUJOURS AU-DESSUS des tuyaux avec boucles d’égouttement et faites TOUJOURS un test Coliformes / E. coli avant de boire.',
      stepsCaption:
        'Ordre exact des filtres & rinçage charbon 10 min, boucles d’égouttement, Batterie d’abord + fusible 10 A + diode 1N4007 et test Coliformes.',
    },
    ebike: {
      number: 'KIT 01 · MOBILITÉ PROPRE',
      name: 'Kit Ouvert de Conversion Vélo Électrique & Solaire 48 V',
      tagline: 'Convertissez N’importe Quel Vélo · Contrôleur VESC · Solaire MPPT Optionnel · Sim 3D',
      skillBadge: '🟡 Appui d’un Vélociste Recommandé',
      summary:
        'Transforme un vélo classique en vélo à assistance électrique réparable (ou tricycle solaire) sans verrouillage constructeur, avec coupures de frein sécurisées et supports 3D paramétriques.',
      partsCostNote: 'Roue moteur, VESC et batterie scellée locaux (NON VÉRIFIÉ)',
      commercialNote: 'Évite les vélos électriques verrouillés à 1 500–4 000 $',
      safetyHighlight:
        'Batterie scellée avec BMS uniquement (jamais de cellules nues), fusible DC ≥ 60 V sur le ROUGE (+), coupures frein NF et premier test roue levée.',
      stepsCaption:
        'Premier succès USB en 10 min, aimant pédalier à 1–2 mm, câblage batterie débranchée et test arrêt frein roue levée.',
    },
    farmcart: {
      number: 'KIT 04 · BATTERIE 48 V PARTAGÉE',
      name: 'Brouette / Chariot Électrique Maraîcher 48 V',
      tagline: 'Brouette Acier Motorisée · Poignée Homme-Mort · Plafond 6 km/h · Frein Anti-Recul',
      skillBadge: '🟡 Bras de Couple chez Soudeur / Vélociste',
      summary:
        'Motorise une brouette acier ou un chariot maraîcher avec exactement la même batterie 48 V interchangeable, contrôleur VESC et cerveau à 5 $ que le Kit 01—pour transporter 100–150 kg de compost ou récolte en pente.',
      partsCostNote: 'Partage batterie et chargeur 48 V avec le Kit E-Bike (NON VÉRIFIÉ)',
      commercialNote: 'Brouettes électriques commerciales : 1 800–6 000 $+',
      safetyHighlight:
        'Deux bras de couple acier 6–8 mm boulonnés des deux côtés, poignée homme-mort, plafond 6 km/h avant / 2,5 km/h arrière et frein de parking mécanique.',
      stepsCaption:
        'Bras de couple boulonnés, fusible 60 V+ sur ROUGE batterie débranchée, levier homme-mort et test à vide sur cales en bois.',
    },
    coldroom: {
      number: 'KIT 02 · CONSERVATION ALIMENTAIRE',
      name: 'Chambre Froide Solaire Ouverte (Batterie Thermique Bidons de Glace)',
      tagline: 'Conserve 1–5 Tonnes de Récolte · Batterie Thermique Eau Salée · Sim 24h/48h',
      skillBadge: '🔴 Frigoriste Qualifié pour Fluide Frigorigène',
      summary:
        'Remplace plus de 3 000 $ de batteries lithium par de simples bidons alimentaires d’eau légèrement salée congelés par le soleil de midi—maintenant légumes, fruits ou produits laitiers à 2–8 °C toute la nuit.',
      partsCostNote: '~90–180 $ cœur contrôleur & sondes (NON VÉRIFIÉ)',
      commercialNote: 'Chambres froides solaires commerciales : 15 000–40 000 $+',
      safetyHighlight:
        'Loquet d’ouverture intérieure obligatoire, toute l’électronique montée À L’EXTÉRIEUR du caisson froid et frigoriste agréé pour le circuit frigorifique.',
      stepsCaption:
        '10 % d’air dans les bidons, test sondes à 0,0 °C dans la glace pilée, couloirs d’air entre bidons et ordre Batterie d’abord → Solaire.',
    },
  },
};

export const PHOTO_PROMPTS_I18N: Record<Lang, string> = {
  en: `I am a complete beginner building an open-source solar/alternative-energy hardware kit and have NOT turned on battery or solar power yet. Please inspect this bright overhead photo of my wiring before I apply power:
1. Are any bare copper wire strands sticking out of terminals where they could short together?
2. Is the main DC safety fuse placed cleanly on the RED (+) battery lead close to the battery?
3. Do all RED (+) and BLACK (-) wires match the + and - markings on the power converter, charge controller, and electronics?
4. Do you see anything loose, backward, missing insulation, or unsafe?
Give me a clear PASS or STOP checklist in plain everyday English.`,
  es: `Soy principiante armando un kit solar/energía alternativa de código abierto y TODAVÍA NO he encendido la batería ni el panel solar. Por favor revisa esta foto clara desde arriba de mi cableado antes de dar energía:
1. ¿Hay hilos de cobre pelados saliendo de algún borne donde puedan hacer cortocircuito?
2. ¿El fusible principal de seguridad DC está colocado limpiamente en el cable ROJO (+) cerca de la batería?
3. ¿Todos los cables ROJOS (+) y NEGROS (-) coinciden con las marcas + y - en el controlador solar, convertidor y electrónica?
4. ¿Ves algo flojo, al revés, sin aislamiento o inseguro?
Dame una lista clara de APROBADO o DETENER en español sencillo.`,
  fr: `Je suis débutant et je monte un kit solaire / énergie alternative open-source sans avoir ENCORE branché la batterie ni le panneau solaire. Merci d’inspecter cette photo lumineuse vue de dessus de mon câblage avant la mise sous tension :
1. Des brins de cuivre dénudés dépassent-ils d’une borne avec un risque de court-circuit ?
2. Le fusible de sécurité DC principal est-il bien placé sur le fil ROUGE (+) au plus près de la batterie ?
3. Tous les fils ROUGES (+) et NOIRS (-) correspondent-ils aux repères + et - du régulateur solaire, convertisseur et électronique ?
4. Voyez-vous quelque chose de desserré, inversé, mal isolé ou dangereux ?
Donnez-moi une check-list claire OK ou STOP en français simple.`,
};

export const UI_STRINGS: Record<Lang, Record<string, string>> = {
  en: {
    'brand.tag': 'MIT Open Kits · Any Country',
    'nav.kits': 'All 6 Kits',
    'nav.flasher': '⚡ Flasher',
    'nav.solar': 'Local Solar',
    'nav.posters': '14 Posters',
    'nav.photolab': 'AI Photo Check',
    'nav.ecosystem': 'GitHub & HF',
    'nav.ngoStore': '💚 NGO & Store',
    'nav.theme': '🌓 Theme',
    'hero.kicker': 'PRACTICAL SOLAR SOLUTIONS · ZERO TECHNICAL SKILLS NEEDED · NO MONTHLY FEES',
    'hero.title': 'Simple Solar Tools for Food, Clean Water, Farms & Mobility — Built for Real Humans.',
    'hero.lead':
      'Stop rain from ruining harvests, turn rainwater into safe drinking water, keep food cold on sunlight, automate a tree nursery or garden, or electrify a bicycle—without expensive brands or monthly subscriptions. Order a pre-programmed ready-to-wire kit (100% of profits fund rural villages) or build free with picture guides.',
    'hero.pill1': '🛠️ Zero Coding or Soldering (Snap-In Clips)',
    'hero.pill2': '📖 Picture Guides & Local Shopping Cards (EN/ES/FR)',
    'hero.pill3': '💚 100% of Kit Profits Fund Rural Villages',
    'hero.pill4': '🆓 Free DIY Plans Forever',
    'hero.cta1': '🎯 Pick Your Goal Below ↓',
    'hero.cta2': '⚡ 1-Click Flash Firmware',
    'hero.cta3': 'View All 14 Picture Guides',
    'hero.zoomHint': '🔍 Tap to zoom',
    'kits.kicker': '6 LIVE OPEN-SOURCE KITS · READY TO SIMULATE, FLASH & BUILD',
    'kits.title': 'Pick Your Kit — Test It Free in Your Browser First',
    'kits.sub':
      'Each kit has its own live physics simulator, full GitHub repo (C++11 firmware, Python telemetry, OpenSCAD CAD, circularity BOM), release binaries, and beginner-friendly shopping guide.',
    'filter.all': 'All 6 Live Kits',
    'filter.easiest': '🟢 Safest 12 V First Builds',
    'filter.mobility': '🚲 Clean Mobility & Hauling',
    'filter.food': '💧 Clean Water & Food',
    'filter.permaculture': '🌱 Permaculture & Biodiversity',
    'card.zoom': '🔍 Zoom Diagram',
    'card.local': 'Local build:',
    'card.commercial': 'vs. commercial:',
    'card.safety': 'Safety guard:',
    'card.sim': 'Launch Simulator →',
    'card.guide': 'Shop Cards & Guide',
    'flasher.kicker': 'ZERO CODING · ZERO IDE · PRE-COMPILED v1.0.0 BINARIES',
    'flasher.title': '⚡ 1-Click Browser Firmware Flasher (ESP32 & Pico 2)',
    'flasher.sub':
      'Skip VS Code, Python, and PlatformIO completely. Plug your $5 ESP32 into desktop Chrome/Edge for 1-click USB flashing via ESP Web Tools—or download the Raspberry Pi Pico 2 (.uf2) file and drag-and-drop it like a USB flash drive!',
    'flasher.btnEsp': '⚡ 1-Click Flash ESP32',
    'flasher.btnPico': '⬇ Pico 2 (.uf2)',
    'flasher.tips':
      'How to flash in 30 seconds: Pico 2 — Hold the white BOOTSEL button while plugging in USB, release, and drag-and-drop the .uf2 file onto the RP2350 drive. ESP32 — Plug into Chrome/Edge with a USB data cable (not charge-only) and click ⚡ 1-Click Flash ESP32. Always unplug USB before wiring battery power.',
    'solar.kicker': 'LIVE GLOBAL SOLAR & WEATHER DATA · POWERED BY OPEN-METEO (FREE, ZERO API KEY)',
    'solar.title': '🌍 Check Your Own Town’s Sunlight & Kit Sizing',
    'solar.sub':
      'Type any town or city on Earth to fetch real 7-day solar irradiance, heat, rainfall, and frost risk—and get instant starting sizes across all 5 kits.',
    'solar.placeholder': 'Enter any city or village (e.g. Nairobi, Oaxaca, Marseille, Jaipur)...',
    'solar.btn': '☀️ Check Local Sunlight',
    'solar.tryLive': 'Try live:',
    'solar.loading': 'Fetching live 7-day sunlight & weather via Open-Meteo…',
    'solar.footnote': 'Source: Live 7-day forecast via open-source Open-Meteo. Starting sizing estimate only (UNVERIFIED — verify worst-month sun in each kit simulator).',
    'posters.kicker': 'ILLUSTRATED INSTRUCTION POSTERS · IKEA / IFIXIT STYLE',
    'posters.title': 'See Every Wire & Safety Step Before Touching a Tool',
    'posters.sub':
      'Switch between all 5 kits to inspect both the 5-Piece Cutaway Overview and the 4-Step Mistake-Proof Assembly Sheet. Click any poster to zoom or print straight to paper.',
    'posters.print': '🖨️ Print This Kit’s Posters',
    'posters.diagA': 'Diagram A · 5-Piece Overview',
    'posters.diagADesc': 'Color-coded plain-English cutaway.',
    'posters.diagB': 'Diagram B · 4-Step Safe Assembly Sheet',
    'posters.fullSize': 'Full Size ↗',
    'beg.kicker': 'DESIGNED FOR COMPLETE NON-ENGINEERS',
    'beg.title': 'One Shared Ecosystem — Learn Once, Build Anything',
    'beg.sub':
      'Most hardware projects assume you already own a workshop and speak engineering acronyms. Every kit here follows the same 4 human-friendly guarantees:',
    'beg.p1Title': 'Same $5 Brain Across All Kits',
    'beg.p1Desc':
      'Every kit runs on an off-the-shelf ESP32 or Raspberry Pi Pico 2—socketed for 2-minute tool-free swaps and ready for no-code USB flashing.',
    'beg.p2Title': '“Show This to the Shopkeeper” Cards',
    'beg.p2Desc':
      'Print or copy exact plain-language clerk scripts grouped by real neighborhood stores (bike shop, solar store, hardware store) with “DO NOT BUY IF…” mistake guards.',
    'beg.p3Title': 'Honest 🟢 / 🟡 / 🔴 Skill Badges',
    'beg.p3Desc':
      'We clearly separate household-tool steps from tasks where you should pay a local bike mechanic, carpenter, or licensed HVAC/electrical pro.',
    'beg.p4Title': 'Circularity & Honest UN SDG Data',
    'beg.p4Desc':
      'Every BOM.csv includes repair, salvage, and end-of-life recycling notes, and every kit logs open sdg-impact-v1 estimates (transparently marked verified: false).',
    'beg.promptTitle': '📸 Universal 30-Second Phone Photo Safety Check (Works for Every Kit!)',
    'beg.promptDesc':
      'Before plugging in ANY battery, snap one bright overhead photo of your open wiring box and paste it with this checklist into Gemini or text it to a local technician to catch stray wire strands, missing fuses, or reversed +/− leads.',
    'beg.promptBtn': '📋 Copy Safety Check Prompt',
    'beg.promptCopied': '✅ Copied! Paste with your wiring photo into Gemini',
    'photo.kicker': '100% PRIVATE · RUNS IN YOUR BROWSER VIA HUGGING FACE TRANSFORMERS.JS (WEBGPU / WASM)',
    'photo.title': '🔬 On-Device Wiring & Plant Photo Pre-Check Lab',
    'photo.sub':
      'Drop or snap a photo of your wiring box or garden leaves/soil. Your photo never leaves your device: Stage 1 checks focus, lighting, and color cues instantly (0 MB), and Stage 2 optionally runs Hugging Face Xenova/clip-vit-base-patch32 right in your browser!',
    'photo.modeWiring': '🔌 Wiring & Hardware Pre-Check',
    'photo.modePlant': '🌿 Permaculture Leaf & Soil Check',
    'photo.upload': '📷 Upload or Snap a Photo',
    'photo.sample': '🧪 Try Sample Kit Poster',
    'photo.runAi': '🤗 Run Private Local AI (Transformers.js)',
    'photo.guard':
      '⚠️ Safety Boundary: Small browser AI models are assistive screening tools only—they cannot certify electrical safety, fuse ratings, or polarity. Always complete the physical tug test and copy the full Safety Prompt above for a human mechanic or full vision-AI check before turning on battery power.',
    'eco.kicker': 'STANDING ON OPEN SHOULDERS · VERIFIED GITHUB & HUGGING FACE STACK',
    'eco.title': '🤗 Open-Source Models, Hardware & Tools We Build Upon',
    'eco.sub':
      'Every model, dataset, controller, and browser flasher below is real, open-source, and directly usable alongside our kits—from Perch 2.0 & BirdSet bioacoustics to Libre Solar MPPTs and Transformers.js edge AI.',
    'eco.howLabel': 'How we use it:',
    'compare.kicker': 'COMPARE KITS & UN SDG ALIGNMENT',
    'compare.title': 'Side-by-Side Kit Comparison & Next Kits Roadmap',
    'store.kicker': 'SOCIAL ENTERPRISE STORE PREVIEW · 100% NET PROCEEDS → 501(c)(3) NGO',
    'store.title': '💚 Future Hardware Store Preview & NGO Mission Funding',
    'store.sub':
      'Every plan stays 100% free MIT forever. For schools, makerspaces, and builders who prefer pre-flashed tested kits, our planned ring-fenced PBC subsidiary (separate from our 501(c)(3) NGO for UBIT & liability protection) will launch Wave 1 low-voltage kits—donating 100% of net profits to fund rural community builds & Coliform water testing.',
    'store.previewNote': 'Pre-launch planning model only (no checkout active until PBC compliance & insurance launch).',
    'store.qtyLabel': 'Units:',
    'store.ctaDesc': 'Interested in funding a fellowship, hosting a pilot co-op workshop, or reviewing our open NGO governance?',
    'store.btnGrant': '📄 Grant & Fellowship Pack ↗',
    'store.btnPlaybook': '🏛️ NGO & Store Playbook ↗',
    'faq.kicker': 'QUESTIONS PEOPLE ACTUALLY ASK',
    'faq.title': 'Frequently Asked Questions',
    'safety.banner':
      '⚠️ Safety & Certification Notice: OpenSourceAlternativeEnergy publishes free, MIT-licensed open plans only—not certified and with no claim of regulatory compliance in any jurisdiction. Always read each repository’s SAFETY.md and obtain a qualified mechanical, electrical, HVAC, or water-lab review before operating hardware. All SDG savings figures are modeled_estimate (verified: false).',
  },
  es: {
    'brand.tag': 'Kits Abiertos MIT · Cualquier País',
    'nav.kits': 'Los 6 Kits',
    'nav.flasher': '⚡ Flashear',
    'nav.solar': 'Sol Local',
    'nav.posters': '14 Pósteres',
    'nav.photolab': 'Foto IA Local',
    'nav.ecosystem': 'GitHub y HF',
    'nav.ngoStore': '💚 ONG y Tienda',
    'nav.theme': '🌓 Tema',
    'hero.kicker': 'SOLUCIONES SOLARES PRÁCTICAS · SIN SER INGENIERO · SIN CUOTAS MENSUALES',
    'hero.title': 'Herramientas Solares Simples Para Alimentos, Agua Segura, Campo y Movilidad.',
    'hero.lead':
      'Evita que la lluvia arruine tus cosechas, limpia agua de lluvia para beber, mantén alimentos fríos con sol, riega tu vivero o electrifica una bici—sin marcas caras ni suscripciones. Pide un kit preprogramado (100% de las utilidades apoya comunidades rurales) o ármalo gratis con pósteres ilustrados.',
    'hero.pill1': '🛠️ Cero Programación ni Soldadura (Clips Rápidos)',
    'hero.pill2': '📖 Pósteres Ilustrados y Tarjetas de Tienda (ES/EN/FR)',
    'hero.pill3': '💚 100% Utilidades Financian Comunidades Rurales',
    'hero.pill4': '🆓 Planos DIY Gratis Para Siempre',
    'hero.cta1': '🎯 Elige Tu Meta Abajo ↓',
    'hero.cta2': '⚡ Flashear Firmware en 1 Clic',
    'hero.cta3': 'Ver los 14 Pósteres',
    'hero.zoomHint': '🔍 Toca para ampliar',
    'kits.kicker': '6 KITS ABIERTOS EN VIVO · LISTOS PARA SIMULAR, FLASHEAR Y ARMAR',
    'kits.title': 'Elige Tu Kit — Pruébalo Gratis Primero en Tu Navegador',
    'kits.sub':
      'Cada kit tiene su simulador físico en vivo, repositorio GitHub completo (firmware C++11, telemetría Python, CAD OpenSCAD, BOM circular), binarios listos y guía de compras para principiantes.',
    'filter.all': 'Los 6 Kits en Vivo',
    'filter.easiest': '🟢 Primeros Kits 12 V Más Seguros',
    'filter.mobility': '🚲 Movilidad y Carga Limpia',
    'filter.food': '💧 Agua Limpia y Alimentos',
    'filter.permaculture': '🌱 Permacultura y Biodiversidad',
    'card.zoom': '🔍 Ampliar Diagrama',
    'card.local': 'Costo local:',
    'card.commercial': 'vs. comercial:',
    'card.safety': 'Seguridad clave:',
    'card.sim': 'Abrir Simulador →',
    'card.guide': 'Tarjetas y Guía',
    'flasher.kicker': 'CERO CÓDIGO · CERO IDE · BINARIOS PRECOMPILADOS v1.0.0',
    'flasher.title': '⚡ Flasheador de Firmware en 1 Clic (ESP32 y Pico 2)',
    'flasher.sub':
      'Olvídate de VS Code, Python o PlatformIO. Conecta tu ESP32 de $5 en Chrome/Edge de escritorio para flashear en 1 clic por USB—o descarga el archivo .uf2 para Raspberry Pi Pico 2 y arrástralo como una memoria USB.',
    'flasher.btnEsp': '⚡ Flashear ESP32 (1 Clic)',
    'flasher.btnPico': '⬇ Pico 2 (.uf2)',
    'flasher.tips':
      'Cómo flashear en 30 segundos: Pico 2 — Mantén pulsado el botón blanco BOOTSEL al conectar USB, suéltalo y arrastra el archivo .uf2 a la unidad RP2350. ESP32 — Conéctalo a Chrome/Edge con un cable USB de datos y haz clic en ⚡ Flashear ESP32. Desconecta siempre el USB antes de cablear la batería.',
    'solar.kicker': 'DATOS SOLARES Y CLIMA GLOBAL EN VIVO · CON OPEN-METEO (GRATIS, SIN CLAVE API)',
    'solar.title': '🌍 Consulta el Sol y Lluvia de Tu Propio Pueblo',
    'solar.sub':
      'Escribe cualquier ciudad o pueblo del mundo para obtener radiación solar, calor, lluvia y heladas de 7 días—con tamaños recomendados al instante para los 5 kits.',
    'solar.placeholder': 'Escribe cualquier ciudad o pueblo (ej. Oaxaca, Nairobi, Bogotá, Jaipur)...',
    'solar.btn': '☀️ Ver Sol Local',
    'solar.tryLive': 'Prueba en vivo:',
    'solar.loading': 'Consultando datos reales de sol y clima vía Open-Meteo…',
    'solar.footnote': 'Fuente: Pronóstico real de 7 días vía Open-Meteo. Estimación inicial orientativa (NO VERIFICADO — verifica el mes con menos sol en cada simulador).',
    'posters.kicker': 'PÓSTERES ILUSTRADOS DE MONTAJE · ESTILO IKEA / IFIXIT',
    'posters.title': 'Mira Cada Cable y Paso de Seguridad Antes de Tocar Una Herramienta',
    'posters.sub':
      'Cambia entre los 5 kits para ver la Vista General de 5 Piezas y la Hoja de Montaje Seguro en 4 Pasos. Haz clic en cualquier póster para ampliarlo o imprimirlo en papel.',
    'posters.print': '🖨️ Imprimir Pósteres de Este Kit',
    'posters.diagA': 'Diagrama A · Vista General de 5 Piezas',
    'posters.diagADesc': 'Esquema claro a color en lenguaje cotidiano.',
    'posters.diagB': 'Diagrama B · Hoja de Montaje Seguro en 4 Pasos',
    'posters.fullSize': 'Tamaño Completo ↗',
    'beg.kicker': 'DISEÑADO PARA PERSONAS SIN FORMACIÓN EN INGENIERÍA',
    'beg.title': 'Un Solo Ecosistema Compartido — Aprende Una Vez, Construye Cualquier Kit',
    'beg.sub':
      'Casi todos los proyectos suponen que ya tienes taller y dominas siglas técnicas. Cada kit aquí cumple las mismas 4 garantías humanas:',
    'beg.p1Title': 'El Mismo Cerebro de $5 en Todos los Kits',
    'beg.p1Desc':
      'Todos usan un ESP32 o Raspberry Pi Pico 2 común—en zócalo para cambiar en 2 minutos sin herramientas y listo para flashear por USB sin programar.',
    'beg.p2Title': 'Tarjetas “Muéstrale Esto al Vendedor”',
    'beg.p2Desc':
      'Imprime o copia notas claras por tienda real (bicicletería, tienda solar, ferretería) con alertas de “NO COMPRAR SI…” para evitar errores.',
    'beg.p3Title': 'Etiquetas Honestas 🟢 / 🟡 / 🔴',
    'beg.p3Desc':
      'Separamos claramente los pasos con herramientas caseras de las tareas donde conviene pagar a un mecánico de bicis, soldador o técnico HVAC certificado.',
    'beg.p4Title': 'Circularidad y Datos ODS Honestos',
    'beg.p4Desc':
      'Cada BOM.csv incluye reparación, piezas reciclables y fin de vida útil, y cada kit registra estimaciones abiertas sdg-impact-v1 (marcadas verified: false).',
    'beg.promptTitle': '📸 Revisión de Seguridad por Foto en 30 Segundos (¡Para Todos los Kits!)',
    'beg.promptDesc':
      'Antes de conectar CUALQUIER batería, toma una foto luminosa desde arriba de tu caja abierta y pégala con este texto en Gemini o envíala a un técnico local para detectar hilos sueltos, fusibles faltantes o cables +/− invertidos.',
    'beg.promptBtn': '📋 Copiar Prompt de Seguridad',
    'beg.promptCopied': '✅ ¡Copiado! Pégalo con tu foto en Gemini o WhatsApp',
    'photo.kicker': '100% PRIVADO · CORRE EN TU NAVEGADOR CON HUGGING FACE TRANSFORMERS.JS (WEBGPU / WASM)',
    'photo.title': '🔬 Laboratorio Local de Revisión de Fotos (Cableado y Plantas)',
    'photo.sub':
      'Sube o toma una foto de tu caja de cables o de hojas/suelo. Tu foto nunca sale de tu dispositivo: la Etapa 1 revisa enfoque y luz al instante (0 MB) y la Etapa 2 ejecuta opcionalmente CLIP en tu propio navegador.',
    'photo.modeWiring': '🔌 Revisión de Cableado y Hardware',
    'photo.modePlant': '🌿 Revisión de Hojas y Suelo',
    'photo.upload': '📷 Subir o Tomar Foto',
    'photo.sample': '🧪 Probar con Póster de Ejemplo',
    'photo.runAi': '🤗 Ejecutar IA Local Privada (Transformers.js)',
    'photo.guard':
      '⚠️ Límite de Seguridad: Los modelos locales pequeños son solo ayuda preliminar—NO certifican seguridad eléctrica ni polaridad. Haz siempre la prueba física de tirón y usa el Prompt de Seguridad arriba con un técnico antes de encender la batería.',
    'eco.kicker': 'SOBRE HOMBROS ABIERTOS · ECOSISTEMA VERIFICADO DE GITHUB Y HUGGING FACE',
    'eco.title': '🤗 Modelos, Hardware y Herramientas Open-Source Que Aprovechamos',
    'eco.sub':
      'Cada modelo, conjunto de datos, controlador y flasheador web debajo es real, abierto y utilizable directamente con nuestros kits—desde Perch 2.0 y BirdSet hasta Libre Solar y Transformers.js.',
    'eco.howLabel': 'Cómo lo usamos:',
    'compare.kicker': 'COMPARA KITS Y ALINEACIÓN CON LOS ODS DE LA ONU',
    'compare.title': 'Comparación Lado a Lado y Hoja de Ruta de Próximos Kits',
    'store.kicker': 'VISTA PREVIA DE TIENDA SOCIAL · 100% UTILIDADES NETAS → ONG 501(c)(3)',
    'store.title': '💚 Vista Previa de la Tienda de Kits y Financiamiento de la ONG',
    'store.sub':
      'Todos los planos seguirán siendo 100% gratuitos MIT para siempre. Para escuelas, talleres y personas que prefieran kits pre-flasheados y probados, nuestra subsidiaria PBC separada (protegiendo a la ONG ante UBIT y responsabilidad) lanzará kits de bajo voltaje Fase 1—donando el 100% de las utilidades netas a proyectos rurales y pruebas de agua.',
    'store.previewNote': 'Modelo de planeación previo al lanzamiento (sin ventas activas hasta completar seguros y cumplimiento).',
    'store.qtyLabel': 'Unidades:',
    'store.ctaDesc': '¿Te interesa apoyar una beca/subvención, organizar un taller piloto o revisar nuestra gobernanza abierta?',
    'store.btnGrant': '📄 Paquete de Becas y Subvenciones ↗',
    'store.btnPlaybook': '🏛️ Plan de ONG y Tienda ↗',
    'faq.kicker': 'PREGUNTAS REALES DE PRINCIPIANTES',
    'faq.title': 'Preguntas Frecuentes',
    'safety.banner':
      '⚠️ Aviso de Seguridad y Certificación: OpenSourceAlternativeEnergy publica solo planos abiertos bajo licencia MIT—NO certificados y sin garantía regulatoria. Lee siempre el SAFETY.md de cada repositorio y consulta a un técnico calificado o laboratorio de agua antes de operar. Todas las cifras ODS son modeled_estimate (verified: false).',
  },
  fr: {
    'brand.tag': 'Kits Ouverts MIT · Tout Pays',
    'nav.kits': 'Les 6 Kits',
    'nav.flasher': '⚡ Flash',
    'nav.solar': 'Soleil Local',
    'nav.posters': '14 Posters',
    'nav.photolab': 'Photo IA Locale',
    'nav.ecosystem': 'GitHub & HF',
    'nav.ngoStore': '💚 ONG & Boutique',
    'nav.theme': '🌓 Thème',
    'hero.kicker': 'SOLUTIONS SOLAIRES SIMPLES · SANS COMPÉTENCE TECHNIQUE · ZÉRO ABONNEMENT',
    'hero.title': 'Des Outils Solaires Simples Pour Récoltes, Eau Potable, Fermes & Mobilité.',
    'hero.lead':
      'Protégez vos récoltes de la pluie, purifiez l’eau de pluie, gardez vos aliments au frais au solaire, arrosez une pépinière ou électrifiez un vélo—sans marque verrouillée ni abonnement. Commandez un kit préprogrammé (100 % des bénéfices financent des villages ruraux) ou construisez gratuitement grâce aux posters illustrés.',
    'hero.pill1': '🛠️ Zéro Code ni Soudure (Clips Rapides)',
    'hero.pill2': '📖 Posters Illustrés & Fiches Magasin (FR/EN/ES)',
    'hero.pill3': '💚 100 % des Bénéfices Financent des Villages',
    'hero.pill4': '🆓 Plans DIY Gratuits Pour Toujours',
    'hero.cta1': '🎯 Choisissez Votre Objectif ↓',
    'hero.cta2': '⚡ Flasher le Firmware (1 Clic)',
    'hero.cta3': 'Voir les 14 Posters',
    'hero.zoomHint': '🔍 Toucher pour agrandir',
    'kits.kicker': '6 KITS OPEN-SOURCE EN LIGNE · PRÊTS À SIMULER, FLASHER & MONTER',
    'kits.title': 'Choisissez Votre Kit — Testez-le Gratuitement Dans Votre Navigateur',
    'kits.sub':
      'Chaque kit inclut son simulateur physique, son dépôt GitHub complet (firmware C++11, télémétrie Python, CAO OpenSCAD, nomenclature circulaire), ses binaires et un guide d’achat débutant.',
    'filter.all': 'Les 6 Kits en Ligne',
    'filter.easiest': '🟢 Premiers Kits 12 V Les Plus Sûrs',
    'filter.mobility': '🚲 Mobilité & Transport Propre',
    'filter.food': '💧 Eau Propre & Alimentation',
    'filter.permaculture': '🌱 Permaculture & Biodiversité',
    'card.zoom': '🔍 Agrandir le Schéma',
    'card.local': 'Coût local :',
    'card.commercial': 'vs. commercial :',
    'card.safety': 'Sécurité clé :',
    'card.sim': 'Lancer le Simulateur →',
    'card.guide': 'Fiches & Guide',
    'flasher.kicker': 'ZÉRO CODE · ZÉRO IDE · BINAIRES PRÉCOMPILÉS v1.0.0',
    'flasher.title': '⚡ Flasheur de Firmware en 1 Clic (ESP32 & Pico 2)',
    'flasher.sub':
      'Oubliez VS Code, Python et PlatformIO. Branchez votre ESP32 à 5 $ sur Chrome/Edge pour un flash USB en 1 clic—ou téléchargez le fichier .uf2 du Raspberry Pi Pico 2 et glissez-le comme sur une clé USB.',
    'flasher.btnEsp': '⚡ Flasher ESP32 (1 Clic)',
    'flasher.btnPico': '⬇ Pico 2 (.uf2)',
    'flasher.tips':
      'Flasher en 30 secondes : Pico 2 — Maintenez le bouton blanc BOOTSEL en branchant l’USB, relâchez et glissez le fichier .uf2 sur le lecteur RP2350. ESP32 — Branchez sur Chrome/Edge avec un câble USB de données puis cliquez sur ⚡ Flasher ESP32. Débranchez toujours l’USB avant de câbler la batterie.',
    'solar.kicker': 'DONNÉES SOLAIRES & MÉTÉO MONDIALES EN DIRECT · VIA OPEN-METEO (GRATUIT)',
    'solar.title': '🌍 Vérifiez l’Ensoleillement & la Pluie de Votre Commune',
    'solar.sub':
      'Saisissez n’importe quelle ville ou village sur Terre pour obtenir 7 jours de rayonnement solaire, chaleur, pluie et gel—avec un dimensionnement immédiat pour les 5 kits.',
    'solar.placeholder': 'Entrez une ville ou un village (ex. Marseille, Dakar, Oaxaca, Nairobi)...',
    'solar.btn': '☀️ Vérifier le Soleil Local',
    'solar.tryLive': 'Essayer en direct :',
    'solar.loading': 'Chargement des données solaires & météo Open-Meteo…',
    'solar.footnote': 'Source : Prévisions 7 jours via Open-Meteo. Estimation de départ uniquement (NON VÉRIFIÉ — vérifiez le pire mois d’hiver dans chaque simulateur).',
    'posters.kicker': 'POSTERS ILLUSTRÉS DE MONTAGE · STYLE IKEA / IFIXIT',
    'posters.title': 'Voyez Chaque Fil & Étape de Sécurité Avant de Toucher un Outil',
    'posters.sub':
      'Basculez entre les 5 kits pour inspecter la Vue d’Ensemble en 5 Pièces et la Fiche de Montage Sûr en 4 Étapes. Cliquez pour zoomer ou imprimer sur papier.',
    'posters.print': '🖨️ Imprimer les Posters de Ce Kit',
    'posters.diagA': 'Schéma A · Vue d’Ensemble en 5 Pièces',
    'posters.diagADesc': 'Schéma clair en couleurs et langage simple.',
    'posters.diagB': 'Schéma B · Fiche de Montage Sûr en 4 Étapes',
    'posters.fullSize': 'Plein Écran ↗',
    'beg.kicker': 'CONÇU POUR LES NON-INGÉNIEURS',
    'beg.title': 'Un Seul Écosystème Partagé — Apprenez Une Fois, Construisez Tout',
    'beg.sub':
      'La plupart des projets supposent un atelier complet et un jargon d’ingénieur. Chaque kit ici respecte les 4 mêmes garanties humaines :',
    'beg.p1Title': 'Le Même Cerveau à 5 $ Partout',
    'beg.p1Desc':
      'Chaque kit tourne sur un ESP32 ou Raspberry Pi Pico 2 standard—sur connecteur pour un échange en 2 minutes et flashable en USB sans coder.',
    'beg.p2Title': 'Fiches « Montrez Ceci au Vendeur »',
    'beg.p2Desc':
      'Imprimez ou copiez des listes simples par vrai magasin local (vélociste, boutique solaire, quincaillerie) avec des garde-fous « NE PAS ACHETER SI… ».',
    'beg.p3Title': 'Badges Honnêtes 🟢 / 🟡 / 🔴',
    'beg.p3Desc':
      'Nous séparons clairement les étapes faisables avec des outils courants des tâches à confier à un vélociste, soudeur ou frigoriste qualifié.',
    'beg.p4Title': 'Circularité & Données ODD Honnêtes',
    'beg.p4Desc':
      'Chaque BOM.csv documente réparation, récupération et recyclage, et chaque kit exporte des estimations ouvertes sdg-impact-v1 (marquées verified: false).',
    'beg.promptTitle': '📸 Contrôle Sécurité Photo en 30 Secondes (Pour Tous les Kits !)',
    'beg.promptDesc':
      'Avant de brancher TOUTE batterie, prenez une photo lumineuse par-dessus de votre boîtier ouvert et collez-la avec cette check-list dans Gemini ou envoyez-la à un technicien local.',
    'beg.promptBtn': '📋 Copier le Prompt Sécurité',
    'beg.promptCopied': '✅ Copié ! Collez-le avec votre photo dans Gemini',
    'photo.kicker': '100 % PRIVÉ · EXÉCUTÉ DANS VOTRE NAVIGATEUR VIA HUGGING FACE TRANSFORMERS.JS',
    'photo.title': '🔬 Laboratoire Local d’Inspection Photo (Câblage & Plantes)',
    'photo.sub':
      'Déposez ou prenez une photo de votre câblage ou de feuilles/sol. Votre photo ne quitte jamais votre appareil : l’Étape 1 vérifie netteté et lumière instantanément (0 Mo) et l’Étape 2 exécute en option CLIP en local.',
    'photo.modeWiring': '🔌 Contrôle Câblage & Matériel',
    'photo.modePlant': '🌿 Contrôle Feuilles & Sol',
    'photo.upload': '📷 Choisir ou Prendre une Photo',
    'photo.sample': '🧪 Essayer un Poster Exemple',
    'photo.runAi': '🤗 Lancer l’IA Locale Privée (Transformers.js)',
    'photo.guard':
      '⚠️ Limite de Sécurité : Les petits modèles locaux sont uniquement des outils d’aide—ils ne certifient ni sécurité électrique ni polarité. Faites toujours le test mécanique et utilisez le Prompt Sécurité ci-dessus avec un pro avant la mise sous tension.',
    'eco.kicker': 'SUR DES ÉPAULES OUVERTES · ÉCOSYSTÈME VÉRIFIÉ GITHUB & HUGGING FACE',
    'eco.title': '🤗 Modèles, Matériel & Outils Open-Source Utilisés',
    'eco.sub':
      'Chaque modèle, jeu de données, contrôleur et flasheur ci-dessous est réel, open-source et utilisable directement avec nos kits—de Perch 2.0 & BirdSet à Libre Solar et Transformers.js.',
    'eco.howLabel': 'Notre usage :',
    'compare.kicker': 'COMPARER LES KITS & ALIGNEMENT ODD ONU',
    'compare.title': 'Comparaison Côte à Côte & Feuille de Route des Prochains Kits',
    'store.kicker': 'APERÇU BOUTIQUE SOCIALE · 100 % BÉNÉFICES NETS → ONG 501(c)(3)',
    'store.title': '💚 Aperçu de la Future Boutique de Kits & Financement de l’ONG',
    'store.sub':
      'Tous les plans restent 100 % gratuits MIT à vie. Pour les écoles, fablabs et particuliers souhaitant des kits pré-flashés et testés, notre filiale PBC dédiée (séparée de l’ONG pour protéger son statut fiscal et sa responsabilité) lancera des kits basse tension Vague 1—reversant 100 % des bénéfices nets aux ateliers ruraux et tests d’eau.',
    'store.previewNote': 'Modèle de planification pré-lancement uniquement (aucune commande active avant conformité & assurance PBC).',
    'store.qtyLabel': 'Unités :',
    'store.ctaDesc': 'Intéressé par une bourse/subvention, un atelier pilote ou notre gouvernance ouverte ?',
    'store.btnGrant': '📄 Dossier Bourses & Subventions ↗',
    'store.btnPlaybook': '🏛️ Plan ONG & Boutique ↗',
    'faq.kicker': 'QUESTIONS FRÉQUENTES DES DÉBUTANTS',
    'faq.title': 'Questions Fréquentes',
    'safety.banner':
      '⚠️ Avis Sécurité & Certification : OpenSourceAlternativeEnergy publie uniquement des plans libres MIT—NON certifiés et sans garantie réglementaire. Lisez toujours le SAFETY.md de chaque dépôt et faites valider par un technicien qualifié ou laboratoire d’eau avant usage. Les chiffres ODD sont modeled_estimate (verified: false).',
  },
};

export function resolveInitialLang(search = '', stored: string | null = null, navLang = 'en'): Lang {
  const params = new URLSearchParams(search);
  const q = params.get('lang')?.toLowerCase();
  if (q === 'en' || q === 'es' || q === 'fr') return q;
  if (stored === 'en' || stored === 'es' || stored === 'fr') return stored;
  const base = navLang.toLowerCase().slice(0, 2);
  if (base === 'es' || base === 'fr') return base;
  return 'en';
}

export function t(lang: Lang, key: string): string {
  return UI_STRINGS[lang][key] ?? UI_STRINGS.en[key] ?? key;
}

export function localizeKit(kit: KitEntry, lang: Lang): KitEntry {
  if (lang === 'en') return kit;
  const ov = KIT_TRANSLATIONS[lang][kit.id];
  return ov ? { ...kit, ...ov } : kit;
}
