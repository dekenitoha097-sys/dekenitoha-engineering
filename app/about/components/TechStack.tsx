"use client";

import { useTranslation } from "@/lib/i18n";
import type { TranslationKey } from "@/lib/i18n/translations";
import {
  BrainCircuit,
  Code2,
  Database,
  Network,
  Server,
  ShieldCheck,
  Wrench,
  Users,
  type LucideIcon,
} from "lucide-react";
import { portfolioSkillCategories } from "@/lib/skills";
import { useState } from "react";
import "./TechStack.css";

const fallbackIcons: Record<string, LucideIcon> = {
  languages: Code2,
  frameworks: Code2,
  networks: Network,
  systems: Server,
  databases: Database,
  cybersecurity: ShieldCheck,
  tools: Wrench,
  devtools: Wrench,
  ai: BrainCircuit,
  softskills: Users,
};

export default function TechStack() {
  const { t, locale } = useTranslation();
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});

  return (
    <section className="techstack-section">
      <div className="techstack-container">
        <div className="techstack-header">
          <span className="eyebrow">
            {t("aboutPage.tech.eyebrow" as TranslationKey)}
          </span>
          <h2 className="techstack-title">
            {t("aboutPage.tech.title" as TranslationKey)}{" "}
            <span className="techstack-title-highlight">
              {t("aboutPage.tech.titleHighlight" as TranslationKey)}
            </span>
          </h2>
        </div>

        <div className="techstack-grid">
          {portfolioSkillCategories.map((category, catIndex) => (
            <div
              key={category.key}
              className="techstack-category"
              style={{ animationDelay: `${0.2 + catIndex * 0.1}s` }}
            >
              <h3 className="techstack-category-title">
                {t(`skills.cat.${category.key}` as TranslationKey)}
              </h3>
              <div className="techstack-pills">
                {(expandedCategories[category.key] ? category.skills : category.skills.slice(0, 6)).map((skill) => {
                  const Icon = fallbackIcons[category.key];
                  return (
                    <span key={skill.name} className="techstack-pill">
                      {skill.iconSrc ? (
                        <img src={skill.iconSrc} alt="" aria-hidden="true" className="techstack-pill-icon techstack-pill-image" />
                      ) : skill.devicon ? (
                        <i className={`${skill.devicon} techstack-pill-icon`} />
                      ) : (
                        <Icon size={16} className="techstack-pill-icon" />
                      )}
                      {locale === "en" ? skill.nameEn ?? skill.name : skill.name}
                    </span>
                  );
                })}
              </div>
              {category.skills.length > 6 && (
                <button
                  type="button"
                  className="techstack-expand-btn"
                  aria-expanded={Boolean(expandedCategories[category.key])}
                  onClick={() => setExpandedCategories((current) => ({ ...current, [category.key]: !current[category.key] }))}
                >
                  {t(expandedCategories[category.key] ? "skills.showLess" as TranslationKey : "skills.showAll" as TranslationKey)}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
