"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useTranslation } from "@/lib/i18n";
import "./HomeSectionReturn.css";

interface HomeSectionReturnProps {
  section: "about" | "education" | "skills" | "projects" | "certifications" | "blog" | "creations" | "cv" | "contact" | "hero";
}

const sectionLabels = {
  fr: {
    skills: "Compétences",
    about: "À propos",
    education: "Éducation",
    projects: "Projets",
    certifications: "Certifications",
    blog: "Blog",
    creations: "Créations",
    cv: "CV",
    contact: "Contact",
    hero: "Accueil",
  },
  en: {
    skills: "Skills",
    about: "About",
    education: "Education",
    projects: "Projects",
    certifications: "Certifications",
    blog: "Blog",
    creations: "Creations",
    cv: "CV",
    contact: "Contact",
    hero: "Home",
  },
};

export default function HomeSectionReturn({ section }: HomeSectionReturnProps) {
  const { locale } = useTranslation();
  const label = sectionLabels[locale][section];
  const homeSection = section === "cv" || section === "hero" ? "hero" : section;
  const accessibleLabel = locale === "fr"
    ? `Retourner à l’accueil, section ${label}, pour continuer le parcours`
    : `Return to the home page ${label} section to continue exploring`;

  return (
    <Link
      href={`/#${homeSection}`}
      className="home-section-return"
      aria-label={accessibleLabel}
      title={accessibleLabel}
    >
      <ArrowLeft size={17} aria-hidden="true" />
      <span>{locale === "fr" ? "Continuer sur l’accueil" : "Continue from home"}</span>
    </Link>
  );
}
