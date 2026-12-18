// =============================================
// 🌍 Traductions — Fusion automatique
// Chaque fichier est dans lib/i18n/translations/
// =============================================

import common from "./translations/common";
import hero from "./translations/hero";
import about from "./translations/about";
import skills from "./translations/skills";
import education from "./translations/education";
import projects from "./translations/projects";
import cv from "./translations/cv";
import certifications from "./translations/certifications";
import blog from "./translations/blog";
import contact from "./translations/contact";
import footer from "./translations/footer";
import creative from "./translations/creative";

export const languages = ["fr", "en"] as const;
export type Locale = (typeof languages)[number];

const translations = {
  fr: {
    ...common.fr,
    ...hero.fr,
    ...about.fr,
    ...skills.fr,
    ...education.fr,
    ...projects.fr,
    ...cv.fr,
    ...certifications.fr,
    ...blog.fr,
    ...contact.fr,
    ...footer.fr,
    ...creative.fr,
  },
  en: {
    ...common.en,
    ...hero.en,
    ...about.en,
    ...skills.en,
    ...education.en,
    ...projects.en,
    ...cv.en,
    ...certifications.en,
    ...blog.en,
    ...contact.en,
    ...footer.en,
    ...creative.en,
  },
} as const;

export type TranslationKey = keyof (typeof translations)["fr"];
export default translations;
