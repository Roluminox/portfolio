import type { Bilingual } from "../i18n/types";

export interface Education {
  institution: string;
  location: string;
  degree: Bilingual;
  dateStart: string;
  dateEnd: string;
}

export const education: Education[] = [
  {
    institution: "Université Paul Sabatier",
    location: "Toulouse, France",
    degree: {
      fr: "Master Informatique — Génie Logiciel",
      en: "MSc Computer Science — Software Engineering",
    },
    dateStart: "2022-09",
    dateEnd: "2024-07",
  },
  {
    institution: "Université Paul Sabatier",
    location: "Toulouse, France",
    degree: {
      fr: "Licence Informatique",
      en: "BSc Computer Science",
    },
    dateStart: "2019-09",
    dateEnd: "2022-07",
  },
];
