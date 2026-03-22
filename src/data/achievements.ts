import type { Bilingual } from "../i18n/types";

export interface Achievement {
  target: number;
  suffix: string;
  label: Bilingual;
  description: Bilingual;
}

export const achievements: Achievement[] = [
  {
    target: 20,
    suffix: "%",
    label: {
      fr: "Temps d'intégration réduit",
      en: "Integration time reduced",
    },
    description: {
      fr: "Réduction du temps d'intégration des modules de production, confirmée par les intégrateurs",
      en: "Reduction of production module integration time, confirmed by integrators",
    },
  },
  {
    target: 30,
    suffix: "min",
    label: {
      fr: "Campagnes de test",
      en: "Test campaigns",
    },
    description: {
      fr: "Durée des campagnes de test réduite de plus d'1 jour à moins de 30 minutes",
      en: "Test campaign duration reduced from over 1 day to under 30 minutes",
    },
  },
  {
    target: 3,
    suffix: "+",
    label: {
      fr: "Années d'expérience",
      en: "Years of experience",
    },
    description: {
      fr: "Alternance, stage et CDI dans les systèmes industriels, la défense et les semi-conducteurs",
      en: "Apprenticeship, internship, and permanent roles in industrial systems, defense, and semiconductors",
    },
  },
  {
    target: 6,
    suffix: "",
    label: {
      fr: "Projets livrés",
      en: "Projects delivered",
    },
    description: {
      fr: "Logiciels livrés dans des environnements industriels, défense et R&D interne",
      en: "Software delivered in industrial, defense, and internal R&D environments",
    },
  },
];
