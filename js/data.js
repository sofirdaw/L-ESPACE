/* =========================================================
   L'ESPACE — data.js
   Contenus dynamiques bilingues (FR/EN) consommés par
   portfolio.js, testimonials.js, blog.js et team.js
   ========================================================= */

const PROJECTS = [
  {
    id: "wendkuuni",
    category: "residential",
    year: 2024,
    surface: "320 m²",
    location: { fr: "Ouagadougou", en: "Ouagadougou" },
    title: { fr: "Villa Wend-Kuuni", en: "Wend-Kuuni Villa" },
    excerpt: {
      fr: "Une villa familiale organisée autour d'une cour intérieure ombragée, pensée pour la ventilation naturelle.",
      en: "A family villa organised around a shaded inner courtyard, designed for natural ventilation.",
    },
  },
  {
    id: "fasoinvest",
    category: "commercial",
    year: 2023,
    surface: "1 200 m²",
    location: { fr: "Ouagadougou", en: "Ouagadougou" },
    title: { fr: "Siège Faso Invest", en: "Faso Invest Headquarters" },
    excerpt: {
      fr: "Un immeuble de bureaux à façade ventilée, inspirée des claustras traditionnels.",
      en: "An office building with a ventilated facade, inspired by traditional claustra screens.",
    },
  },
  {
    id: "yamtenga",
    category: "institutional",
    year: 2022,
    surface: "850 m²",
    location: { fr: "Kossodo", en: "Kossodo" },
    title: { fr: "Centre de santé Yamtenga", en: "Yamtenga Health Centre" },
    excerpt: {
      fr: "Un centre de santé bioclimatique conçu pour réduire les besoins en climatisation.",
      en: "A bioclimatic health centre designed to reduce the need for air conditioning.",
    },
  },
  {
    id: "manguiers",
    category: "residential",
    year: 2023,
    surface: "480 m²",
    location: { fr: "Ouagadougou", en: "Ouagadougou" },
    title: { fr: "Résidence Les Manguiers", en: "Les Manguiers Residence" },
    excerpt: {
      fr: "Un ensemble de trois villas autour d'un jardin commun planté de manguiers.",
      en: "A set of three villas around a shared garden planted with mango trees.",
    },
  },
  {
    id: "hotelpacific",
    category: "renovation",
    year: 2021,
    surface: "2 000 m²",
    location: { fr: "Ouagadougou", en: "Ouagadougou" },
    title: { fr: "Rénovation Hôtel Pacific", en: "Pacific Hotel Renovation" },
    excerpt: {
      fr: "Réhabilitation complète d'un hôtel des années 1980 avec mise à niveau énergétique.",
      en: "Full rehabilitation of a 1980s hotel with an energy performance upgrade.",
    },
  },
  {
    id: "nioko",
    category: "institutional",
    year: 2020,
    surface: "600 m²",
    location: { fr: "Nioko", en: "Nioko" },
    title: { fr: "École primaire de Nioko", en: "Nioko Primary School" },
    excerpt: {
      fr: "Salles de classe ventilées naturellement et cour de récréation ombragée.",
      en: "Naturally ventilated classrooms and a shaded playground." ,
    },
  },
  {
    id: "autosahel",
    category: "commercial",
    year: 2024,
    surface: "950 m²",
    location: { fr: "Ouagadougou", en: "Ouagadougou" },
    title: { fr: "Showroom Auto Sahel", en: "Auto Sahel Showroom" },
    excerpt: {
      fr: "Un showroom automobile à l'architecture épurée et lumineuse.",
      en: "A car showroom with clean, light-filled architecture.",
    },
  },
  {
    id: "bougainvillier",
    category: "residential",
    year: 2022,
    surface: "280 m²",
    location: { fr: "Ouagadougou", en: "Ouagadougou" },
    title: { fr: "Villa Bougainvillier", en: "Bougainvillier Villa" },
    excerpt: {
      fr: "Une villa contemporaine aux volumes simples et au jardin tropical.",
      en: "A contemporary villa with simple volumes and a tropical garden.",
    },
  },
];

