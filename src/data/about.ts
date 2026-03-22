import type { Bilingual } from "../i18n/types";

export interface Highlight {
  icon: "cpu" | "code" | "users" | "trending-up";
  title: Bilingual;
  description: Bilingual;
}

export const highlights: Highlight[] = [
  {
    icon: "cpu",
    title: {
      fr: "Systèmes complexes",
      en: "Complex systems",
    },
    description: {
      fr: "C++ et C# dans des environnements industriels, défense et semi-conducteurs avec des contraintes fortes de fiabilité et performance.",
      en: "C++ and C# in industrial, defense, and semiconductor environments with strong reliability and performance constraints.",
    },
  },
  {
    icon: "code",
    title: {
      fr: "Ownership technique",
      en: "Technical ownership",
    },
    description: {
      fr: "Développement autonome de composants logiciels de bout en bout : conception, implémentation, validation, documentation.",
      en: "Autonomous end-to-end software component development: design, implementation, validation, documentation.",
    },
  },
  {
    icon: "users",
    title: {
      fr: "Collaboration directe",
      en: "Direct collaboration",
    },
    description: {
      fr: "Interaction directe avec les clients et intégrateurs, retours positifs sur la qualité technique et le professionnalisme.",
      en: "Direct interaction with clients and integrators, positive feedback on technical quality and professionalism.",
    },
  },
  {
    icon: "trending-up",
    title: {
      fr: "Amélioration continue",
      en: "Continuous improvement",
    },
    description: {
      fr: "Rigueur croissante en architecture logicielle, qualité de code et processus de développement.",
      en: "Growing rigor in software architecture, code quality, and development processes.",
    },
  },
];
