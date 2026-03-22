# Portfolio — Plan de projet

> **Profil** : Software Engineer C++ / C# — Systèmes industriels & critiques
> **Stack** : Astro · TypeScript · Tailwind CSS
> **Style** : Moderne minimaliste · CV interactif
> **Langues du site** : Français / Anglais

---

## 1. SPECS — Spécifications fonctionnelles

### 1.1 Objectif du portfolio

Créer un CV interactif en ligne qui met en valeur un profil d'ingénieur logiciel
spécialisé C++/C# dans des environnements industriels, défense et semi-conducteurs.
Le portfolio doit servir d'outil de prospection professionnelle, principalement
orienté vers le marché suisse et international.

### 1.2 Sections et contenu

| # | Section | Description | Priorité |
|---|---------|-------------|----------|
| 1 | **Hero** | Titre, sous-titre, tagline, CTA ("Voir mon parcours" / "Télécharger CV") | P0 |
| 2 | **À propos** | Bio concise, positionnement, valeurs professionnelles, photo | P0 |
| 3 | **Timeline** | Parcours chronologique interactif : formation + expériences professionnelles | P0 |
| 4 | **Compétences** | Visualisation par catégories (langages, frameworks, outils, méthodologies) avec niveaux | P0 |
| 5 | **Projets pro** | Projets réalisés en entreprise (6 projets) avec contexte, techno, impact, rôle | P0 |
| 6 | **Projets perso** | Projets personnels / side projects. Section prête, contenu ajouté au fil du temps | P1 |
| 7 | **Achievements** | Métriques d'impact chiffrées (réduction temps de test, etc.) | P1 |
| 8 | **Contact** | Formulaire de contact + liens (LinkedIn, GitHub, email) | P0 |
| 9 | **CV PDF** | Bouton de téléchargement du CV au format PDF | P1 |

### 1.3 Fonctionnalités transversales

| Fonctionnalité | Description | Priorité |
|----------------|-------------|----------|
| **Dark / Light mode** | Toggle avec persistance (localStorage), respect `prefers-color-scheme` | P0 |
| **Responsive** | Mobile-first, breakpoints : mobile / tablette / desktop | P0 |
| **Animations** | Transitions subtiles au scroll (fade-in, slide), compteurs animés pour les métriques | P1 |
| **i18n FR / EN** | Tout le contenu disponible en français et anglais | P1 |
| **SEO** | Balises meta, Open Graph, sitemap, robots.txt, structured data | P0 |
| **Performance** | Score Lighthouse 90+ sur les 4 catégories | P0 |
| **Accessibilité** | Navigation clavier, ARIA labels, contraste suffisant (WCAG AA) | P1 |

### 1.4 Contenu par section — Détail

#### Hero
- Titre : "Software Engineer — C++ / C#"
- Sous-titre : "Systèmes industriels, défense & semi-conducteurs"
- 2 CTA : "Découvrir mon parcours" + "Télécharger mon CV"
- Effet visuel subtil (particules légères, gradient animé, ou effet typo)

#### Timeline interactive
Présentation chronologique verticale avec 2 tracks :

**Formation :**
- Licence Informatique — Université Paul Sabatier (2019–2022)
- Master Génie Logiciel — Université Paul Sabatier (2022–2024)

**Expérience :**
- HENSOLDT Nexeya France — C++/Qt Engineer — Stage + Alternance (04/2022–07/2024)
- Akkodis — Software Development Engineer — CDI (09/2024–11/2024)
- Davidson Consulting — C#/WPF Engineer — CDI (11/2024–09/2025)

Chaque entrée est cliquable/expandable pour afficher :
- Description du rôle
- Technologies utilisées
- Projets associés (liens vers la section projets)

#### Compétences — Visualisation

**Catégories :**
1. **Langages** : C++ (principal), C# (secondaire), Python (support)
2. **Frameworks / Libs** : Qt, WPF/.NET
3. **Bases de données** : MariaDB, MySQL
4. **Outils** : Git, CMake, Docker, Azure DevOps, VS Code, Visual Studio, Qt Creator
5. **Protocoles** : TCP/IP, SEMI GEM/GEM300/SECS-II
6. **Méthodologies** : Agile Scrum, Waterfall, Code reviews, Refactoring progressif
7. **Systèmes** : Linux (Ubuntu, Fedora), Windows
8. **Langues** : Français (natif), Anglais (professionnel)

**Mode de visualisation :** Tags groupés par catégorie avec indicateur de niveau
(barres, dots, ou labels : "primary" / "intermediate" / "comfortable").
Pas de pourcentages — les niveaux doivent être honnêtes et lisibles.

#### Projets professionnels — Cards

6 projets réalisés en entreprise :

