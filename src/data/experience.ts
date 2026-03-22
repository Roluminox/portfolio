import type { Bilingual } from "../i18n/types";

export interface Experience {
  employer: string;
  location: string;
  contractType: Bilingual;
  roleTitle: Bilingual;
  dateStart: string;
  dateEnd: string;
  description: Bilingual;
  technologies: string[];
  highlights: Bilingual[];
}

export const experiences: Experience[] = [
  {
    employer: "Davidson Consulting",
    location: "Montauban, France",
    contractType: { fr: "CDI", en: "Permanent" },
    roleTitle: {
      fr: "Ingénieur logiciel C# / WPF",
      en: "C# / WPF Software Engineer",
    },
    dateStart: "2024-11",
    dateEnd: "2025-09",
    description: {
      fr: "Développement d'un logiciel d'ordonnancement de production pour l'industrie des semi-conducteurs, intégrant les standards SEMI pour la communication avec les équipements.",
      en: "Development of a production scheduling software for the semiconductor industry, integrating SEMI standards for equipment communication.",
    },
    technologies: ["C#", "WPF", ".NET", "SEMI GEM", "GEM300", "SECS-II"],
    highlights: [
      {
        fr: "Conception et refactoring de modules logiciels",
        en: "Design and refactoring of software modules",
      },
      {
        fr: "Intégration des standards de communication SEMI",
        en: "Integration of SEMI communication standards",
      },
      {
        fr: "Débogage de race conditions et problèmes de synchronisation",
        en: "Debugging race conditions and synchronization issues",
      },
      {
        fr: "Rédaction de documentation technique pour les intégrateurs",
        en: "Writing technical documentation for integrators",
      },
    ],
  },
  {
    employer: "Akkodis",
    location: "Toulouse, France",
    contractType: { fr: "CDI", en: "Permanent" },
    roleTitle: {
      fr: "Ingénieur développement logiciel",
      en: "Software Development Engineer",
    },
    dateStart: "2024-09",
    dateEnd: "2024-11",
    description: {
      fr: "Projets internes R&D : application web d'analytics urbain (Python/Flask/Vue.js) et jumeau numérique de véhicule autonome (ROS2/CARLA).",
      en: "Internal R&D projects: urban analytics web application (Python/Flask/Vue.js) and autonomous vehicle digital twin (ROS2/CARLA).",
    },
    technologies: ["Python", "Flask", "Vue.js", "MySQL", "ROS2", "CARLA"],
    highlights: [
      {
        fr: "Développement full-stack backend et frontend",
        en: "Full-stack backend and frontend development",
      },
      {
        fr: "Intégration de pipelines de capteurs (LiDAR, caméra, GPS)",
        en: "Integration of sensor pipelines (LiDAR, camera, GPS)",
      },
      {
        fr: "Environnement de simulation réaliste",
        en: "Realistic simulation environment",
      },
    ],
  },
  {
    employer: "HENSOLDT Nexeya France",
    location: "Toulouse, France",
    contractType: { fr: "Alternance + Stage", en: "Apprenticeship + Internship" },
    roleTitle: {
      fr: "Ingénieur logiciel C++ / Qt",
      en: "C++ / Qt Software Engineer",
    },
    dateStart: "2022-04",
    dateEnd: "2024-07",
    description: {
      fr: "Développement et modernisation de logiciels pour la surveillance maritime, banc de test électronique automatisé et outil de validation protocolaire TCP/IP.",
      en: "Development and modernization of software for maritime surveillance, automated electronic test bench, and TCP/IP protocol validation tool.",
    },
    technologies: ["C++", "Qt", "SQL", "MariaDB", "Python", "TCP/IP", "zlib"],
    highlights: [
      {
        fr: "Refactoring UI/UX d'applications C++/Qt pour la défense",
        en: "UI/UX refactoring of C++/Qt applications for defense",
      },
      {
        fr: "Conception d'un banc de test automatisé (solo)",
        en: "Design of an automated test bench (solo)",
      },
      {
        fr: "Développement d'un serveur TCP multi-clients",
        en: "Development of a multi-client TCP server",
      },
      {
        fr: "Validation des interfaces par des opérateurs expérimentés",
        en: "Interface validation by experienced operators",
      },
    ],
  },
];
