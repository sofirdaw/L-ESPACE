/* =========================================================
   L'ESPACE — i18n.js
   Dictionnaire de traduction FR / EN + moteur d'application.
   Le FR est la langue "source" écrite directement dans le HTML ;
   ce script ne fait que substituer le texte si la langue active = EN.
   ========================================================= */

const DICT = {
  /* ----- Navigation ----- */
  "nav.home":        { fr: "Accueil",        en: "Home" },
  "nav.about":        { fr: "À propos",       en: "About" },
  "nav.services":     { fr: "Services",       en: "Services" },
  "nav.portfolio":    { fr: "Réalisations",   en: "Projects" },
  "nav.blog":         { fr: "Actualités",     en: "Journal" },
  "nav.contact":      { fr: "Contact",        en: "Contact" },
  "nav.cta":          { fr: "Demander un devis", en: "Request a quote" },
  "brand.tagline":    { fr: "Architecture & BTP", en: "Architecture & Construction" },

  /* ----- Commun ----- */
  "common.readmore":  { fr: "Lire l'article", en: "Read article" },
  "common.close":      { fr: "Fermer", en: "Close" },
  "common.viewproject":{ fr: "Voir le projet", en: "View project" },
  "common.allprojects":{ fr: "Voir toutes les réalisations", en: "View all projects" },
  "common.allposts":   { fr: "Voir toutes les actualités", en: "View all articles" },
  "common.location":   { fr: "Lieu", en: "Location" },
  "common.year":        { fr: "Année", en: "Year" },
  "common.surface":     { fr: "Surface", en: "Area" },
  "common.category":    { fr: "Catégorie", en: "Category" },
  "common.send":         { fr: "Envoyer", en: "Send" },

  /* ----- Footer ----- */
  "footer.about":      { fr: "Cabinet d'architecture et entreprise de BTP basé à Ouagadougou, dédié à une construction durable, élégante et ancrée dans son territoire.", en: "Architecture practice and construction company based in Ouagadougou, dedicated to sustainable, elegant building rooted in its territory." },
  "footer.newsletter.title": { fr: "Recevez nos actualités", en: "Get our updates" },
  "footer.newsletter.placeholder": { fr: "Votre adresse e-mail", en: "Your email address" },
  "footer.newsletter.btn": { fr: "S'abonner", en: "Subscribe" },
  "footer.newsletter.success": { fr: "Merci, votre inscription est confirmée.", en: "Thank you, you're subscribed." },
  "footer.links.title": { fr: "Liens rapides", en: "Quick links" },
  "footer.services.title": { fr: "Services", en: "Services" },
  "footer.contact.title": { fr: "Contact", en: "Contact" },
  "footer.legal": { fr: "Mentions légales", en: "Legal notice" },
  "footer.privacy": { fr: "Politique de confidentialité", en: "Privacy policy" },
  "footer.rights": { fr: "Tous droits réservés.", en: "All rights reserved." },
  "footer.developer": { fr: "Développé par August", en: "Developed by August" },

  /* ----- Accueil / Hero ----- */
  "home.eyebrow":   { fr: "Architecture & BTP", en: "Architecture & Construction" },
  "home.h1":         { fr: "Spécialisé dans le domaine de <em>l'architecture</em> et de l'aménagement", en: "Specialized in <em>architecture</em> and <em>landscaping</em>" },
  "home.lead":       { fr: "L\'ESPACE accompagne les maîtres d\'ouvrage dans les projets de construction, et d\'aménagement depuis la programmation, la conception jusqu\'au suivi des travaux.", en: "L\'ESPACE supports project owners in construction and development projects from programming and design to construction monitoring." },
  "home.cta.quote":  { fr: "Demander un devis", en: "Request a quote" },   
  "home.cta.work":   { fr: "Voir nos réalisations", en: "See our work" },
  "home.stat1.num":  { fr: "80+", en: "80+" },
  "home.stat1.label": { fr: "Projets livrés", en: "Projects delivered" },
  "home.stat2.num":  { fr: "12 ans", en: "12 years" },
  "home.stat2.label": { fr: "D'expertise terrain", en: "Of field expertise" },
  "home.stat3.num":  { fr: "98%", en: "98%" },
  "home.stat3.label": { fr: "Clients satisfaits", en: "Satisfied clients" },
 /* "home.scroll":     { fr: "Découvrir", en: "Discover" },*/
  "about.stats.team.num":   { fr: "25+", en: "25+" },
  "about.stats.team.label": { fr: "Collaborateurs", en: "Team members" },

  /* ----- Intro / À propos résumé ----- */
  "intro.eyebrow":  { fr: "Notre cabinet", en: "Our practice" },
  "intro.h2":        { fr: "Agence d'architecture qui regroupe une équipe pluridisciplinaire de professionnels du bâtiment.", en: "Architecture practice with a multidisciplinary team of building professionals." },
  "intro.lead":      { fr: "Depuis Ouagadougou, Le Bureau d'Etude L'ESPACE conçoit et réalise des bâtiments résidentiels, commerciaux et institutionnels qui conjuguent élégance contemporaine, performance et savoir-faire. Chaque projet est suivi de bout en bout, jusqu'a l'achevement.", en: "Based in Ouagadougou, the L'ESPACE design office designs and builds residential, commercial, and institutional buildings that combine contemporary elegance, performance, and expertise. Each project is monitored from start to finish." },
  "intro.point1.h":  { fr: "Conception sur mesure", en: "Tailored design" },
  "intro.point1.p":  { fr: "Des plans pensés pour votre terrain, votre budget et votre mode de vie.", en: "Plans designed for your plot, your budget and your way of living." },
  "intro.point2.h":  { fr: "Suivi de chantier rigoureux", en: "Rigorous site supervision" },
  "intro.point2.p":  { fr: "Une présence constante sur site pour garantir délais, qualité et sécurité.", en: "A constant on-site presence to guarantee timelines, quality and safety." },
  "intro.point3.h":  { fr: "Construction & réalisation", en: "Construction & realization" },
  "intro.point3.p":  { fr: "Conception ultra personnalisé à vos besoins .", en: "Ultra-customized design tailored to your needs." },
  "intro.badge.num": { fr: "12 ans", en: "12 yrs" },
  "intro.badge.label": { fr: "D'expertise", en: "Of expertise" },

  /* ----- Processus / services (résumé accueil) ----- */
  "process.eyebrow": { fr: "Nos services", en: "Our services" },
  "process.h2":       { fr: "Du plan jusqu'a la finition", en: "From planning to completion" },
  "process.lead":     { fr: "Trois métiers, un seul interlocuteur : nous maîtrisons l'ensemble de la chaîne de valeur du bâtiment.", en: "Three crafts, one point of contact: we master the full value chain of the building." },

  "process1.h":  { fr: "Conception architecturale", en: "Architectural design" },
  "process1.p":  { fr: "Études de faisabilité, plans, permis de construire, modélisation 3D et choix des matériaux — une conception qui anticipe chaque contrainte du terrain et du climat.", en: "Feasibility studies, drawings, building permits, 3D modelling and material selection — design that anticipates every constraint of land and climate." },
  "process1.t1": { fr: "Esquisse", en: "Sketch" },
  "process1.t2": { fr: "Permis de construire", en: "Building permit" },
  "process1.t3": { fr: "Modélisation 3D", en: "3D modelling" },
  "process1.t4": { fr: "Choix des matériaux", en: "Material selection" },

  "process2.h":  { fr: "Suivi de chantier", en: "Site supervision" },
  "process2.p":  { fr: "Coordination des corps de métier, contrôle qualité, respect du planning et du budget : notre maîtrise d'œuvre sécurise chaque étape jusqu'à la réception des travaux.", en: "Trade coordination, quality control, schedule and budget compliance: our project management secures every step through to handover." },
  "process2.t1": { fr: "Coordination", en: "Coordination" },
  "process2.t2": { fr: "Contrôle qualité", en: "Quality control" },
  "process2.t3": { fr: "Planning & budget", en: "Schedule & budget" },
  "process2.t4": { fr: "Réception des travaux", en: "Project handover" },

  "process3.h":  { fr: "BTP & exécution", en: "Construction & execution" },
  "process3.p":  { fr: "Gros œuvre, second œuvre, voiries et réseaux divers : nos équipes et partenaires exécutent vos projets avec des standards de qualité exigeants.", en: "Structural works, finishing, roads and utilities: our teams and partners execute your projects to demanding quality standards." },
  "process3.t1": { fr: "Gros œuvre", en: "Structural works" },
  "process3.t2": { fr: "Second œuvre", en: "Finishing works" },
  "process3.t3": { fr: "VRD", en: "Roads & utilities" },
  "process3.t4": { fr: "Finitions", en: "Final finishes" },

  /* ----- Page Services ----- */
  "services.hero.eyebrow": { fr: "Nos métiers", en: "What we do" },
  "services.hero.h1":      { fr: "Trois métiers, une seule exigence", en: "Three crafts, one standard" },
  "services.hero.lead":    { fr: "De la première esquisse à la dernière finition, L'ESPACE maîtrise l'ensemble de la chaîne de construction.", en: "From the first sketch to the final finish, L'ESPACE masters the entire construction chain." },

  "services.s1.label": { fr: "01 — Conception architecturale", en: "01 — Architectural design" },
  "services.s1.h":      { fr: "Donner forme à votre projet", en: "Giving shape to your project" },
  "services.s1.p":      { fr: "Notre bureau d'études traduit vos besoins en plans précis, conformes aux normes locales et adaptés au climat sahélien. Chaque esquisse anticipe l'orientation solaire, la ventilation naturelle et l'usage des matériaux disponibles localement.", en: "Our design office translates your needs into precise drawings, compliant with local codes and adapted to the Sahelian climate. Every sketch anticipates solar orientation, natural ventilation and the use of locally available materials." },
  "services.s1.l1": { fr: "Étude de faisabilité et avant-projet", en: "Feasibility study and preliminary design" },
  "services.s1.l2": { fr: "Plans d'exécution et dossiers de permis de construire", en: "Construction drawings and building permit files" },
  "services.s1.l3": { fr: "Modélisation 3D et visites virtuelles", en: "3D modelling and virtual walkthroughs" },
  "services.s1.l4": { fr: "Design d'intérieur et aménagement extérieur", en: "Interior design and outdoor layout" },

  "services.s2.label": { fr: "02 — Suivi de chantier", en: "02 — Site supervision" },
  "services.s2.h":      { fr: "Sécuriser chaque étape du chantier", en: "Securing every stage of the build" },
  "services.s2.p":      { fr: "Notre maîtrise d'œuvre coordonne l'ensemble des corps de métier sur site, contrôle la qualité d'exécution et veille au respect du planning et du budget convenus — avec des comptes-rendus réguliers et transparents.", en: "Our project management coordinates all trades on site, controls execution quality and keeps the agreed schedule and budget on track — with regular, transparent reporting." },
  "services.s2.l1": { fr: "Pilotage et coordination des entreprises", en: "Steering and coordinating contractors" },
  "services.s2.l2": { fr: "Contrôle qualité et respect des normes", en: "Quality control and code compliance" },
  "services.s2.l3": { fr: "Gestion du planning et du budget", en: "Schedule and budget management" },
  "services.s2.l4": { fr: "Réception des travaux et levée des réserves", en: "Final inspection and defect resolution" },

  "services.s3.label": { fr: "03 — BTP & exécution", en: "03 — Construction & execution" },
  "services.s3.h":      { fr: "Construire avec des standards exigeants", en: "Building to demanding standards" },
  "services.s3.p":      { fr: "Nos équipes et partenaires exécutent gros œuvre et second œuvre avec des matériaux choisis pour leur durabilité dans le climat sahélien — de la fondation à la dernière couche de peinture.", en: "Our teams and partners execute structural and finishing works using materials chosen for their durability in the Sahelian climate — from foundation to the final coat of paint." },
  "services.s3.l1": { fr: "Gros œuvre : fondations, structure, maçonnerie", en: "Structural works: foundations, frame, masonry" },
  "services.s3.l2": { fr: "Second œuvre : électricité, plomberie, finitions", en: "Finishing works: electrical, plumbing, finishes" },
  "services.s3.l3": { fr: "Voiries, réseaux divers et aménagements extérieurs", en: "Roads, utility networks and outdoor works" },
  "services.s3.l4": { fr: "Réhabilitation et extension de bâtiments existants", en: "Renovation and extension of existing buildings" },

  "services.cta.h": { fr: "Un projet en tête ?", en: "Have a project in mind?" },
  "services.cta.p": { fr: "Parlons-en : nous établissons une première estimation sous 48h ouvrées.", en: "Let's talk: we provide a first estimate within 48 business hours." },

  /* ----- Portfolio (accueil + page) ----- */
  "portfolio.eyebrow": { fr: "Réalisations", en: "Projects" },
  "portfolio.h2":       { fr: "Des projets ancrés dans leur terrain", en: "Projects rooted in their site" },
  "portfolio.lead":     { fr: "Un aperçu de nos constructions résidentielles, commerciales et institutionnelles à travers le Burkina Faso.", en: "A look at our residential, commercial and institutional buildings across Burkina Faso." },
  "portfolio.hero.eyebrow": { fr: "Notre travail", en: "Our work" },
  "portfolio.hero.h1": { fr: "Réalisations", en: "Projects" },
  "portfolio.hero.lead": { fr: "Chaque projet raconte une histoire de terrain, de client et de climat. Filtrez par catégorie pour explorer nos réalisations.", en: "Every project tells a story of site, client and climate. Filter by category to explore our work." },

  "filter.all":         { fr: "Tous", en: "All" },
  "filter.residential":  { fr: "Résidentiel", en: "Residential" },
  "filter.commercial":   { fr: "Commercial", en: "Commercial" },
  "filter.institutional":{ fr: "Institutionnel", en: "Institutional" },
  "filter.renovation":   { fr: "Rénovation", en: "Renovation" },

  /* ----- Témoignages ----- */
  "testimonials.eyebrow": { fr: "Témoignages", en: "Testimonials" },
  "testimonials.h2":       { fr: "La confiance de nos clients", en: "Trusted by our clients" },

  /* ----- À propos ----- */
  "about.hero.eyebrow": { fr: "À propos de L'ESPACE", en: "About L'ESPACE" },
  "about.hero.h1":       { fr: "Notre histoire, nos valeurs", en: "Our story, our values" },
  "about.story.eyebrow": { fr: "Notre histoire", en: "Our story" },
  "about.story.h2":       { fr: "Bâtir l'Afrique de demain, sans renier celle d'aujourd'hui", en: "Building tomorrow's Africa without denying today's" },
  "about.story.p1":       { fr: "Fondée à Ouagadougou, L'ESPACE est née d'une conviction simple : l'architecture africaine de demain doit être à la fois ambitieuse et enracinée. Trop de bâtiments importent des modèles inadaptés au climat sahélien ; nous avons choisi l'inverse.", en: "Founded in Ouagadougou, L'ESPACE was born from a simple conviction: tomorrow's African architecture must be both ambitious and rooted. Too many buildings import models unsuited to the Sahelian climate; we chose the opposite." },
  "about.story.p2":       { fr: "Depuis nos débuts, nous avons accompagné des familles, des entreprises et des institutions dans la construction de lieux durables, pensés pour le soleil, la pluie et la poussière du Sahel — sans jamais sacrifier l'élégance ni la rigueur technique.", en: "Since our beginnings, we have supported families, businesses and institutions in building lasting places, designed for the sun, rain and dust of the Sahel — without ever sacrificing elegance or technical rigour." },
  "about.story.p3":       { fr: "Aujourd'hui, notre équipe pluridisciplinaire réunit architectes, ingénieurs et conducteurs de travaux autour d'une même feuille de route : concevoir et construire avec exigence, de l'esquisse à la remise des clés.", en: "Today, our multidisciplinary team brings together architects, engineers and site managers around a single roadmap: designing and building with rigour, from sketch to handover." },

  "values.eyebrow": { fr: "Nos valeurs", en: "Our values" },
  "values.h2":       { fr: "Ce qui guide chacun de nos projets", en: "What guides every project we take on" },
  "values.v1.h": { fr: "Excellence", en: "Excellence" },
  "values.v1.p": { fr: "Nous visons l'exigence à chaque étape, de l'esquisse à la dernière finition.", en: "We demand rigour at every stage, from the first sketch to the final finish." },
  "values.v2.h": { fr: "Ancrage local", en: "Local rootedness" },
  "values.v2.p": { fr: "Nos choix architecturaux s'inspirent des matériaux, du climat et des savoir-faire du Burkina Faso.", en: "Our architectural choices draw on the materials, climate and craftsmanship of Burkina Faso." },
  "values.v3.h": { fr: "Transparence", en: "Transparency" },
  "values.v3.p": { fr: "Budgets clairs, plannings partagés et communication constante avec nos clients.", en: "Clear budgets, shared schedules and constant communication with our clients." },

  "team.eyebrow": { fr: "L'équipe", en: "The team" },
  "team.h2":       { fr: "Les bâtisseurs derrière vos projets", en: "The builders behind your projects" },

  "about.cta.h": { fr: "Prêt à construire votre projet ?", en: "Ready to build your project?" },
  "about.cta.p": { fr: "Discutons de vos besoins en architecture ou en BTP.", en: "Let's discuss your architecture or construction needs." },

  /* ----- Blog ----- */
  "blog.home.eyebrow": { fr: "Actualités", en: "Journal" },
  "blog.home.h2":       { fr: "Regards sur l'architecture & le BTP", en: "Perspectives on architecture & construction" },
  "blog.hero.eyebrow": { fr: "Le journal de L'ESPACE", en: "The ESPACE journal" },
  "blog.hero.h1":       { fr: "Actualités, conseils et savoir-faire", en: "News, advice & expertise" },
  "blog.hero.lead":     { fr: "Réflexions sur l'architecture sahélienne, le BTP et la construction durable au Burkina Faso.", en: "Reflections on Sahelian architecture, construction and sustainable building in Burkina Faso." },

  /* ----- Contact ----- */
  "contact.hero.eyebrow": { fr: "Contact", en: "Contact" },
  "contact.hero.h1":       { fr: "Donnons vie à votre projet", en: "Let's bring your project to life" },
  "contact.hero.lead":     { fr: "Décrivez-nous votre projet : notre équipe revient vers vous sous 48h ouvrées avec une première estimation.", en: "Tell us about your project: our team will get back to you within 48 business hours with an initial estimate." },

  "form.title": { fr: "Demande de devis", en: "Quote request" },
  "form.name.label": { fr: "Nom complet", en: "Full name" },
  "form.name.placeholder": { fr: "Ex. Aïcha Sawadogo", en: "E.g. Aïcha Sawadogo" },
  "form.name.error": { fr: "Merci d'indiquer votre nom.", en: "Please enter your name." },
  "form.phone.label": { fr: "Téléphone", en: "Phone" },
  "form.phone.placeholder": { fr: "+226 00 00 00 00", en: "+226 00 00 00 00" },
  "form.phone.error": { fr: "Merci d'indiquer un numéro valide.", en: "Please enter a valid phone number." },
  "form.email.label": { fr: "E-mail", en: "Email" },
  "form.email.placeholder": { fr: "vous@exemple.com", en: "you@example.com" },
  "form.email.error": { fr: "Merci d'indiquer un e-mail valide.", en: "Please enter a valid email." },
  "form.type.label": { fr: "Type de projet", en: "Project type" },
  "form.service.label": { fr: "Service souhaité", en: "Service needed" },
  "form.service.placeholder": { fr: "Sélectionnez un service", en: "Select a service" },
  "form.service.opt1": { fr: "Conception architecturale", en: "Architectural design" },
  "form.service.opt2": { fr: "Suivi de chantier", en: "Site supervision" },
  "form.service.opt3": { fr: "BTP / Construction", en: "Construction" },
  "form.service.opt4": { fr: "Je ne sais pas encore", en: "Not sure yet" },
  "form.surface.label": { fr: "Surface approximative (m²)", en: "Approximate area (m²)" },
  "form.surface.placeholder": { fr: "Ex. 300", en: "E.g. 300" },
  "form.budget.label": { fr: "Budget estimatif", en: "Estimated budget" },
  "form.budget.placeholder": { fr: "Sélectionnez une fourchette", en: "Select a range" },
  "form.budget.opt1": { fr: "Moins de 10M FCFA", en: "Under 10M FCFA" },
  "form.budget.opt2": { fr: "10M – 30M FCFA", en: "10M – 30M FCFA" },
  "form.budget.opt3": { fr: "30M – 80M FCFA", en: "30M – 80M FCFA" },
  "form.budget.opt4": { fr: "Plus de 80M FCFA", en: "Over 80M FCFA" },
  "form.budget.opt5": { fr: "À définir", en: "To be defined" },
  "form.city.label": { fr: "Ville / Commune", en: "City / Town" },
  "form.message.label": { fr: "Décrivez votre projet", en: "Describe your project" },
  "form.message.placeholder": { fr: "Type de terrain, délais souhaités, besoins particuliers…", en: "Plot type, desired timeline, specific needs…" },
  "form.message.error": { fr: "Merci de décrire brièvement votre projet.", en: "Please briefly describe your project." },
  "form.submit": { fr: "Envoyer ma demande de devis", en: "Send my quote request" },
  "form.required.note": { fr: "Champs obligatoires", en: "Required fields" },
  "form.success.h": { fr: "Demande envoyée !", en: "Request sent!" },
  "form.success.p": { fr: "Merci, votre demande a bien été enregistrée. Notre équipe vous contactera sous 48h ouvrées.", en: "Thank you, your request has been received. Our team will contact you within 48 business hours." },
  "form.success.btn": { fr: "Envoyer une autre demande", en: "Send another request" },

  "contact.info.title": { fr: "Nos coordonnées", en: "Our contact details" },

  /* ----- Mentions légales ----- */
  "legal.eyebrow": { fr: "Légal", en: "Legal" },
  "legal.title": { fr: "Mentions légales", en: "Legal Notice" },
  "legal.breadcrumb": { fr: "Mentions légales", en: "Legal Notice" },
  "legal.publisher.h": { fr: "Éditeur du site", en: "Site publisher" },
  "legal.publisher.p": { fr: "Cabinet d'architecture et entreprise de BTP", en: "Architecture practice and construction company" },
  "legal.publisher.address": { fr: "Secteur 23, Ouagadougou, Burkina Faso", en: "Secteur 23, Ouagadougou, Burkina Faso" },
  "legal.publisher.phone": { fr: "Tél : +226 00 00 00 00", en: "Tel: +226 00 00 00 00" },
  "legal.publisher.email": { fr: "Email : contact@lespace.bf", en: "Email: contact@lespace.bf" },
  "legal.director.h": { fr: "Directeur de la publication", en: "Publication director" },
  "legal.director.p": { fr: "Ousmane Traoré", en: "Ousmane Traoré" },
  "legal.director.role": { fr: "Architecte fondateur", en: "Founding Architect" },
  "legal.hosting.h": { fr: "Hébergement", en: "Hosting" },
  "legal.hosting.p": { fr: "Ce site est hébergé par un prestataire de services informatiques situé au Burkina Faso.", en: "This site is hosted by an IT service provider located in Burkina Faso." },
  "legal.ip.h": { fr: "Propriété intellectuelle", en: "Intellectual property" },
  "legal.ip.p": { fr: "L'ensemble du contenu de ce site (textes, images, vidéos, logos, etc.) est protégé par le droit d'auteur. Toute reproduction, même partielle, est interdite sans autorisation préalable.", en: "All content on this site (texts, images, videos, logos, etc.) is protected by copyright. Any reproduction, even partial, is prohibited without prior authorization." },
  "legal.data.h": { fr: "Données personnelles", en: "Personal data" },
  "legal.data.p": { fr: "Les informations collectées via les formulaires de contact sont utilisées uniquement pour répondre à vos demandes. Elles ne sont pas transmises à des tiers. Conformément à la loi, vous disposez d'un droit d'accès et de rectification sur vos données personnelles.", en: "Information collected via contact forms is used solely to respond to your requests. It is not transmitted to third parties. In accordance with the law, you have the right to access and rectify your personal data." },
  "legal.cookies.h": { fr: "Cookies", en: "Cookies" },
  "legal.cookies.p": { fr: "Ce site utilise des cookies pour améliorer votre expérience de navigation et analyser le trafic. Vous pouvez accepter ou refuser les cookies via la bannière qui s'affiche lors de votre première visite.", en: "This site uses cookies to improve your browsing experience and analyze traffic. You can accept or reject cookies via the banner displayed on your first visit." },
  "legal.law.h": { fr: "Loi applicable", en: "Applicable law" },
  "legal.law.p": { fr: "Le présent site est régi par les lois en vigueur au Burkina Faso. Tout litige relatif à l'utilisation du site sera soumis aux tribunaux compétents du Burkina Faso.", en: "This site is governed by the laws in force in Burkina Faso. Any dispute relating to the use of the site will be submitted to the competent courts of Burkina Faso." },

  /* ----- Politique de confidentialité ----- */
  "privacy.title": { fr: "Politique de confidentialité", en: "Privacy Policy" },
  "privacy.breadcrumb": { fr: "Politique de confidentialité", en: "Privacy Policy" },
  "privacy.intro.h": { fr: "Introduction", en: "Introduction" },
  "privacy.intro.p": { fr: "L'ESPACE s'engage à protéger la vie privée de ses visiteurs et clients. Cette politique de confidentialité explique comment nous collectons, utilisons et protégeons vos données personnelles.", en: "L'ESPACE is committed to protecting the privacy of its visitors and clients. This privacy policy explains how we collect, use and protect your personal data." },
  "privacy.collected.h": { fr: "Données collectées", en: "Data collected" },
  "privacy.collected.p": { fr: "Nous collectons uniquement les données que vous nous fournissez volontairement via nos formulaires de contact :", en: "We only collect data that you voluntarily provide through our contact forms:" },
  "privacy.collected.l1": { fr: "Nom et prénom", en: "First and last name" },
  "privacy.collected.l2": { fr: "Adresse email", en: "Email address" },
  "privacy.collected.l3": { fr: "Numéro de téléphone", en: "Phone number" },
  "privacy.collected.l4": { fr: "Message ou demande de devis", en: "Message or quote request" },
  "privacy.usage.h": { fr: "Utilisation des données", en: "Data usage" },
  "privacy.usage.p": { fr: "Vos données personnelles sont utilisées exclusivement pour :", en: "Your personal data is used exclusively for:" },
  "privacy.usage.l1": { fr: "Répondre à vos demandes de contact", en: "Responding to your contact requests" },
  "privacy.usage.l2": { fr: "Traiter vos demandes de devis", en: "Processing your quote requests" },
  "privacy.usage.l3": { fr: "Vous envoyer des informations relatives à vos projets", en: "Sending you information related to your projects" },
  "privacy.sharing.h": { fr: "Partage des données", en: "Data sharing" },
  "privacy.sharing.p": { fr: "Nous ne partageons pas vos données personnelles avec des tiers. Vos informations restent confidentielles et ne sont utilisées que par L'ESPACE pour répondre à vos demandes.", en: "We do not share your personal data with third parties. Your information remains confidential and is only used by L'ESPACE to respond to your requests." },
  "privacy.retention.h": { fr: "Conservation des données", en: "Data retention" },
  "privacy.retention.p": { fr: "Vos données sont conservées uniquement pendant la durée nécessaire au traitement de votre demande. Une fois votre demande traitée, les données peuvent être archivées pour des raisons administratives et légales.", en: "Your data is retained only for the time necessary to process your request. Once your request has been processed, the data may be archived for administrative and legal reasons." },
  "privacy.rights.h": { fr: "Vos droits", en: "Your rights" },
  "privacy.rights.p": { fr: "Conformément à la législation en vigueur, vous disposez des droits suivants :", en: "In accordance with applicable legislation, you have the following rights:" },
  "privacy.rights.l1": { fr: "Droit d'accès à vos données", en: "Right to access your data" },
  "privacy.rights.l2": { fr: "Droit de rectification de vos données", en: "Right to rectify your data" },
  "privacy.rights.l3": { fr: "Droit à l'effacement de vos données", en: "Right to delete your data" },
  "privacy.rights.l4": { fr: "Droit de limitation du traitement", en: "Right to restrict processing" },
  "privacy.rights.contact": { fr: "Pour exercer ces droits, contactez-nous à l'adresse : contact@lespace.bf", en: "To exercise these rights, contact us at: contact@lespace.bf" },
  "privacy.security.h": { fr: "Sécurité des données", en: "Data security" },
  "privacy.security.p": { fr: "Nous mettons en œuvre des mesures de sécurité appropriées pour protéger vos données contre tout accès non autorisé, modification, divulgation ou destruction.", en: "We implement appropriate security measures to protect your data against unauthorized access, alteration, disclosure or destruction." },
  "privacy.cookies.h": { fr: "Cookies", en: "Cookies" },
  "privacy.cookies.p": { fr: "Ce site utilise des cookies pour améliorer votre expérience de navigation et analyser le trafic. Vous pouvez accepter ou refuser les cookies via la bannière qui s'affiche lors de votre première visite. Vous pouvez également modifier vos préférences à tout moment.", en: "This site uses cookies to improve your browsing experience and analyze traffic. You can accept or reject cookies via the banner displayed on your first visit. You can also modify your preferences at any time." },
  "privacy.modifications.h": { fr: "Modifications de la politique", en: "Policy modifications" },
  "privacy.modifications.p": { fr: "Nous nous réservons le droit de modifier cette politique de confidentialité à tout moment. Les modifications seront publiées sur cette page.", en: "We reserve the right to modify this privacy policy at any time. Changes will be published on this page." },
  "privacy.contact.h": { fr: "Contact", en: "Contact" },
  "privacy.contact.p": { fr: "Pour toute question concernant cette politique de confidentialité ou vos données personnelles, contactez-nous :", en: "For any questions regarding this privacy policy or your personal data, contact us:" },

  /* ----- Cookies ----- */
  "cookies.title": { fr: "Nous utilisons des cookies", en: "We use cookies" },
  "cookies.text": { fr: "Nous utilisons des cookies pour améliorer votre expérience et analyser le trafic du site. En continuant, vous acceptez notre utilisation des cookies.", en: "We use cookies to improve your experience and analyze site traffic. By continuing, you accept our use of cookies." },
  "cookies.accept": { fr: "Accepter", en: "Accept" },
  "cookies.reject": { fr: "Refuser", en: "Reject" },
  "cookies.settings": { fr: "Paramètres", en: "Settings" },
  "cookies.analytics": { fr: "Cookies analytiques", en: "Analytics cookies" },
  "cookies.analytics.desc": { fr: "Ces cookies nous aident à comprendre comment les visiteurs utilisent notre site.", en: "These cookies help us understands how visitors use our site." },
  "cookies.marketing": { fr: "Cookies marketing", en: "Marketing cookies" },
  "cookies.marketing.desc": { fr: "Ces cookies sont utilisés pour personnaliser les publicités.", en: "These cookies are used to personalize ads." },
  "cookies.save": { fr: "Enregistrer les préférences", en: "Save preferences" },
  "contact.info.address.label": { fr: "Adresse", en: "Address" },
  "contact.info.address.value": { fr: "Secteur 23, Ouagadougou, Burkina Faso", en: "Secteur 23, Ouagadougou, Burkina Faso" },
  "contact.info.phone.label": { fr: "Téléphone", en: "Phone" },
  "contact.info.email.label": { fr: "E-mail", en: "Email" },
  "contact.info.hours.label": { fr: "Horaires", en: "Hours" },
  "contact.info.hours.value": { fr: "Lun – Ven : 8h – 18h · Sam : 9h – 13h", en: "Mon – Fri: 8am – 6pm · Sat: 9am – 1pm" },

  /* ----- CTA bandeau réutilisable ----- */
  "ctaband.h": { fr: "Construisons ensemble", en: "Let's build together" },
  "ctaband.p": { fr: "Une idée, un terrain, un projet ? Parlons-en dès aujourd'hui.", en: "An idea, a plot, a project? Let's talk today." },
  "ctaband.btn": { fr: "Demander un devis", en: "Request a quote" },
};