const TESTIMONIALS = [
  {
    initials: "AS",
    name: { fr: "Aïcha Sawadogo", en: "Aïcha Sawadogo" },
    role: { fr: "Propriétaire, Villa Wend-Kuuni", en: "Homeowner, Wend-Kuuni Villa" },
    quote: {
      fr: "L'ESPACE a transformé notre terrain en une villa qui respire littéralement. Le suivi de chantier a été irréprochable, sans surprise de budget.",
      en: "L'ESPACE turned our plot into a villa that truly breathes. The site supervision was flawless, with no budget surprises.",
    },
  },
  {
    initials: "MK",
    name: { fr: "Moussa Kaboré", en: "Moussa Kaboré" },
    role: { fr: "Directeur général, Faso Invest", en: "CEO, Faso Invest" },
    quote: {
      fr: "Une équipe rigoureuse, à l'écoute, qui a su intégrer nos contraintes budgétaires sans jamais sacrifier la qualité de conception.",
      en: "A rigorous, attentive team that worked within our budget constraints without ever sacrificing design quality.",
    },
  },
  {
    initials: "FO",
    name: { fr: "Dr Fatimata Ouédraogo", en: "Dr Fatimata Ouédraogo" },
    role: { fr: "Directrice, Centre de santé Yamtenga", en: "Director, Yamtenga Health Centre" },
    quote: {
      fr: "Le chantier a été livré dans les délais malgré la saison des pluies. Un partenaire fiable du premier au dernier jour.",
      en: "The site was delivered on time despite the rainy season. A reliable partner from the first day to the last.",
    },
  },
  {
    initials: "JZ",
    name: { fr: "Jean-Baptiste Zongo", en: "Jean-Baptiste Zongo" },
    role: { fr: "Gérant, Hôtel Pacific", en: "Manager, Hôtel Pacific" },
    quote: {
      fr: "Leur connaissance des matériaux locaux et du climat sahélien a fait toute la différence sur notre projet de rénovation.",
      en: "Their knowledge of local materials and the Sahelian climate made all the difference on our renovation project.",
    },
  },
];

const TEAM = [
  {
    initials: "OT",
    name: { fr: "Ousmane Traoré", en: "Ousmane Traoré" },
    role: { fr: "Architecte fondateur", en: "Founding Architect" },
    bio: { fr: "Plus de 15 ans d'expérience en architecture bioclimatique sahélienne.", en: "Over 15 years of experience in Sahelian bioclimatic architecture." },
  },
  {
    initials: "AD",
    name: { fr: "Aminata Diallo", en: "Aminata Diallo" },
    role: { fr: "Architecte associée", en: "Associate Architect" },
    bio: { fr: "Spécialiste de la conception résidentielle et du design d'intérieur.", en: "Specialist in residential design and interior architecture." },
  },
  {
    initials: "BS",
    name: { fr: "Boukary Sanou", en: "Boukary Sanou" },
    role: { fr: "Conducteur de travaux", en: "Site Manager" },
    bio: { fr: "Pilote l'ensemble des chantiers avec une exigence de précision absolue.", en: "Oversees every site with absolute precision." },
  },
  {
    initials: "SK",
    name: { fr: "Salimata Kaboré", en: "Salimata Kaboré" },
    role: { fr: "Ingénieure BTP", en: "Construction Engineer" },
    bio: { fr: "Experte en structures et gros œuvre, garante de la solidité de chaque édifice.", en: "Expert in structures and structural works, guaranteeing the solidity of every building." },
  },
 /* {
    initials: "IC",
    name: { fr: "Issa Compaoré", en: "Issa Compaoré" },
    role: { fr: "Responsable BTP", en: "Construction Manager" },
    bio: { fr: "Coordonne les équipes terrain et les partenaires d'exécution.", en: "Coordinates field teams and execution partners." },
  },
  {
    initials: "RO",
    name: { fr: "Rachel Ouédraogo", en: "Rachel Ouédraogo" },
    role: { fr: "Chargée de projets clients", en: "Client Project Lead" },
    bio: { fr: "Votre interlocutrice privilégiée, du premier rendez-vous à la remise des clés.", en: "Your dedicated point of contact, from the first meeting to handover." },
  },*/
];

