// SPDX-License-Identifier: MIT
// Outcome-First Customer Goal Matcher & Plain-English Solution Copy (EN / ES / FR).
// Designed so non-technical visitors immediately see THEIR goal and outcome first,
// while technical specs remain neatly accessible one click away.

export type CustomerGoalId =
  | 'dry_harvests'
  | 'clean_water'
  | 'cold_storage'
  | 'trees_garden'
  | 'electric_mobility'
  | 'soil_livestock_pests'
  | 'school_coop'
  | 'fund_village';

export type SolutionLang = 'en' | 'es' | 'fr';

export interface CustomerGoal {
  id: CustomerGoalId;
  emoji: string;
  label: Record<SolutionLang, string>;
  headline: Record<SolutionLang, string>;
  problemSolved: Record<SolutionLang, string>;
  easyPromise: Record<SolutionLang, string>;
  whoItsFor: Record<SolutionLang, string>;
  recommendedSku: string;
  startingPriceUsd: number;
  simUrl: string;
  shopCategory: 'all' | 'food_harvest' | 'water_garden' | 'farm_pasture' | 'guides_schools';
  primaryCtaUrl: string;
  primaryCtaLabel: Record<SolutionLang, string>;
}

export const CUSTOMER_GOALS: readonly CustomerGoal[] = [
  {
    id: 'dry_harvests',
    emoji: '☕',
    label: {
      en: 'Dry Harvests & Save Seeds',
      es: 'Secar Cosechas y Semillas',
      fr: 'Sécher Récoltes & Graines',
    },
    headline: {
      en: 'Stop rain and mold from ruining your coffee, cacao, fruit, herbs, or heirloom seeds.',
      es: 'Evita que la lluvia y el moho arruinen tu café, cacao, fruta, hierbas o semillas.',
      fr: 'Empêchez la pluie et la moisissure de gâcher café, cacao, fruits, herbes ou semences.',
    },
    problemSolved: {
      en: 'Automatically controls airflow and closes the night vent so dew never re-wets your harvest, while staying gentle enough (≤38 °C) to keep seeds alive.',
      es: 'Controla el aire automáticamente y cierra la compuerta de noche para que el rocío no moje tu cosecha, protegiendo las semillas (≤38 °C).',
      fr: 'Régule l’air automatiquement et ferme le volet la nuit contre la rosée, tout en protégeant la germination des graines (≤38 °C).',
    },
    easyPromise: {
      en: 'Arrives pre-programmed · Snap-in lever wire clips (zero soldering) · Works off-grid on a small solar panel',
      es: 'Llega preprogramado · Conectores rápidos sin soldar · Funciona 100% con un panel solar pequeño',
      fr: 'Livré préprogrammé · Borniers à levier sans soudure · Fonctionne sur un petit panneau solaire',
    },
    whoItsFor: {
      en: 'Coffee & cacao growers, market farmers, herbalists, homesteaders & seed banks',
      es: 'Productores de café/cacao, agricultores, herbolarios y bancos de semillas',
      fr: 'Producteurs de café/cacao, maraîchers, herboristes et banques de semences',
    },
    recommendedSku: 'OSAE-AGRO-M1',
    startingPriceUsd: 89,
    simUrl: 'https://open-agroecology-modules.yamesai.workers.dev/',
    shopCategory: 'food_harvest',
    primaryCtaUrl: './shop?goal=food_harvest',
    primaryCtaLabel: {
      en: 'See Solar Dryer Kit ($89) →',
      es: 'Ver Kit Secador Solar ($89) →',
      fr: 'Voir le Kit Séchoir Solaire (89 $) →',
    },
  },
  {
    id: 'clean_water',
    emoji: '💧',
    label: {
      en: 'Safe Drinking Rainwater',
      es: 'Agua de Lluvia Segura',
      fr: 'Eau de Pluie Potable',
    },
    headline: {
      en: 'Turn roof rainwater into clean water during droughts or grid outages—with built-in safety shutoff.',
      es: 'Convierte agua de lluvia en agua segura durante sequías o apagones—con cierre automático de seguridad.',
      fr: 'Transformez l’eau de pluie en eau propre lors de coupures—avec arrêt automatique de sécurité.',
    },
    problemSolved: {
      en: 'Watches the UV light and water speed continuously: if the light dims or water runs too fast, the valve shuts off automatically. Includes 2 water-safety test vials.',
      es: 'Vigila la luz UV y la velocidad del agua: si algo falla, cierra la válvula automáticamente. Incluye 2 pruebas de seguridad de agua.',
      fr: 'Surveille la lampe UV et le débit : au moindre souci, la vanne se ferme automatiquement. Inclut 2 tests de potabilité.',
    },
    easyPromise: {
      en: 'Runs on safe 12 V solar power · No mercury bulbs · Includes picture hardware shopping cards',
      es: 'Funciona con 12 V seguros · Sin mercurio · Incluye tarjetas ilustradas para tu ferretería local',
      fr: '12 V solaire sûr · Sans mercure · Inclut des fiches illustrées pour la quincaillerie locale',
    },
    whoItsFor: {
      en: 'Off-grid homes, rural water committees, farms & storm-resilience preparedness',
      es: 'Hogares sin red, juntas de agua rurales, fincas y resiliencia ante tormentas',
      fr: 'Maisons autonomes, comités d’eau ruraux, fermes et résilience climatique',
    },
    recommendedSku: 'OSAE-WATER-05',
    startingPriceUsd: 119,
    simUrl: 'https://open-solar-rainwater-purifier-kit.yamesai.workers.dev/',
    shopCategory: 'water_garden',
    primaryCtaUrl: './shop?goal=water_garden',
    primaryCtaLabel: {
      en: 'See Rainwater Safety Kit ($119) →',
      es: 'Ver Kit de Agua Segura ($119) →',
      fr: 'Voir le Kit Eau Propre (119 $) →',
    },
  },
  {
    id: 'cold_storage',
    emoji: '❄️',
    label: {
      en: 'Keep Food & Milk Cold on Sun',
      es: 'Refrigeración Solar Económica',
      fr: 'Chambre Froide Solaire',
    },
    headline: {
      en: 'Keep fresh vegetables, milk, or harvests cool for days on sunlight—without expensive lithium batteries.',
      es: 'Mantén verduras, leche o cosechas frías por días con sol—sin costosas baterías de litio.',
      fr: 'Gardez légumes, lait ou récoltes au frais plusieurs jours au solaire—sans batterie lithium coûteuse.',
    },
    problemSolved: {
      en: 'Turns an ordinary used chest freezer + salt-water ice jugs into a thermal solar fridge that stores cold all day and protects the compressor automatically.',
      es: 'Convierte un congelador usado y garrafones de agua con sal en una cámara fría solar que protege el compresor automáticamente.',
      fr: 'Transforme un congélateur d’occasion et des bidons d’eau salée en chambre froide solaire fiable.',
    },
    easyPromise: {
      en: 'Saves thousands vs. commercial cold rooms · Arrives pre-programmed · Picture wiring guide included',
      es: 'Ahorra miles frente a cámaras comerciales · Llega preprogramado · Guía ilustrada incluida',
      fr: 'Économise des milliers d’euros · Préprogrammé · Notice illustrée pas à pas incluse',
    },
    whoItsFor: {
      en: 'Smallholder market growers, dairy co-ops, off-grid cabins & village food hubs',
      es: 'Productores de lácteos y verduras, cooperativas y cabañas fuera de red',
      fr: 'Producteurs laitiers, maraîchers, coopératives et sites isolés',
    },
    recommendedSku: 'OSAE-COLDROOM-02',
    startingPriceUsd: 79,
    simUrl: 'https://open-solar-coldroom-kit.yamesai.workers.dev/',
    shopCategory: 'food_harvest',
    primaryCtaUrl: './shop?goal=food_harvest',
    primaryCtaLabel: {
      en: 'See Solar Cold Room Kit ($79) →',
      es: 'Ver Kit Cámara Fría ($79) →',
      fr: 'Voir le Kit Chambre Froide (79 $) →',
    },
  },
  {
    id: 'trees_garden',
    emoji: '🌳',
    label: {
      en: 'Automate Nurseries & Gardens',
      es: 'Riego Inteligente y Viveros',
      fr: 'Pépinières & Jardins Autonomes',
    },
    headline: {
      en: 'Keep tree seedlings and garden beds thriving automatically while using 50–75% less water.',
      es: 'Mantén viveros de árboles y huertos sanos automáticamente usando 50–75% menos agua.',
      fr: 'Gardez vos jeunes arbres et potagers en pleine forme avec 50 à 75 % d’eau en moins.',
    },
    problemSolved: {
      en: 'Waters or mists only when the air or soil truly needs it, never wastes water at night, and even listens for birds and pollinators in your garden.',
      es: 'Riega o nebuliza solo cuando el suelo o aire lo necesita, ahorra agua de noche y registra aves y polinizadores.',
      fr: 'Arrose ou brumise uniquement selon le besoin réel de l’air ou du sol, et suit la biodiversité du jardin.',
    },
    easyPromise: {
      en: 'Safest 12 V beginner build · Takes ~1 hour with basic hand tools · Zero monthly app fees',
      es: 'El kit 12 V más seguro para empezar · ~1 hora con herramientas básicas · Cero suscripciones',
      fr: 'Le kit 12 V le plus sûr pour débuter · ~1 h avec outils simples · Zéro abonnement',
    },
    whoItsFor: {
      en: 'Tree nurseries, reforestation groups, permaculture gardens & backyard growers',
      es: 'Viveros forestales, reforestación, huertos de permacultura y jardineros',
      fr: 'Pépinières agroforestières, jardins en permaculture et particuliers',
    },
    recommendedSku: 'OSAE-BIOHUB-03',
    startingPriceUsd: 89,
    simUrl: 'https://open-permaculture-biohub-kit.yamesai.workers.dev/',
    shopCategory: 'water_garden',
    primaryCtaUrl: './shop?goal=water_garden',
    primaryCtaLabel: {
      en: 'See Garden & Nursery Kits ($89–$109) →',
      es: 'Ver Kits de Huerto y Vivero ($89–$109) →',
      fr: 'Voir les Kits Jardin & Pépinière (89–109 $) →',
    },
  },
  {
    id: 'electric_mobility',
    emoji: '🚲',
    label: {
      en: 'Electric Bike or Farm Cart',
      es: 'Bici o Carretilla Eléctrica',
      fr: 'Vélo ou Brouette Électrique',
    },
    headline: {
      en: 'Turn an everyday bicycle into an electric commuter—or power a heavy farm cart uphill without gas.',
      es: 'Convierte una bicicleta común en eléctrica—o mueve 150 kg en cuesta sin gasolina.',
      fr: 'Convertissez un vélo ordinaire en vélo électrique—ou transportez 150 kg en côte sans essence.',
    },
    problemSolved: {
      en: 'Uses standard parts from any neighborhood bike shop so you are never trapped by locked brand batteries—and both builds share the exact same swappable battery.',
      es: 'Usa piezas estándar de cualquier tienda de bicis para nunca depender de marcas cerradas—y ambos comparten la misma batería.',
      fr: 'Utilise des pièces standard réparables partout, avec une batterie partagée entre vélo et brouette.',
    },
    easyPromise: {
      en: 'Clear "Ask Your Bike Mechanic" cards for wheel & weld steps · Free step-by-step posters & simulator',
      es: 'Tarjetas claras para tu mecánico local en los pasos pesados · Pósteres y simulador gratis',
      fr: 'Fiches claires pour votre vélociste local · Posters illustrés et simulateur gratuits',
    },
    whoItsFor: {
      en: 'Everyday commuters, market gardeners, homesteaders & community bike workshops',
      es: 'Ciclistas diarios, agricultores, familias rurales y talleres comunitarios',
      fr: 'Cyclistes quotidiens, maraîchers, écolieux et ateliers vélo',
    },
    recommendedSku: 'OSAE-BRAIN-01',
    startingPriceUsd: 59,
    simUrl: 'https://open-ebike-kit.yamesai.workers.dev/',
    shopCategory: 'guides_schools',
    primaryCtaUrl: './shop?goal=guides_schools',
    primaryCtaLabel: {
      en: 'See Starter Controller & Posters ($29–$59) →',
      es: 'Ver Controlador Base y Pósteres ($29–$59) →',
      fr: 'Voir le Kit de Base & Posters (29–59 $) →',
    },
  },
  {
    id: 'soil_livestock_pests',
    emoji: '🐄',
    label: {
      en: 'Soil, Livestock & Zero-Spray Pests',
      es: 'Suelo, Ganado y Control Sin Tóxicos',
      fr: 'Sol, Élevage & Zéro Pesticide',
    },
    headline: {
      en: 'Make rich compost & biochar, watch pasture water troughs from afar, and spot orchard pests without pesticides.',
      es: 'Produce composta y biocarbón, vigila cercas y bebederos a distancia, y detecta plagas sin pesticidas.',
      fr: 'Produisez compost et biochar, surveillez abreuvoirs et clôtures, et détectez les ravageurs sans pesticide.',
    },
    problemSolved: {
      en: 'Replaces $900–$15,000 subscription farm gadgets with simple solar tools you own outright—protecting bees, livestock, and soil health.',
      es: 'Reemplaza equipos agrícolas con suscripción de $900–$15,000 por herramientas solares propias sin cuotas mensuales.',
      fr: 'Remplace des capteurs agricoles à abonnement (900–15 000 $) par des outils solaires sans aucun frais mensuel.',
    },
    easyPromise: {
      en: 'Zero monthly fees · Safe non-contact fence sensing · Pollinator-safe pest camera (no UV bug-zapping)',
      es: 'Cero pagos mensuales · Monitor de cerca sin contacto · Cámara segura para abejas',
      fr: 'Zéro abonnement · Capteur de clôture sans contact · Piège photo respectueux des abeilles',
    },
    whoItsFor: {
      en: 'Rotational graziers, orchard growers, market farms & soil-health practitioners',
      es: 'Ganaderos regenerativos, huertos frutales y fincas orgánicas',
      fr: 'Éleveurs en sylvopastoralisme, vergers bio et fermes régénératives',
    },
    recommendedSku: 'OSAE-AGRO-M5',
    startingPriceUsd: 85,
    simUrl: 'https://open-agroecology-modules.yamesai.workers.dev/',
    shopCategory: 'farm_pasture',
    primaryCtaUrl: './shop?goal=farm_pasture',
    primaryCtaLabel: {
      en: 'See Farm, Soil & Livestock Kits ($85–$129) →',
      es: 'Ver Kits de Suelo y Ganado ($85–$129) →',
      fr: 'Voir les Kits Sol & Élevage (85–129 $) →',
    },
  },
  {
    id: 'school_coop',
    emoji: '🏫',
    label: {
      en: 'Teach Students / Equip a School',
      es: 'Enseñar en Escuela o Taller',
      fr: 'Équiper une École / Atelier',
    },
    headline: {
      en: 'Everything needed to run a hands-on solar & regenerative farming workshop for 10–25 students.',
      es: 'Todo lo necesario para dar un taller práctico de energía solar y agricultura regenerativa para 10–25 estudiantes.',
      fr: 'Tout le nécessaire pour animer un atelier pratique solaire et agroécologie pour 10 à 25 élèves.',
    },
    problemSolved: {
      en: 'Skip ordering 60 parts from 6 different stores: one ready-to-teach workshop box includes 3 pre-programmed controllers, all 6 farm modules, 14 waterproof wall posters, and a printable facilitator guide.',
      es: 'Evita pedir 60 piezas en 6 tiendas: una sola caja lista para clase incluye 3 controladores, los 6 módulos, 14 pósteres impermeables y guía docente.',
      fr: 'Un coffret complet clé en main : 3 contrôleurs préprogrammés, les 6 modules agricoles, 14 posters plastifiés et guide animateur.',
    },
    easyPromise: {
      en: 'Printable PDF Purchase Order quotes · Zero soldering · ~$190/box funds rural community builds',
      es: 'Cotización PO imprimible en PDF · Sin soldadura · ~$190 por caja financia proyectos rurales',
      fr: 'Devis PO imprimable en PDF · Sans soudure · ~190 $/coffret finance des villages ruraux',
    },
    whoItsFor: {
      en: 'Permaculture courses (PDC), high schools, universities, makerspaces & co-ops',
      es: 'Cursos de permacultura (PDC), preparatorias, universidades y cooperativas',
      fr: 'Formations permaculture, lycées agricoles, universités et fablabs',
    },
    recommendedSku: 'OSAE-COOP-6IN1',
    startingPriceUsd: 495,
    simUrl: 'https://open-agroecology-modules.yamesai.workers.dev/',
    shopCategory: 'guides_schools',
    primaryCtaUrl: './shop?goal=guides_schools',
    primaryCtaLabel: {
      en: 'See 6-in-1 School Workshop Box ($495) →',
      es: 'Ver Caja Escolar 6-en-1 ($495) →',
      fr: 'Voir le Coffret École 6-en-1 (495 $) →',
    },
  },
  {
    id: 'fund_village',
    emoji: '🌍',
    label: {
      en: 'Sponsor or Bring Kits to a Village',
      es: 'Apoyar o Llevar Kits a Mi Comunidad',
      fr: 'Financer ou Équiper un Village',
    },
    headline: {
      en: 'Bring clean water, solar crop dryers & local technical training to a community that needs them.',
      es: 'Lleva agua segura, secadores solares y capacitación local a una comunidad que los necesita.',
      fr: 'Apportez eau potable, séchoirs solaires et formation locale à une communauté qui en a besoin.',
    },
    problemSolved: {
      en: 'Every funded deployment spends 42–48% directly in local neighborhood shops, pays local co-trainers, runs a 5-day hands-on workshop, and leaves a village spare-parts bank behind.',
      es: 'Cada campaña gasta 42–48% directo en comercios locales, paga a co-capacitadores locales y deja un banco comunitario de repuestos.',
      fr: '42 à 48 % du budget reste dans les commerces locaux, rémunère des co-formateurs locaux et laisse un stock de pièces sur place.',
    },
    easyPromise: {
      en: 'Sponsor from $35 · Nominate any village without a GitHub account · 100% open-book budgets',
      es: 'Patrocina desde $35 · Postula cualquier comunidad sin cuenta GitHub · Presupuesto 100% abierto',
      fr: 'Parrainez dès 35 $ · Proposez un village sans compte GitHub · Budget 100 % transparent',
    },
    whoItsFor: {
      en: 'Community leaders, coffee/farming co-ops, Rotary clubs, NGOs & climate donors',
      es: 'Líderes comunitarios, cooperativas, clubes Rotary, ONG y donantes',
      fr: 'Coopératives locales, clubs Rotary, ONG et donateurs',
    },
    recommendedSku: 'OSAE-POSTERS-14',
    startingPriceUsd: 35,
    simUrl: './deploy',
    shopCategory: 'all',
    primaryCtaUrl: './deploy',
    primaryCtaLabel: {
      en: 'Open Community Campaigns & Sponsoring →',
      es: 'Abrir Campañas Comunitarias y Patrocinio →',
      fr: 'Ouvrir les Campagnes & Parrainage →',
    },
  },
] as const;