const LANG_KEY = "ds_lang";

function getLang() {
  try {
    return localStorage.getItem(LANG_KEY) || "fr";
  } catch (e) {
    return "fr";
  }
}

function setLang(lang) {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch (e) {
    /* localStorage indisponible (mode privé, ouverture locale en file://…) :
       on continue sans persistance plutôt que de planter le script. */
  }
  applyLang(lang);
}

function applyLang(lang) {
  document.documentElement.setAttribute("lang", lang);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const entry = DICT[key];
    if (!entry) return;
    el.textContent = entry[lang] || entry.fr;
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    const entry = DICT[key];
    if (!entry) return;
    el.innerHTML = entry[lang] || entry.fr;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    const entry = DICT[key];
    if (!entry) return;
    el.setAttribute("placeholder", entry[lang] || entry.fr);
  });

  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.classList.toggle("is-active", btn.getAttribute("data-lang") === lang);
  });

  // Permet aux autres scripts (portfolio, blog, témoignages) de re-rendre
  // leur contenu dynamique dans la nouvelle langue.
  document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
}

function initLangSwitch() {
  const current = getLang();
  applyLang(current);
  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.addEventListener("click", () => setLang(btn.getAttribute("data-lang")));
  });
}

document.addEventListener("DOMContentLoaded", initLangSwitch);
