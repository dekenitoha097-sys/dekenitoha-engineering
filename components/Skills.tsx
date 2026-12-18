"use client";

import "./Skills.css";
import Link from "next/link";
import { useTranslation } from "@/lib/i18n";
import type { TranslationKey } from "@/lib/i18n/translations";
import {
  ArrowRight,
  BrainCircuit,
  Code2,
  Database,
  Network,
  Server,
  ShieldCheck,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { portfolioSkillCategories } from "@/lib/skills";

const categoryIcons: Record<string, { devicon?: string; Icon?: LucideIcon }> = {
  languages: { devicon: "devicon-cplusplus-plain colored" },
  frameworks: { Icon: Code2 },
  networks: { Icon: Network },
  systems: { devicon: "devicon-windows8-plain colored" },
  databases: { devicon: "devicon-mysql-plain colored", Icon: Database },
  cybersecurity: { Icon: ShieldCheck },
  tools: { Icon: Wrench },
  devtools: { Icon: Wrench },
  ai: { Icon: BrainCircuit },
  softskills: { Icon: Users },
};

export default function Skills() {
  const { t, locale } = useTranslation();
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});

  return (
    <section className="skills" id="skills" aria-labelledby="skills-heading">
      <div className="skills-container">
        <header className="skills-header">
          <span className="eyebrow">
            {t("skills.eyebrow" as TranslationKey)}
          </span>
          <h2 id="skills-heading" className="skills-title">
            {t("skills.title" as TranslationKey)}{" "}
            <span className="skills-title-highlight">
              {t("skills.titleHighlight" as TranslationKey)}
            </span>
          </h2>
          <p className="skills-description">
            {t("skills.description" as TranslationKey)}
          </p>
        </header>

        <div className="skills-grid">
          {portfolioSkillCategories.map((cat, i) => {
            const categoryIcon = categoryIcons[cat.key];
            const Icon = categoryIcon.Icon;
            return (
              <article
                key={cat.key}
                className={`skills-card skills-card-${cat.key}`}
                style={{ animationDelay: `${0.15 + i * 0.1}s` }}
              >
                <div className="skills-card-icon">
                  {categoryIcon.devicon ? (
                    <i className={categoryIcon.devicon} aria-hidden="true" />
                  ) : Icon ? (
                    <Icon size={24} aria-hidden="true" />
                  ) : (
                    <Server size={24} aria-hidden="true" />
                  )}
                </div>
                <h3 className="skills-card-title">
                  {t(`skills.cat.${cat.key}` as TranslationKey)}
                </h3>
                <div className="skills-card-techs">
                  {(expandedCategories[cat.key] ? cat.skills : cat.skills.slice(0, 6)).map((skill) => (
                    <span key={skill.name} className="skills-tag">
                      {skill.iconSrc && <img src={skill.iconSrc} alt="" aria-hidden="true" />}
                      {locale === "en" ? skill.nameEn ?? skill.name : skill.name}
                    </span>
                  ))}
                </div>
                {cat.skills.length > 6 && (
                  <button
                    type="button"
                    className="skills-expand-btn"
                    aria-expanded={Boolean(expandedCategories[cat.key])}
                    onClick={() => setExpandedCategories((current) => ({ ...current, [cat.key]: !current[cat.key] }))}
                  >
                    {t(expandedCategories[cat.key] ? "skills.showLess" as TranslationKey : "skills.showAll" as TranslationKey)}
                  </button>
                )}
              </article>
            );
          })}
        </div>

        <div className="skills-cta-wrapper">
          <Link href="/skills" className="btn btn-ghost skills-cta">
            {t("skills.seeMore" as TranslationKey)}
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
