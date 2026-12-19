"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useTranslation } from "@/lib/i18n";
import "./HomeSectionReturn.css";

interface HomeSectionReturnProps {
  section: "skills" | "projects" | "certifications" | "blog" | "creations";
}

const sectionLabels = {
  fr: {
    skills: "Compétences",
    projects: "Projets",
    certifications: "Certifications",
    blog: "Blog",
    creations: "Créations",
  },
  en: {
    skills: "Skills",
    projects: "Projects",
    certifications: "Certifications",
    blog: "Blog",
    creations: "Creations",
  },
};

export default function HomeSectionReturn({ section }: HomeSectionReturnProps) {
  const { locale } = useTranslation();
  const label = sectionLabels[locale][section];
  const accessibleLabel = locale === "fr"
    ? `Retourner à l’accueil, section ${label}, pour continuer le parcours`
    : `Return to the home page ${label} section to continue exploring`;

  return (
    <Link
      href={`/#${section}`}
      className="home-section-return"
      aria-label={accessibleLabel}
      title={accessibleLabel}
    >
      <ArrowLeft size={17} aria-hidden="true" />
      <span>{locale === "fr" ? "Continuer sur l’accueil" : "Continue from home"}</span>
    </Link>
  );
}
