# L'ESPACE — Site Vitrine Architecture & BTP

Site vitrine multi-pages, bilingue (FR/EN), pour L'ESPACE (architecture & BTP — Ouagadougou). HTML / CSS / JavaScript pur, aucun framework, aucune dépendance à installer.

---

## 📋 Table des Matières

1. [Structure du Projet](#structure-du-projet)
2. [Démarrage Local](#démarrage-local)
3. [Guide de Modification](#guide-de-modification)
   - [Modifier data.js](#modifier-datajs)
   - [Gérer les Illustrations](#gérer-les-illustrations)
   - [Modifier les Traductions](#modifier-les-traductions)
   - [Changer les Images](#changer-les-images)
   - [Modifier les Couleurs et Styles](#modifier-les-couleurs-et-styles)
4. [Configuration Formspree](#configuration-formspree)
5. [Déploiement](#déploiement)
6. [Maintenance et Mises à Jour](#maintenance-et-mises-à-jour)

---

## 📁 Structure du Projet

```
L'ESPACE/
├── index.html                    # Page d'accueil
├── about.html                     # À propos (histoire, valeurs, équipe)
├── services.html                  # Services (conception, suivi de chantier, BTP)
├── portfolio.html                 # Réalisations (filtrable par catégorie)
├── blog.html                      # Actualités (articles en lecture modale)
├── contact.html                   # Contact + formulaire de devis
├── mentions-legales.html          # Mentions légales
├── politique-confidentialite.html  # Politique de confidentialité
├── css/
│   └── style.css                  # Tout le design (couleurs, typo, mise en page)
├── js/
│   ├── i18n.js                    # Dictionnaire de traduction FR/EN
│   ├── data.js                    # Projets, témoignages, équipe, articles de blog
│   ├── illustrations.js           # Génère les visuels SVG (façades, vignettes, avatars)
│   ├── portfolio.js               # Grille de réalisations + filtres + lightbox
│   ├── blog.js                    # Grille d'articles + lecture en modal
│   ├── team.js                    # Grille équipe
│   ├── testimonials.js            # Carrousel de témoignages
│   ├── contact.js                 # Validation + envoi du formulaire de devis
│   ├── newsletter.js              # Gestion du formulaire newsletter
│   ├── cookies.js                 # Gestion des cookies consentement
│   └── main.js                    # Menu mobile, scroll, animations, footer
├── images/                        # Vos images réelles (à créer)
└── README.md                      # Ce fichier
```

---

## 🚀 Démarrage Local

**Important :** Certains navigateurs (Chrome en particulier) bloquent le stockage local quand on ouvre un fichier HTML directement en double-cliquant (`file://...`). Le sélecteur de langue (FR/EN) ne mémorisera alors pas votre choix d'une page à l'autre.

### Options pour tester localement :

**Option 1 - Live Server (VS Code) :**
1. Installez l'extension "Live Server" dans VS Code
2. Clic droit sur `index.html` → "Open with Live Server"
3. Le site s'ouvre automatiquement sur `http://127.0.0.1:5500`

**Option 2 - Python :**
```bash
cd c:\Users\USER\Downloads\dev-solutions
python -m http.server 8000
# Puis ouvrez http://localhost:8000
```

**Option 3 - Node.js :**
```bash
cd c:\Users\USER\Downloads\dev-solutions
npx serve
# Puis ouvrez l'URL affichée
```

Une fois déployé sur un hébergement réel, tout fonctionne normalement.

---

## 🛠️ Guide de Modification

### Modifier data.js

Le fichier `js/data.js` contient toutes les données dynamiques du site. C'est le fichier principal à modifier pour mettre à jour le contenu.

#### Structure de data.js

```javascript
const TEAM_MEMBERS = [      // Équipe
  {
    initials: "JD",
    name: { fr: "Jean Dupont", en: "John Doe" },
    role: { fr: "Architecte", en: "Architect" },
    bio: { fr: "Bio en français", en: "Bio in English" },
  }
];

const PORTFOLIO_ITEMS = [   // Projets portfolio
  {
    id: "villa-wendkuuni",
    category: "residential",
    title: { fr: "Villa Wendkuuni", en: "Wendkuuni Villa" },
    location: { fr: "Ouagadougou", en: "Ouagadougou" },
    year: "2024",
    surface: "450 m²",
    excerpt: { fr: "Description courte", en: "Short description" },
  }
];

const TESTIMONIALS = [      // Témoignages
  {
    initials: "AB",
    name: { fr: "Amadou B.", en: "Amadou B." },
    role: { fr: "Client", en: "Client" },
    text: { fr: "Témoignage FR", en: "Testimonial EN" },
  }
];

const BLOG_POSTS = [        // Articles blog
  {
    id: "bioclimatique",
    category: "conseils",
    title: { fr: "Architecture bioclimatique", en: "Bioclimatic Architecture" },
    date: "2024-03-15",
    excerpt: { fr: "Résumé article", en: "Article excerpt" },
    body: { fr: "Contenu complet...", en: "Full content..." },
  }
];
```

#### Comment modifier :

**Ajouter un membre d'équipe :**
```javascript
{
  initials: "AB",           // 2 lettres pour l'avatar généré
  name: { fr: "Nom Complet", en: "Full Name" },
  role: { fr: "Titre FR", en: "Title EN" },
  bio: { fr: "Bio FR", en: "Bio EN" },
}
```

**Ajouter un projet portfolio :**
```javascript
{
  id: "projet-unique",      // ID unique (sans espaces, minuscules)
  category: "residential",  // residential, commercial, institutional, renovation
  title: { fr: "Titre FR", en: "Title EN" },
  location: { fr: "Lieu FR", en: "Location EN" },
  year: "2024",
  surface: "200 m²",
  excerpt: { fr: "Description courte", en: "Short description" },
}
```

**Ajouter un article blog :**
```javascript
{
  id: "article-unique",     // ID unique
  category: "conseils",     // conseils, tendances, savoir-faire
  title: { fr: "Titre FR", en: "Title EN" },
  date: "2024-03-15",       // Format YYYY-MM-DD
  excerpt: { fr: "Résumé", en: "Excerpt" },
  body: { fr: "<p>Contenu HTML complet...</p>", en: "<p>Full HTML content...</p>" },
}
```

**Supprimer un élément :**
- Supprimez simplement l'objet correspondant dans le tableau
- Pour l'équipe : supprimez l'objet dans `TEAM_MEMBERS`
- Pour les projets : supprimez l'objet dans `PORTFOLIO_ITEMS`
- Pour le blog : supprimez l'objet dans `BLOG_POSTS`

---

### Gérer les Illustrations

Le site utilise des illustrations SVG générées par code dans `js/illustrations.js`. C'est un système automatique qui crée des visuels sans avoir besoin d'images externes.

#### Fonctions disponibles dans illustrations.js

```javascript
buildingSVG({ uid, category, seed })  // Génère une façade de bâtiment
blogThumbSVG(category, uid)           // Génère une vignette d'article
avatarSVG(initials)                   // Génère un avatar équipe
```

#### Comment ça marche

- **buildingSVG** : Génère automatiquement une façade stylisée selon la catégorie (residential, commercial, institutional)
- **blogThumbSVG** : Génère des vignettes pour les articles selon leur catégorie
- **avatarSVG** : Génère des avatars avec les initiales des membres d'équipe

#### Passer à de vraies images

**Étape 1 :** Créez un dossier `images/` à la racine du projet
```
L'ESPACE/
├── images/
│   ├── buildings/
│   │   ├── projet1.jpg
│   │   └── projet2.jpg
│   ├── team/
│   │   ├── membre1.jpg
│   │   └── membre2.jpg
│   └── blog/
│       ├── article1.jpg
│       └── article2.jpg
```

**Étape 2 :** Modifiez les fichiers JS correspondants

**Pour portfolio.js :**
```javascript
// Remplacez ceci :
container.innerHTML = buildingSVG({ uid: item.id, category: item.category, seed: i });

// Par ceci :
container.innerHTML = `<img src="images/buildings/${item.id}.jpg" alt="${item.title.fr}">`;
```

**Pour team.js :**
```javascript
// Remplacez ceci :
avatar.innerHTML = avatarSVG(member.initials);

// Par ceci :
avatar.innerHTML = `<img src="images/team/${member.initials}.jpg" alt="${member.name.fr}">`;
```

**Pour blog.js :**
```javascript
// Remplacez ceci :
thumb.innerHTML = blogThumbSVG(post.category, post.id);

// Par ceci :
thumb.innerHTML = `<img src="images/blog/${post.id}.jpg" alt="${post.title.fr}">`;
```

---

### Modifier les Traductions

Toutes les traductions sont centralisées dans `js/i18n.js`.

#### Structure de i18n.js

```javascript
const TRANSLATIONS = {
  "nav.home": { fr: "Accueil", en: "Home" },
  "nav.about": { fr: "À propos", en: "About" },
  "contact.info.phone": { fr: "+226 00 00 00 00", en: "+226 00 00 00 00" },
  // ...
};
```

#### Comment modifier une traduction

1. Ouvrez `js/i18n.js`
2. Trouvez la clé correspondante (ex: `"nav.home"`)
3. Modifiez le texte `fr` et/ou `en`
4. Sauvegardez, les changements s'appliquent immédiatement

#### Ajouter une nouvelle traduction

1. Ajoutez une nouvelle clé dans `i18n.js` :
```javascript
"ma.nouvelle.cle": { fr: "Texte FR", en: "Text EN" },
```

2. Utilisez-la dans le HTML avec l'attribut `data-i18n` :
```html
<span data-i18n="ma.nouvelle.cle">Texte par défaut</span>
```

---

### Changer les Images

#### Image d'accueil (badge)

Dans `index.html`, ligne ~107 :
```html
<img src="images/buildings/bougainvillier.jpg" alt="image">
```
Remplacez `bougainvillier.jpg` par votre image.

#### Logo

Dans chaque fichier HTML, remplacez le bloc `.brand-mark` :
```html
<span class="brand-mark">LS</span>
```
Par une image :
```html
<img src="images/logo.png" alt="L'ESPACE Logo" class="brand-mark">
```

#### Images de fond

Les images de fond sont définies dans `css/style.css`. Cherchez les propriétés `background-image` et remplacez les URLs.

---

### Modifier les Couleurs et Styles

Tous les styles sont dans `css/style.css`.

#### Variables CSS (lignes 1-50)

```css
:root {
  --gold-700: #b8860b;
  --gold-900: #8b6914;
  --green-700: #2d6a4f;
  --green-900: #1b4332;
  --text-on-dark: #f8f9fa;
  --text-on-dark-muted: #adb5bd;
  /* ... */
}
```

**Pour changer la couleur principale :**
1. Modifiez `--gold-700` et `--gold-900` pour la couleur or
2. Modifiez `--green-700` et `--green-900` pour la couleur verte

#### Modifier des sections spécifiques

**Header :** Cherchez `.site-header`
**Footer :** Cherchez `.site-footer`
**Hero sections :** Cherchez `.page-hero`
**Boutons :** Cherchez `.btn`

---

## 📧 Configuration Formspree

Le site utilise Formspree pour les formulaires (contact et newsletter).

### Formulaires configurés

**Formulaire de devis (contact.html) :**
- Endpoint : `https://formspree.io/f/xpqgroqo`
- Champs : name, email, phone, message

**Formulaire newsletter (toutes les pages) :**
- Endpoint : `https://formspree.io/f/xwvdbwdr`
- Champs : email, language

### Modifier les endpoints Formspree

**Pour changer l'endpoint du formulaire de contact :**
1. Ouvrez `contact.html`
2. Cherchez le formulaire avec `data-quote-form`
3. Modifiez l'attribut `action` :
```html
<form data-quote-form action="https://formspree.io/f/VOTRE_NOUVELLE_ID" method="POST">
```

**Pour changer l'endpoint de la newsletter :**
1. Ouvrez chaque fichier HTML (index.html, about.html, blog.html, etc.)
2. Cherchez le formulaire avec `data-newsletter-form`
3. Modifiez l'attribut `action` :
```html
<form data-newsletter-form action="https://formspree.io/f/VOTRE_NOUVELLE_ID" method="POST">
```

### Créer un nouveau formulaire Formspree

1. Allez sur [formspree.io](https://formspree.io)
2. Connectez-vous ou créez un compte
3. Cliquez sur "New Form"
4. Donnez un nom au formulaire
5. Configurez les champs requis
6. Copiez l'endpoint fourni (format : `https://formspree.io/f/XXXXX`)
7. Collez-le dans les fichiers HTML comme indiqué ci-dessus

### Fonctionnement du formulaire de contact

Le formulaire utilise AJAX avec fallback vers soumission native :
- **AJAX réussi** : Formulaire vidé, message de succès affiché
- **AJAX échoué** : Fallback vers soumission native (redirection Formspree)
- **SessionStorage** : Détecte les soumissions réussies pour vider le formulaire après redirection

---

## 🌐 Déploiement

Ce site est 100% statique et peut être déployé sur n'importe quel hébergement.

### Option 1 : Netlify (Recommandé)

1. Créez un compte sur [netlify.com](https://netlify.com)
2. Glissez-déposez le dossier du projet dans Netlify
3. Le site est en ligne en quelques secondes

### Option 2 : Vercel

1. Créez un compte sur [vercel.com](https://vercel.com)
2. Installez Vercel CLI : `npm i -g vercel`
3. Dans le dossier du projet : `vercel`
4. Suivez les instructions

### Option 3 : GitHub Pages

1. Créez un repository GitHub
2. Uploadez tous les fichiers
3. Allez dans Settings → Pages
4. Sélectionnez la branche `main`
5. Le site est disponible à `https://votre-username.github.io/nom-du-repo`

### Option 4 : Hébergement classique (FTP)

1. Utilisez un client FTP (FileZilla, WinSCP)
2. Connectez-vous à votre hébergeur
3. Uploadez tous les fichiers dans le dossier `public_html` ou `www`
4. Le site est immédiatement accessible

### Vérifications avant déploiement

- [ ] Remplacer les numéros de téléphone et emails par les vrais
- [ ] Configurer les liens réseaux sociaux
- [ ] Vérifier les endpoints Formspree
- [ ] Tester tous les formulaires
- [ ] Vérifier les traductions FR/EN
- [ ] Optimiser les images si vous en utilisez
- [ ] Tester sur mobile et desktop

---

## 🔧 Maintenance et Mises à Jour

### Ajouter un nouveau projet

1. Ouvrez `js/data.js`
2. Ajoutez un objet dans `PORTFOLIO_ITEMS`
3. Sauvegardez
4. Le projet apparaît automatiquement dans portfolio.html

### Ajouter un nouvel article de blog

1. Ouvrez `js/data.js`
2. Ajoutez un objet dans `BLOG_POSTS`
3. Sauvegardez
4. L'article apparaît automatiquement dans blog.html

### Ajouter un membre d'équipe

1. Ouvrez `js/data.js`
2. Ajoutez un objet dans `TEAM_MEMBERS`
3. Sauvegardez
4. Le membre apparaît automatiquement dans about.html

### Modifier un texte existant

**Texte statique (dans HTML) :**
- Ouvrez le fichier HTML correspondant
- Modifiez directement le texte

**Texte traduit (FR/EN) :**
- Ouvrez `js/i18n.js`
- Modifiez la traduction correspondante

### Mettre à jour les mentions légales

1. Ouvrez `mentions-legales.html`
2. Modifiez les informations de l'entreprise
3. Sauvegardez

### Mettre à jour la politique de confidentialité

1. Ouvrez `politique-confidentialite.html`
2. Modifiez selon vos besoins
3. Sauvegardez

---

## 📞 Support

Pour toute question ou problème :
- Vérifiez d'abord ce README
- Consultez les commentaires dans les fichiers JS
- Testez localement avant déploiement

---

## 📄 Licence

Ce projet est propriété de L'ESPACE. Toute reproduction ou utilisation non autorisée est interdite.