| Projet | Techno | Impact clé |
|--------|--------|------------|
| Semiconductor Production Scheduler | C#/WPF, SEMI GEM | -20% temps d'intégration |
| Maritime Surveillance Software Suite | C++/Qt, MariaDB | Bug numérique critique corrigé |
| Automated Electronic Test Bench | Python, Qt | 1 jour → 30 min |
| TCP/IP Protocol Validation Tool | C++/Qt, zlib | Outil de validation interne |
| Urban Analytics Web App | Python/Flask, Vue.js | Full-stack interne |
| Autonomous Vehicle Digital Twin | ROS2, CARLA | Simulation capteurs |

Chaque projet affiche :
- Contexte / domaine
- Rôle et niveau d'autonomie
- Stack technique (badges)
- Défis techniques
- Décisions et raisonnement
- Résultats / impact mesurable
- Employeur et type de contrat (anonymisé si NDA)

#### Projets personnels — Cards

Section dédiée aux side projects et projets personnels.
Initialement vide, conçue pour être alimentée au fil du temps.

Chaque projet perso affiche :
- Nom et description courte
- Stack technique (badges)
- Lien GitHub / démo live
- Motivation / objectif d'apprentissage

Un état vide élégant est affiché tant qu'aucun projet n'est ajouté
(ex : message "Projets en cours... stay tuned" avec un CTA vers GitHub).

#### Achievements — Métriques animées

Compteurs animés au scroll :
- **-20%** temps d'intégration des modules (Semiconductor Scheduler)
- **1 jour → 30 min** durée des campagnes de test (Test Bench)
- **3 ans** d'expérience en systèmes industriels
- **6 projets** livrés dans 4 domaines différents

#### Contact
- Formulaire simple : Nom, Email, Message
- Service d'envoi : Formspree, Web3Forms, ou Resend
- Liens : LinkedIn, GitHub, Email direct

---

## 2. MÉTHODOLOGIE — Architecture & choix techniques

### 2.1 Stack technique

| Outil | Rôle | Justification |
|-------|------|---------------|
| **Astro 5.x** | Framework | SSG par défaut, excellent SEO, performances natives, Content Collections |
| **TypeScript** | Typage | Sécurité du code, autocomplétion, maintenabilité |
| **Tailwind CSS v4** | Styling | Utility-first, dark mode natif, responsive, pas de CSS custom lourd |
| **CSS Animations** | Animations | Natif, performant, pas de dépendance JS pour les transitions simples |
| **Astro Content Collections** | Données | Typage des données projets/expériences, markdown ou JSON |
| **Vercel** | Hébergement | Déploiement automatique, preview branches, analytics |

### 2.2 Architecture du projet

```
portfolio/
├── public/
│   ├── favicon.svg
│   ├── og-image.png
│   └── cv.pdf
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.astro          # Navigation + dark mode toggle
│   │   │   ├── Footer.astro          # Liens, copyright
│   │   │   └── Section.astro         # Wrapper de section réutilisable
│   │   ├── sections/
│   │   │   ├── Hero.astro
│   │   │   ├── About.astro
│   │   │   ├── Timeline.astro
│   │   │   ├── Skills.astro
│   │   │   ├── ProProjects.astro    # Projets professionnels
│   │   │   ├── PersoProjects.astro  # Projets personnels
│   │   │   ├── Achievements.astro
│   │   │   └── Contact.astro
│   │   └── ui/
│   │       ├── Button.astro
│   │       ├── Card.astro
│   │       ├── Badge.astro
│   │       ├── TimelineItem.astro
│   │       ├── ProjectCard.astro
│   │       ├── SkillCategory.astro
│   │       ├── Counter.astro          # Compteur animé (island)
│   │       └── ThemeToggle.astro      # Dark/light (island)
│   ├── content/
│   │   ├── config.ts                  # Schemas Zod pour Content Collections
│   │   ├── pro-projects/              # 1 fichier par projet professionnel
│   │   ├── perso-projects/            # 1 fichier par projet personnel
│   │   └── experience/               # 1 fichier par expérience
│   ├── data/
│   │   ├── skills.ts                  # Données compétences structurées
│   │   ├── education.ts               # Formation
│   │   └── achievements.ts            # Métriques
│   ├── i18n/
│   │   ├── ui.fr.json                 # Labels UI en français
│   │   ├── ui.en.json                 # Labels UI en anglais
│   │   └── utils.ts                   # Helper i18n
│   ├── layouts/
│   │   └── BaseLayout.astro           # HTML head, meta, OG, fonts
│   ├── pages/
│   │   ├── index.astro                # Page principale FR (défaut)
│   │   └── en/
│   │       └── index.astro            # Page principale EN
│   └── styles/
│       └── global.css                 # @tailwind directives, custom properties
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
├── package.json
└── PLAN.md
```

### 2.3 Principes de développement

