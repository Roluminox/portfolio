import type { Bilingual } from "../i18n/types";

export interface ProProject {
  name: string;
  domain: Bilingual;
  context: Bilingual;
  role: Bilingual;
  teamSize: Bilingual;
  autonomy: Bilingual;
  technologies: string[];
  challenges: Bilingual[];
  responsibilities: Bilingual[];
  decisions: Bilingual[];
  impact: Bilingual[];
  employer: string;
  contractType: Bilingual;
  dateStart: string;
  dateEnd: string;
}

export const proProjects: ProProject[] = [
  {
    name: "Semiconductor Production Scheduler",
    domain: { fr: "Industrie & Semi-conducteurs", en: "Industry & Semiconductors" },
    context: {
      fr: "Développement d'une application d'ordonnancement de production pour l'industrie des semi-conducteurs, intégrant les standards SEMI pour la communication avec les équipements.",
      en: "Development of a production scheduling application for the semiconductor industry, integrating SEMI standards for equipment communication.",
    },
    role: { fr: "Ingénieur logiciel C# / WPF", en: "C# / WPF Software Engineer" },
    teamSize: { fr: "2–4 personnes", en: "2–4 people" },
    autonomy: { fr: "Élevée", en: "High" },
    technologies: ["C# / WPF", ".NET", "SEMI GEM / GEM300 / SECS-II"],
    challenges: [
      {
        fr: "Réactivité quasi temps-réel dans les workflows de production",
        en: "Near real-time responsiveness in production workflows",
      },
      {
        fr: "Multithreading complexe et problèmes de synchronisation",
        en: "Complex multithreading and synchronization issues",
      },
      {
        fr: "Communication robuste avec les équipements industriels",
        en: "Robust communication with industrial equipment",
      },
    ],
    responsibilities: [
      {
        fr: "Conception et refactoring de modules logiciels",
        en: "Design and refactoring of software modules",
      },
      {
        fr: "Intégration des standards de communication SEMI",
        en: "Integration of SEMI communication standards",
      },
      {
        fr: "Débogage de race conditions et problèmes de blocage",
        en: "Debugging race conditions and deadlocks",
      },
      {
        fr: "Rédaction de documentation technique pour les intégrateurs",
        en: "Writing technical documentation for integrators",
      },
    ],
    decisions: [
      {
        fr: "Priorité à la robustesse et la maintenabilité plutôt qu'aux optimisations court terme",
        en: "Prioritizing robustness and maintainability over short-term optimizations",
      },
      {
        fr: "Modules structurés pour isoler la gestion protocolaire de la logique métier",
        en: "Structured modules to isolate protocol handling from business logic",
      },
    ],
    impact: [
      {
        fr: "Réduction du temps d'intégration des modules de ~20% selon les retours intégrateurs",
        en: "~20% reduction in module integration time according to integrator feedback",
      },
      {
        fr: "Amélioration de la stabilité et de la prédictibilité des workflows de production",
        en: "Improved stability and predictability of production workflows",
      },
    ],
    employer: "Davidson Consulting",
    contractType: { fr: "CDI", en: "Permanent" },
    dateStart: "2024-11",
    dateEnd: "2025-09",
  },
  {
    name: "Maritime Surveillance Software Suite",
    domain: { fr: "Défense & Systèmes critiques", en: "Defense & Critical Systems" },
    context: {
      fr: "Développement et modernisation de logiciels opérateur utilisés dans la surveillance maritime et des contextes de défense.",
      en: "Development and modernization of operator software used in maritime surveillance and defense contexts.",
    },
    role: { fr: "Ingénieur logiciel C++ / Qt", en: "C++ / Qt Software Engineer" },
    teamSize: { fr: "Petite équipe", en: "Small team" },
    autonomy: { fr: "Élevée", en: "High" },
    technologies: ["C++ / Qt", "SQL / MariaDB"],
    challenges: [
      {
        fr: "Gestion de données critiques dans des applications opérateur",
        en: "Handling critical data in operator applications",
      },
      {
        fr: "Maintien de l'utilisabilité en conditions de stress",
        en: "Maintaining usability under stress conditions",
      },
      {
        fr: "Modernisation d'une UI et architecture legacy",
        en: "Modernizing legacy UI and architecture",
      },
      {
        fr: "Investigation de problèmes subtils de cohérence numérique",
        en: "Investigating subtle numerical consistency issues",
      },
    ],
    responsibilities: [
      {
        fr: "Refactoring UI/UX et modernisation d'applications C++/Qt",
        en: "UI/UX refactoring and modernization of C++/Qt applications",
      },
      {
        fr: "Résolution de tickets fonctionnels et techniques",
        en: "Resolution of functional and technical tickets",
      },
      {
        fr: "Validation de l'UI avec des opérateurs expérimentés",
        en: "UI validation with experienced operators",
      },
      {
        fr: "Refonte de la base de données et améliorations MVC",
        en: "Database redesign and MVC improvements",
      },
      {
        fr: "Production de documentation technique structurée",
        en: "Production of structured technical documentation",
      },
    ],
    decisions: [
      {
        fr: "Clarté et cohérence UI pour réduire la charge cognitive des opérateurs",
        en: "UI clarity and consistency to reduce operator cognitive load",
      },
      {
        fr: "Validation des changements d'interface avec des utilisateurs terrain expérimentés",
        en: "Validating interface changes with experienced field users",
      },
      {
        fr: "Investigation et correction d'un bug subtil d'arrondi causant une dérive progressive des POI sur les cartes",
        en: "Investigation and fix of a subtle rounding bug causing progressive POI drift on maps",
      },
    ],
    impact: [
      {
        fr: "Améliorations UI validées par des opérateurs terrain expérimentés",
        en: "UI improvements validated by experienced field operators",
      },
      {
        fr: "Correction d'un bug numérique ancien et difficile à détecter affectant la précision cartographique",
        en: "Fix of a long-standing, hard-to-detect numerical bug affecting cartographic accuracy",
      },
      {
        fr: "Amélioration de la fiabilité et de la confiance dans les données visuelles opérationnelles",
        en: "Improved reliability and trust in operational visual data",
      },
    ],
    employer: "HENSOLDT Nexeya France",
    contractType: { fr: "Alternance + Stage", en: "Apprenticeship + Internship" },
    dateStart: "2022-04",
    dateEnd: "2024-07",
  },
  {
    name: "Automated Electronic Test Bench",
    domain: { fr: "Test & Validation", en: "Testing & Validation" },
    context: {
      fr: "Conception et implémentation d'un banc de test automatisé pour cartes électroniques, remplaçant des procédures manuelles longues et chronophages.",
      en: "Design and implementation of an automated test bench for electronic boards, replacing long and time-consuming manual procedures.",
    },
    role: { fr: "Ingénieur logiciel Python / Qt", en: "Python / Qt Software Engineer" },
    teamSize: { fr: "Solo", en: "Solo" },
    autonomy: { fr: "Très élevée", en: "Very high" },
    technologies: ["Python", "Qt", "Instruments de laboratoire"],
    challenges: [
      {
        fr: "Communication fiable avec les instruments de laboratoire",
        en: "Reliable communication with laboratory instruments",
      },
      {
        fr: "Conception de séquences de test reproductibles et automatisées",
        en: "Design of reproducible and automated test sequences",
      },
      {
        fr: "Rendre la création de tests accessible aux non-experts",
        en: "Making test creation accessible to non-experts",
      },
    ],
    responsibilities: [
      {
        fr: "Conception de l'architecture de test et des workflows",
        en: "Design of test architecture and workflows",
      },
      {
        fr: "Contrôle d'instruments via scripts Python",
        en: "Instrument control via Python scripts",
      },
      {
        fr: "Développement d'interfaces de monitoring et de contrôle",
        en: "Development of monitoring and control interfaces",
      },
      {
        fr: "Conception et implémentation d'une abstraction façade de test",
        en: "Design and implementation of a test facade abstraction",
      },
      {
        fr: "Génération de procédures et rapports de test automatisés",
        en: "Automated test procedure and report generation",
      },
    ],
    decisions: [
      {
        fr: "Introduction d'une couche façade pour abstraire la complexité matérielle",
        en: "Introduction of a facade layer to abstract hardware complexity",
      },
      {
        fr: "Système conçu pour permettre à des non-experts de créer des tests en toute sécurité",
        en: "System designed to allow non-experts to safely create tests",
      },
      {
        fr: "Automatisation des tâches manuelles répétitives pour améliorer la fiabilité",
        en: "Automation of repetitive manual tasks to improve reliability",
      },
    ],
    impact: [
      {
        fr: "Réduction de la durée des campagnes de test de plus d'un jour à moins de 30 minutes",
        en: "Test campaign duration reduced from over one day to under 30 minutes",
      },
      {
        fr: "Permettre à des utilisateurs non spécialistes de définir et exécuter des scénarios de test",
        en: "Enabling non-specialist users to define and execute test scenarios",
      },
      {
        fr: "Amélioration significative de la reproductibilité et réduction des erreurs humaines",
        en: "Significant improvement in reproducibility and reduction of human errors",
      },
    ],
    employer: "HENSOLDT Nexeya France",
    contractType: { fr: "Alternance + Stage", en: "Apprenticeship + Internship" },
    dateStart: "2022-04",
    dateEnd: "2024-07",
  },
  {
    name: "TCP/IP Protocol Validation Tool",
    domain: { fr: "Défense & Systèmes de test", en: "Defense & Test Systems" },
    context: {
      fr: "Développement d'un outil de monitoring et validation TCP/IP pour l'analyse protocolaire interne.",
      en: "Development of a TCP/IP monitoring and validation tool for internal protocol analysis.",
    },
    role: { fr: "Ingénieur logiciel C++ / Qt", en: "C++ / Qt Software Engineer" },
    teamSize: { fr: "Solo", en: "Solo" },
    autonomy: { fr: "Très élevée", en: "Very high" },
    technologies: ["C++ / Qt", "TCP/IP", "zlib"],
    challenges: [
      {
        fr: "Streaming et parsing de données en temps réel",
        en: "Real-time data streaming and parsing",
      },
      {
        fr: "Conception robuste d'un serveur multi-clients",
        en: "Robust design of a multi-client server",
      },
      {
        fr: "Gestion des flux de compression et décompression",
        en: "Handling compression and decompression streams",
      },
    ],
    responsibilities: [
      {
        fr: "Conception d'un serveur TCP multi-clients",
        en: "Design of a multi-client TCP server",
      },
      {
        fr: "Implémentation du parsing de données en temps réel",
        en: "Implementation of real-time data parsing",
      },
      {
        fr: "Intégration de la compression et décompression",
        en: "Integration of compression and decompression",
      },
      {
        fr: "Développement d'une UI de monitoring Qt",
        en: "Development of a Qt monitoring UI",
      },
    ],
    decisions: [
      {
        fr: "Séparation des couches réseau, parsing et UI pour la maintenabilité",
        en: "Separation of network, parsing, and UI layers for maintainability",
      },
      {
        fr: "Gestion défensive des erreurs pour éviter les crashs système",
        en: "Defensive error handling to prevent system crashes",
      },
    ],
    impact: [
      {
        fr: "Validation efficace des protocoles internes",
        en: "Efficient validation of internal protocols",
      },
      {
        fr: "Amélioration de la visibilité et des capacités de débogage pour les ingénieurs",
        en: "Improved visibility and debugging capabilities for engineers",
      },
    ],
    employer: "HENSOLDT Nexeya France",
    contractType: { fr: "Alternance + Stage", en: "Apprenticeship + Internship" },
    dateStart: "2022-04",
    dateEnd: "2024-07",
  },
  {
    name: "Urban Analytics Web Application",
    domain: { fr: "Data / Application web", en: "Data / Web Application" },
    context: {
      fr: "Projet interne R&D : application web full-stack d'analytics urbain avec tableaux de bord interactifs.",
      en: "Internal R&D project: full-stack urban analytics web application with interactive dashboards.",
    },
    role: { fr: "Ingénieur développement logiciel", en: "Software Development Engineer" },
    teamSize: { fr: "Équipe", en: "Team" },
    autonomy: { fr: "Standard", en: "Standard" },
    technologies: ["Python", "Flask", "Vue.js", "MySQL"],
    challenges: [
      {
        fr: "Livraison bout-en-bout (backend, frontend, base de données)",
        en: "End-to-end delivery (backend, frontend, database)",
      },
      {
        fr: "Clarté des flux de données et des dashboards",
        en: "Clarity of data flows and dashboards",
      },
    ],
    responsibilities: [
      {
        fr: "Implémentation du backend et du frontend",
        en: "Backend and frontend implementation",
      },
      {
        fr: "Conception UI/UX pour les vues d'analyse",
        en: "UI/UX design for analytics views",
      },
      {
        fr: "Gestion du schéma de base de données et des requêtes",
        en: "Database schema and query management",
      },
    ],
    decisions: [],
    impact: [],
    employer: "Akkodis",
    contractType: { fr: "CDI", en: "Permanent" },
    dateStart: "2024-09",
    dateEnd: "2024-11",
  },
  {
    name: "Autonomous Vehicle Digital Twin",
    domain: { fr: "Simulation / Robotique", en: "Simulation / Robotics" },
    context: {
      fr: "Projet interne R&D : jumeau numérique pour véhicules autonomes utilisant ROS2 et CARLA dans un environnement de simulation réaliste.",
      en: "Internal R&D project: digital twin for autonomous vehicles using ROS2 and CARLA in a realistic simulation environment.",
    },
    role: { fr: "Ingénieur développement logiciel", en: "Software Development Engineer" },
    teamSize: { fr: "Équipe", en: "Team" },
    autonomy: { fr: "Standard", en: "Standard" },
    technologies: ["ROS2", "CARLA", "Linux", "Unreal Engine"],
    challenges: [
      {
        fr: "Intégration de pipelines de capteurs (LiDAR, caméra, GPS)",
        en: "Sensor pipeline integration (LiDAR, camera, GPS)",
      },
      {
        fr: "Intégration dans un environnement de simulation réaliste",
        en: "Integration into a realistic simulation environment",
      },
    ],
    responsibilities: [
      {
        fr: "Intégration des pipelines LiDAR, caméra et GPS",
        en: "Integration of LiDAR, camera, and GPS pipelines",
      },
      {
        fr: "Travail dans un environnement de simulation réaliste",
        en: "Working in a realistic simulation environment",
      },
    ],
    decisions: [],
    impact: [],
    employer: "Akkodis",
    contractType: { fr: "CDI", en: "Permanent" },
    dateStart: "2024-09",
    dateEnd: "2024-11",
  },
];