const BLOG_POSTS = [
  {
    id: "bioclimatique",
    catKey: "architecture",
    category: { fr: "Architecture", en: "Architecture" },
    date: { fr: "12 mars 2026", en: "March 12, 2026" },
    title: { fr: "5 principes de l'architecture bioclimatique au Sahel", en: "5 principles of bioclimatic architecture in the Sahel" },
    excerpt: {
      fr: "Comment concevoir des bâtiments confortables sans climatisation intensive, en s'inspirant des techniques traditionnelles sahéliennes.",
      en: "How to design comfortable buildings without heavy air conditioning, drawing on traditional Sahelian techniques.",
    },
    images: [
      "bioclimatique.jpg",
    ],
    body: {
      fr: [
        "Au Burkina Faso, le confort thermique d'un bâtiment se joue avant même la première brique posée : il se décide à l'esquisse, dans l'orientation, les ouvertures et le choix des matériaux.",
        "L'orientation des façades principales selon la course du soleil permet de limiter les apports de chaleur directs aux heures les plus chaudes, tout en conservant un éclairage naturel généreux.",
        "Les écrans claustras, hérités de l'architecture vernaculaire sahélienne, filtrent la lumière et accélèrent la circulation de l'air sans sacrifier l'intimité des occupants.",
        "L'inertie thermique de matériaux comme la latérite ou la terre stabilisée permet de lisser les variations de température entre le jour et la nuit.",
        "Enfin, les cours intérieures ombragées créent des microclimats frais qui prolongent les espaces de vie vers l'extérieur, une tradition que nous réinterprétons dans chacun de nos projets résidentiels.",
      ],
      en: [
        "In Burkina Faso, a building's thermal comfort is decided long before the first brick is laid: it starts at the sketch stage, with orientation, openings and material choices.",
        "Orienting the main facades according to the sun's path limits direct heat gain during the hottest hours while preserving generous natural light.",
        "Claustra screens, inherited from vernacular Sahelian architecture, filter light and speed up air circulation without sacrificing residents' privacy.",
        "The thermal mass of materials such as laterite or stabilised earth smooths out temperature swings between day and night.",
        "Finally, shaded inner courtyards create cool microclimates that extend living spaces outdoors — a tradition we reinterpret in every residential project.",
      ],
    },
  },
  {
    id: "erreurschantier",
    catKey: "btp",
    category: { fr: "BTP", en: "Construction" },
    date: { fr: "28 février 2026", en: "February 28, 2026" },
    title: { fr: "Suivi de chantier : 7 erreurs qui coûtent cher", en: "Site supervision: 7 mistakes that cost dearly" },
    excerpt: {
      fr: "Les écarts les plus fréquents constatés sur les chantiers à Ouagadougou — et comment un suivi rigoureux permet de les éviter.",
      en: "The most frequent issues seen on building sites in Ouagadougou — and how rigorous supervision avoids them.",
    },
     images: [
      "erreurschantier.jpg",
    ],
    body: {
      fr: [
        "Un chantier mal suivi coûte presque toujours plus cher qu'un chantier accompagné par une maîtrise d'œuvre rigoureuse, même si les honoraires de suivi semblent être une dépense évitable au départ.",
        "Parmi les erreurs les plus fréquentes : l'absence de réception contradictoire des matériaux livrés, un planning non partagé avec tous les corps de métier, ou encore des modifications de plan décidées sur place sans validation écrite.",
        "La saison des pluies amplifie ces risques : sans anticipation, elle peut immobiliser un chantier plusieurs semaines et fragiliser des ouvrages encore frais.",
        "Un compte-rendu de chantier hebdomadaire, photos et points d'avancement à l'appui, reste l'outil le plus simple pour garder le contrôle du budget et des délais.",
      ],
      en: [
        "A poorly supervised site almost always ends up costing more than one accompanied by rigorous project management, even though supervision fees can look like an avoidable expense at first.",
        "Among the most common mistakes: skipping joint inspection of delivered materials, a schedule not shared with every trade, or on-site design changes decided without written approval.",
        "The rainy season amplifies these risks: without anticipation, it can halt a site for weeks and weaken still-curing structures.",
        "A weekly site report, backed by photos and progress milestones, remains the simplest tool for staying in control of budget and timeline.",
      ],
    },
  },
  {
    id: "laterite",
    catKey: "materiaux",
    category: { fr: "Matériaux", en: "Materials" },
    date: { fr: "15 février 2026", en: "February 15, 2026" },
    title: { fr: "Pourquoi choisir la terre crue et la latérite à Ouagadougou ?", en: "Why choose raw earth and laterite in Ouagadougou?" },
    excerpt: {
      fr: "Des matériaux locaux, économiques et climatiquement performants, encore trop souvent délaissés au profit du parpaing standard.",
      en: "Local, cost-effective and climate-efficient materials, still too often overlooked in favour of standard concrete block.",
    },
     images: [
      "laterite.jpg",
    ],
    body: {
      fr: [
        "La latérite et la terre stabilisée offrent une inertie thermique que le parpaing standard ne peut pas égaler, pour un coût souvent inférieur lorsqu'elles sont disponibles localement.",
        "Bien mises en œuvre, avec des fondations adaptées et une protection efficace contre les eaux de pluie, ces techniques offrent une durabilité comparable aux matériaux importés.",
        "Elles réduisent aussi l'empreinte carbone du chantier, en limitant le transport de matériaux et la consommation de ciment.",
        "Chez L'ESPACE, nous les combinons souvent à des éléments en béton pour les zones les plus sollicitées, dans une approche hybride pragmatique.",
      ],
      en: [
        "Laterite and stabilised earth offer thermal mass that standard concrete block cannot match, often at a lower cost where they are locally available.",
        "When properly implemented, with suitable foundations and effective rainwater protection, these techniques offer durability comparable to imported materials.",
        "They also reduce a site's carbon footprint by limiting material transport and cement consumption.",
        "At L'ESPACE, we often combine them with concrete elements in the most stressed areas, in a pragmatic hybrid approach.",
      ],
    },
  },
  {
    id: "permis",
    catKey: "reglementation",
    category: { fr: "Réglementation", en: "Regulation" },
    date: { fr: "30 janvier 2026", en: "January 30, 2026" },
    title: { fr: "Permis de construire à Ouagadougou : le guide complet", en: "Building permits in Ouagadougou: the complete guide" },
    excerpt: {
      fr: "Les étapes clés, les pièces à réunir et les délais à anticiper pour obtenir un permis de construire dans les règles.",
      en: "The key steps, documents to gather and timelines to plan for a fully compliant building permit.",
    },
     images: [
      "permis.jpg",
    ],
    body: {
      fr: [
        "Avant tout dépôt de dossier, il est indispensable de vérifier la conformité du terrain au plan d'urbanisme de la commune et la disponibilité d'un titre foncier ou d'une attestation équivalente.",
        "Le dossier de permis comprend généralement les plans architecturaux, une notice descriptive, ainsi qu'une étude d'impact pour les projets de plus grande envergure.",
        "Les délais d'instruction varient selon la complexité du projet et la commune concernée ; il est prudent de prévoir plusieurs semaines, voire plusieurs mois pour les projets institutionnels.",
        "Notre bureau d'études accompagne chaque client dans la constitution du dossier, pour limiter les allers-retours administratifs et les retards de chantier.",
      ],
      en: [
        "Before filing any application, it is essential to confirm the plot's compliance with the municipal urban plan and the availability of a land title or equivalent certificate.",
        "The permit file generally includes architectural drawings, a descriptive note, and an impact assessment for larger-scale projects.",
        "Review timelines vary depending on project complexity and the municipality involved; it is wise to allow several weeks, or even months, for institutional projects.",
        "Our design office supports every client in compiling the file, to limit administrative back-and-forth and site delays.",
      ],
    },
  },
  {
    id: "tendances2026",
    catKey: "tendances",
    category: { fr: "Tendances", en: "Trends" },
    date: { fr: "18 janvier 2026", en: "January 18, 2026" },
    title: { fr: "Tendances architecture résidentielle 2026 au Burkina Faso", en: "2026 residential architecture trends in Burkina Faso" },
    excerpt: {
      fr: "Cours intérieures, toitures végétalisées et matériaux locaux : ce que nous observons sur nos chantiers cette année.",
      en: "Inner courtyards, planted roofs and local materials: what we're seeing on our sites this year.",
    },
     images: [
      "tendances2026.jpg",
    ],
    body: {
      fr: [
        "Les clients résidentiels demandent de plus en plus des cours intérieures ombragées, qui prolongent les espaces de vie vers l'extérieur tout en préservant l'intimité.",
        "Les toitures partiellement végétalisées gagnent du terrain, autant pour leur effet rafraîchissant que pour la gestion des eaux de pluie pendant la saison humide.",
        "Les claustras décoratifs reviennent en façade, désormais comme élément de design autant que de performance climatique.",
        "Enfin, la demande pour des espaces modulables — bureau à domicile, chambre d'hôte — continue de redessiner les plans de villas familiales.",
      ],
      en: [
        "Residential clients increasingly ask for shaded inner courtyards, extending living spaces outdoors while preserving privacy.",
        "Partially planted roofs are gaining ground, both for their cooling effect and for managing rainwater during the wet season.",
        "Decorative claustra screens are returning to facades, now valued as much for design as for climate performance.",
        "Finally, demand for flexible spaces — home offices, guest rooms — keeps reshaping the layout of family villas.",
      ],
    },
  },
  {
    id: "budget",
    catKey: "conseils",
    category: { fr: "Conseils", en: "Advice" },
    date: { fr: "5 janvier 2026", en: "January 5, 2026" },
    title: { fr: "Comment budgétiser son projet sans mauvaise surprise", en: "How to budget your project without surprises" },
    excerpt: {
      fr: "Une méthode simple pour estimer un budget réaliste avant même la signature des premiers plans.",
      en: "A simple method for estimating a realistic budget before the first drawings are even signed.",
    },
     images: [
      "budget.jpg",
    ],
    body: {
      fr: [
        "Un budget de construction réaliste commence toujours par une enveloppe claire, incluant une marge de 10 à 15% pour les imprévus de chantier.",
        "Trop de projets sous-estiment les coûts de second œuvre — finitions, électricité, plomberie — qui représentent souvent près de la moitié du budget total.",
        "Faire chiffrer son projet par un professionnel avant le dépôt du permis évite les arbitrages douloureux en cours de chantier.",
        "Un échéancier de paiement aligné sur l'avancement réel des travaux protège à la fois le client et l'entreprise.",
      ],
      en: [
        "A realistic construction budget always starts with a clear envelope, including a 10–15% contingency for unforeseen site costs.",
        "Too many projects underestimate finishing costs — fixtures, electrical, plumbing — which often account for nearly half the total budget.",
        "Having a professional cost your project before filing the permit avoids painful trade-offs once the site is underway.",
        "A payment schedule aligned with actual progress on site protects both the client and the contractor.",
      ],
    },
  },
];
