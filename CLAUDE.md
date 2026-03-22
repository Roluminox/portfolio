# CLAUDE.md — Directives de développement

## Projet

Portfolio / CV interactif pour un Software Engineer C++ / C# spécialisé en systèmes industriels, défense et semi-conducteurs. Le site cible des recruteurs en Suisse et à l'international.

Voir `PLAN.md` pour les specs complètes, la méthodologie et la roadmap.
Les données du profil sont dans `dossier de compétences/` (fichiers JSON).

## Stack technique

- **Framework** : Astro 5.x (SSG)
- **Langage** : TypeScript (strict)
- **Styling** : Tailwind CSS v4
- **Animations** : CSS natif + Intersection Observer (pas de librairie JS)
- **Données** : Astro Content Collections (projets, expériences) + fichiers `src/data/` (skills, education, achievements)
- **i18n** : FR (langue par défaut) + EN
- **Hébergement** : Vercel

## Architecture

```
src/
├── components/
│   ├── layout/       # Header, Footer, Section wrapper
│   ├── sections/     # Hero, About, Timeline, Skills, ProProjects, PersoProjects, Achievements, Contact
│   └── ui/           # Button, Card, Badge, TimelineItem, ProjectCard, Counter, ThemeToggle
├── content/          # Content Collections (pro-projects/, perso-projects/, experience/) + config.ts
├── data/             # Fichiers TS de données statiques (skills, education, achievements)
├── i18n/             # ui.fr.json, ui.en.json, utils.ts
├── layouts/          # BaseLayout.astro
├── pages/            # index.astro (FR), en/index.astro (EN)
└── styles/           # global.css
```

## Conventions de code

### Nommage
- **Composants Astro** : PascalCase (`ProjectCard.astro`)
- **Fichiers de données** : snake_case (`skills.ts`, `education.ts`)
- **Variables / fonctions TS** : camelCase
- **CSS classes custom** : kebab-case
- **Fichiers i18n** : `ui.{lang}.json`

### TypeScript
- Mode strict activé. Pas de `any`.
- Interfaces préférées aux types pour les objets de données.
- Exporter les interfaces depuis les fichiers de données pour les réutiliser dans les composants.

### Composants Astro
- Chaque section du site = 1 fichier dans `src/components/sections/`.
- Les composants UI réutilisables vont dans `src/components/ui/`.
- Pas de JS dans les composants Astro sauf si c'est une island interactive (`client:load` ou `client:visible`).
- Les islands interactives se limitent à : ThemeToggle, Counter (compteurs animés), et éventuellement les filtres projets.
- Props typées via l'interface `Props` dans le frontmatter.

### Tailwind CSS
- Mobile-first : écrire le style mobile par défaut, utiliser `md:` et `lg:` pour enrichir.
- Dark mode via la classe `dark` (class strategy).
- Utiliser les utilitaires Tailwind en priorité. CSS custom uniquement pour les animations `@keyframes` ou les cas impossibles autrement.
- Pas de `@apply` sauf dans `global.css` pour des styles de base (body, headings).
- Palette : neutres (slate/zinc) + 1 accent (à définir, bleu/cyan technique).

### Données et contenu
- **Ne jamais hardcoder** du contenu (textes, projets, compétences) dans les composants. Toujours lire depuis `src/content/` ou `src/data/`.
- Les données du profil source sont dans `dossier de compétences/*.json`. Les transformer en fichiers structurés dans `src/content/` et `src/data/` lors de l'implémentation.
- Respecter les NDA : ne jamais mentionner de noms de clients anonymisés dans le dossier de compétences. Utiliser les descriptions génériques fournies.
- **Deux collections de projets distinctes** :
  - `src/content/pro-projects/` : projets réalisés en entreprise (données issues du dossier de compétences).
  - `src/content/perso-projects/` : projets personnels / side projects. Initialement vide, alimenté au fil du temps.
- La section "Projets perso" doit avoir un **empty state élégant** quand aucun projet n'est encore ajouté (message + lien GitHub).

### i18n
- Langue par défaut : FR (route `/`).
- Anglais : route `/en/`.
- Les labels UI sont dans `src/i18n/ui.{lang}.json`.
- Le contenu des projets et expériences est bilingue dans les Content Collections (champ `lang` ou dossiers séparés).
- Helper `t()` dans `src/i18n/utils.ts` pour récupérer les traductions.

## Design system

- **Palette** : 2 neutres (fond/texte) + 1 accent. Dark et light mode.
- **Typographie** : Inter (sans-serif) + JetBrains Mono (monospace pour les éléments tech).
- **Arrondis** : `rounded-lg` (cards), `rounded-full` (badges/pills).
- **Ombres** : subtiles, mode light uniquement (`shadow-sm` ou `shadow-md`).
- **Transitions** : `transition-all duration-300 ease-in-out` par défaut.
- **Espacement** : échelle Tailwind standard, pas de valeurs arbitraires sauf exception justifiée.

## Performance et accessibilité

- Cible : Lighthouse 90+ sur les 4 catégories.
- Zero JS par défaut (Astro island architecture). JS uniquement pour les islands déclarées.
- Images : formats modernes (WebP/AVIF), lazy loading, dimensions explicites.
- Fonts : preload, `font-display: swap`.
- HTML sémantique : `<section>`, `<article>`, `<nav>`, `<time>`, `<h1>`-`<h6>` hiérarchiques.
- ARIA labels sur les éléments interactifs (toggle, boutons icônes).
- Navigation clavier fonctionnelle.
- Contraste WCAG AA minimum.

## Règles de développement

### Faire
- Lire les fichiers du `dossier de compétences/` pour toute question sur le contenu du profil.
- Consulter `PLAN.md` avant d'implémenter une section pour vérifier les specs.
- Tester le responsive sur mobile, tablette et desktop.
- Vérifier le dark mode pour chaque composant créé.
- Utiliser les Content Collections d'Astro avec des schémas Zod pour valider les données.
- Garder les composants simples et focalisés (single responsibility).

### Ne pas faire
- Ne pas ajouter de framework JS (React, Vue, Svelte) sauf besoin absolu d'interactivité complexe.
- Ne pas utiliser de librairies d'animation JS (GSAP, Framer Motion) — CSS natif suffit.
- Ne pas créer de fichiers de documentation non demandés.
- Ne pas ajouter de fonctionnalités hors scope du PLAN.md sans validation.
- Ne pas utiliser de pourcentages pour les niveaux de compétence (pas de "85% C++").
- Ne pas divulguer les noms de clients sous NDA — utiliser les descriptions génériques.
- Ne pas sur-ingénierer : ce portfolio est un site statique simple, pas une application complexe.

## Git

- Commits en anglais, format conventionnel : `feat:`, `fix:`, `style:`, `refactor:`, `docs:`, `chore:`.
- Un commit par unité logique de travail.
- Ne pas commit les fichiers du `dossier de compétences/` (données source privées).
- Ajouter `dossier de compétences/` au `.gitignore`.
