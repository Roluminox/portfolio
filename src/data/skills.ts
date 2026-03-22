import type { Bilingual } from "../i18n/types";

export type SkillLevel =
  | "primary"
  | "secondary"
  | "support"
  | "advanced"
  | "intermediate"
  | "comfortable";

export interface Skill {
  name: string;
  level: SkillLevel;
}

export type SkillIcon =
  | "code"
  | "layers"
  | "monitor"
  | "database"
  | "wrench"
  | "window"
  | "plug"
  | "clipboard";

export interface SkillCategory {
  label: Bilingual;
  icon: SkillIcon;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    label: { fr: "Langages", en: "Languages" },
    icon: "code",
    skills: [
      { name: "C++17/20", level: "primary" },
      { name: "C# / .NET", level: "secondary" },
      { name: "Python", level: "support" },
      { name: "SQL", level: "intermediate" },
    ],
  },
  {
    label: { fr: "Frameworks & UI", en: "Frameworks & UI" },
    icon: "layers",
    skills: [
      { name: "Qt / QtWidgets", level: "intermediate" },
      { name: "WPF / XAML", level: "intermediate" },
      { name: "Flask", level: "comfortable" },
      { name: "Vue.js", level: "comfortable" },
    ],
  },
  {
    label: { fr: "Systèmes & OS", en: "Systems & OS" },
    icon: "monitor",
    skills: [
      { name: "Windows", level: "advanced" },
      { name: "Linux (Ubuntu, Fedora)", level: "comfortable" },
    ],
  },
  {
    label: { fr: "Bases de données", en: "Databases" },
    icon: "database",
    skills: [
      { name: "MariaDB / MySQL", level: "intermediate" },
    ],
  },
  {
    label: { fr: "Outils & CI/CD", en: "Tools & CI/CD" },
    icon: "wrench",
    skills: [
      { name: "Git", level: "advanced" },
      { name: "CMake", level: "intermediate" },
      { name: "Azure DevOps", level: "intermediate" },
      { name: "Docker", level: "comfortable" },
    ],
  },
  {
    label: { fr: "IDEs", en: "IDEs" },
    icon: "window",
    skills: [
      { name: "Visual Studio", level: "advanced" },
      { name: "Qt Creator", level: "intermediate" },
      { name: "VS Code", level: "advanced" },
    ],
  },
  {
    label: { fr: "Protocoles & Standards", en: "Protocols & Standards" },
    icon: "plug",
    skills: [
      { name: "SEMI GEM / GEM300", level: "intermediate" },
      { name: "SECS-II", level: "intermediate" },
      { name: "TCP/IP", level: "intermediate" },
    ],
  },
  {
    label: { fr: "Méthodologies", en: "Methodologies" },
    icon: "clipboard",
    skills: [
      { name: "Agile Scrum", level: "intermediate" },
      { name: "Waterfall", level: "intermediate" },
      { name: "Code reviews", level: "advanced" },
      { name: "Documentation technique", level: "advanced" },
    ],
  },
];