| Principe | Application |
|----------|-------------|
| **Content-driven** | Toutes les données (projets, XP, skills) dans des fichiers structurés, pas en dur dans les composants |
| **Component-based** | Chaque section = 1 composant Astro isolé et testable |
| **Mobile-first** | Design pensé mobile d'abord, enrichi pour desktop |
| **Progressive enhancement** | Le site fonctionne sans JS ; les islands (compteurs, toggle) sont des améliorations |
| **Zero JS by default** | Astro n'envoie pas de JS sauf pour les islands interactives explicites |
| **Semantic HTML** | Balises appropriées (section, article, nav, time) pour l'accessibilité et le SEO |

### 2.4 Design system minimaliste

- **Palette** : 2 couleurs neutres (fond/texte) + 1 accent (bleu technique ou cyan)
- **Typographie** : 1 font sans-serif (Inter ou Geist) + 1 monospace pour les éléments tech (JetBrains Mono)
- **Espacement** : Échelle Tailwind standard (4, 8, 12, 16, 24, 32, 48, 64, 96)
- **Coins arrondis** : `rounded-lg` (8px) pour les cards, `rounded-full` pour les badges
- **Ombres** : Subtiles, uniquement sur les cards et en mode light
- **Transitions** : `transition-all duration-300 ease-in-out` par défaut

---

## 3. ROADMAP — Phases d'implémentation

### Phase 0 : Setup (Fondations)
**Durée estimée : ~1 session**

- [x] Initialiser le projet Astro avec TypeScript
- [x] Configurer Tailwind CSS v4
- [x] Créer le `BaseLayout.astro` (head, meta, fonts)
- [x] Implémenter le `Header.astro` avec navigation smooth-scroll
- [x] Implémenter le `Footer.astro`
- [x] Mettre en place le dark/light mode (ThemeToggle island)
- [x] Configurer le responsive skeleton
- [x] Mettre en place la structure de dossiers

**Livrable :** Squelette navigable avec header, footer, dark mode fonctionnel.

---

### Phase 1 : Hero + About + Contact
**Durée estimée : ~1 session**

- [x] Section Hero (titre, sous-titre, CTAs, effet visuel subtil)
- [x] Section About (bio, positionnement, valeurs)
- [x] Section Contact (formulaire + liens)
- [x] SEO de base (meta tags, OG, favicon)
- [x] Responsive de toutes les sections

**Livrable :** Landing page fonctionnelle avec Hero, About et Contact.

---

### Phase 2 : CV Interactif (Timeline + Compétences)
**Durée estimée : ~2 sessions**

- [x] Structurer les données d'expérience et de formation (Content Collections ou data/)
- [x] Section Timeline interactive (vertical, expandable)
- [x] Section Compétences (catégories, badges, niveaux)
- [x] Section Achievements (compteurs animés, métriques)
- [x] Animations au scroll (Intersection Observer)
- [x] Responsive et accessibilité

**Livrable :** CV interactif complet avec timeline, skills et achievements.

---

### Phase 3 : Projets
**Durée estimée : ~1-2 sessions**

- [x] Structurer les données projets pro (Content Collection `pro-projects/`)
- [x] Structurer les données projets perso (Content Collection `perso-projects/`)
- [x] Section Projets professionnels avec cards (grille responsive)
- [x] Section Projets personnels avec cards + état vide élégant
- [x] Détail expandable ou modale par projet
- [ ] Filtres par domaine ou technologie (optionnel)
- [x] Badges technologiques
- [x] Responsive

**Livrable :** Deux sections projets distinctes (pro + perso), perso avec empty state.

---

### Phase 4 : i18n + Polish
**Durée estimée : ~1-2 sessions**

- [x] Mettre en place le système i18n (FR par défaut, EN en option)
- [x] Traduire tout le contenu en anglais
- [x] Sélecteur de langue dans le header
- [x] Animations et transitions finales
- [x] CV PDF à télécharger
- [ ] Audit Lighthouse et optimisations (images, fonts, lazy loading)
- [x] Sitemap + robots.txt
- [ ] Tests cross-browser et mobile

**Livrable :** Portfolio finalisé, bilingue, performant, prêt à déployer.

---

### Phase 5 : Déploiement
**Durée estimée : ~1 session**

- [ ] Configurer le repo Git + GitHub
- [ ] Déployer sur Vercel (ou Netlify / Cloudflare Pages)
- [ ] Connecter un nom de domaine custom (optionnel)
- [ ] Vérifier le déploiement (SSL, redirections, performance)
- [ ] Open Graph preview test (LinkedIn, Twitter)

**Livrable :** Portfolio en production, accessible publiquement.

---

## 4. RÉSUMÉ

| Aspect | Choix |
|--------|-------|
| Framework | Astro 5.x (SSG) |
| Langage | TypeScript |
| Styling | Tailwind CSS v4 |
| Animations | CSS natif + Intersection Observer |
| Contenu | Content Collections / data files |
| i18n | FR (défaut) + EN |
| Hébergement | Vercel |
| Design | Minimaliste, dark/light, 1 accent color |
| Sections | Hero, About, Timeline, Skills, Projets pro, Projets perso, Achievements, Contact |
| Cible | Recruteurs Suisse/international, postes C++/C# industriel |