export interface HumanSkuCopy {
  solutionHeadline: string;
  whoItsFor: string;
  skillBadge: string;
  goalGroup: 'food_harvest' | 'water_garden' | 'farm_pasture' | 'guides_schools';
  plainLocalNote: string;
}

/**
 * Plain-English outcome layer for every SKU in SHOP_CATALOG so non-technical shoppers
 * immediately understand what problem each box solves before opening technical details.
 */
export const HUMAN_SKU_COPY: Record<string, HumanSkuCopy> = {
  'OSAE-POSTERS-14': {
    solutionHeadline: 'Waterproof Picture Instructions & Local Hardware Shopping Cards (All 6 Projects)',
    whoItsFor: 'Total beginners, homesteaders, workshops & gift givers',
    skillBadge: '🟢 Zero Electronics · Ready to Use Out of the Envelope',
    goalGroup: 'guides_schools',
    plainLocalNote: 'No electronics inside — use these wipeable posters with our free online plans and your local hardware store.',
  },
  'OSAE-BRAIN-01': {
    solutionHeadline: 'One Pre-Programmed Starter Kit That Powers Any of Our 6 Solar Projects',
    whoItsFor: 'DIY starters, tinkerers, e-bike & farm-cart builders',
    skillBadge: '🟢 Beginner Friendly · Pre-Programmed · Snap-In Wire Clips',
    goalGroup: 'guides_schools',
    plainLocalNote: 'Pick up a regular 12 V solar panel & battery locally using the included picture shopping card.',
  },
  'OSAE-AGRO-M1': {
    solutionHeadline: 'Stop Rain & Mold From Ruining Your Coffee, Cacao, Fruit, Herbs or Seeds',
    whoItsFor: 'Coffee/cacao growers, fruit dryers, homesteaders & seed savers',
    skillBadge: '🟢 Beginner Friendly · ~1 Hour Setup · Zero Coding or Soldering',
    goalGroup: 'food_harvest',
    plainLocalNote: 'Build the wooden drying box & clear plastic top from any local lumber/hardware store (picture guide included).',
  },
  'OSAE-AGRO-M2': {
    solutionHeadline: 'Keep Tree Seedlings & Greenhouse Plants Alive Using Half the Water',
    whoItsFor: 'Tree nurseries, reforestation teams, greenhouses & plant propagators',
    skillBadge: '🟢 Beginner Friendly · Snap-In Connectors · Automatic Fail-Shut Valve',
    goalGroup: 'water_garden',
    plainLocalNote: 'Connect to any common 12 V garden sprayer pump and local 12 V solar battery (shopping card included).',
  },
  'OSAE-AGRO-M3': {
    solutionHeadline: 'Make Safe, Rich Compost Faster & Monitor Clean Backyard Biochar Burns',
    whoItsFor: 'Market gardens, permaculture farms & community compost sites',
    skillBadge: '🟢 Beginner Friendly · Outdoor Kiln Use Only · Pre-Programmed',
    goalGroup: 'food_harvest',
    plainLocalNote: 'Add a short local steel tube, PVC air pipe & 12 V boat blower from any local hardware shop.',
  },
  'OSAE-AGRO-M4': {
    solutionHeadline: 'Measure Living Soil Health in Your Own Fields (Without a $15,000 Lab Device)',
    whoItsFor: 'Regenerative farmers, agroecology teachers & soil-health clubs',
    skillBadge: '🟢 Plug & Measure · Educational Soil Benchmark · Zero Subscriptions',
    goalGroup: 'farm_pasture',
    plainLocalNote: 'Cut one 15 cm ring of standard 8-inch (200 mm) PVC pipe from any local plumbing aisle.',
  },
  'OSAE-AGRO-M5': {
    solutionHeadline: 'Get Alerts If Your Pasture Electric Fence Drops or Livestock Water Runs Low',
    whoItsFor: 'Cattle/sheep graziers, silvopasture farms & remote paddocks',
    skillBadge: '🟢 Safe Non-Contact Clip · Zero Monthly Cell Fees',
    goalGroup: 'farm_pasture',
    plainLocalNote: 'Clips safely around your EXISTING store-bought fence wire (pair with a 2nd receiver at the farmhouse).',
  },
  'OSAE-AGRO-M6': {
    solutionHeadline: 'Spot Orchard Pests Early Without Toxic Sprays or Harming Bees',
    whoItsFor: 'Organic orchards, berry growers & small vegetable farms',
    skillBadge: '🟢 Easy Hang-Up Setup · Bee-Safe Warm Light · Zero Subscriptions',
    goalGroup: 'food_harvest',
    plainLocalNote: 'Fold any scrap plastic yard sign into a rain roof and add your local target insect lure.',
  },
  'OSAE-BIOHUB-03': {
    solutionHeadline: 'Automatic Solar Garden Watering + Backyard Bird & Pollinator Monitor',
    whoItsFor: 'First-time builders, home food forests, community gardens & schools',
    skillBadge: '🟢 Easiest First Build · Safe 12 V · Weatherproof Box Included',
    goalGroup: 'water_garden',
    plainLocalNote: 'Add a small 20–30 W 12 V solar panel & battery from any local solar/auto shop.',
  },
  'OSAE-COLDROOM-02': {
    solutionHeadline: 'Turn a Used Freezer + Saltwater Ice Jugs Into an Off-Grid Solar Cold Room',
    whoItsFor: 'Small vegetable & dairy farms, market co-ops & off-grid cabins',
    skillBadge: '🟡 Easy 12 V Wiring (Use Electrician Only If Wiring Wall-Plug AC)',
    goalGroup: 'food_harvest',
    plainLocalNote: 'Source a used chest freezer, plastic jugs with 4% saltwater, and 12 V solar panels locally.',
  },
  'OSAE-WATER-05': {
    solutionHeadline: 'Turn Roof Rainwater Into Safe Drinking Water With Automatic Safety Shutoff',
    whoItsFor: 'Off-grid homes, rural water boards & storm emergency preparedness',
    skillBadge: '🟡 Easy 12 V Setup · Mandatory Water-Safety Test Included',
    goalGroup: 'water_garden',
    plainLocalNote: 'CONTROLLER + SAFETY PACK: Buy 2 standard 10" water filter housings & sealed UV-C light tube locally (shopping card included).',
  },
  'OSAE-COOP-6IN1': {
    solutionHeadline: 'Complete Hands-On Workshop Box: All 6 Solar Farm Tools + 14 Wall Posters',
    whoItsFor: 'Schools, Permaculture Design Courses (PDC), universities & Rotary pilots',
    skillBadge: '🏫 Ready for 10–25 Students · 14–18 Day Delivery · Printable PO',
    goalGroup: 'guides_schools',
    plainLocalNote: 'Built for group classes — includes 3 shared controllers, all 6 farm kits, 14 laminated posters & teacher guide.',
  },
};
