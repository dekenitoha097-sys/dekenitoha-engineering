"use client";

import { useState } from "react";
import {
  Code2,
  BrainCircuit,
  Database,
  Network,
  Server,
  ShieldCheck,
  Wrench,
  Users,
  type LucideIcon,
} from "lucide-react";
import { portfolioSkillCategories } from "@/lib/skills";
import Header from "@/components/Header";
import HomeSectionReturn from "@/components/HomeSectionReturn";
import { useTranslation } from "@/lib/i18n";
import type { TranslationKey } from "@/lib/i18n/translations";
import "./skills-page.css";

interface SkillItem {
  name: string;
  nameEn?: string;
  devicon?: string;
  iconSrc?: string;
}

interface SkillCategory {
  key: (typeof portfolioSkillCategories)[number]["key"];
  titleKey: string;
  skills: SkillItem[];
}

const skillCategories: SkillCategory[] = portfolioSkillCategories.map((category) => ({
  ...category,
  titleKey: `skills.cat.${category.key}`,
}));

const fallbackIcons: Record<SkillCategory["key"], LucideIcon> = {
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

export default function SkillsPage() {
  const { t, locale } = useTranslation();
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});

  const filterTabs = [
    { key: "all", labelKey: "skillsPage.filter.all" },
    ...skillCategories.map((cat) => ({ key: cat.key, labelKey: cat.titleKey })),
  ];

  const filteredCategories =
    activeFilter === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.key === activeFilter);

  return (
    <main className="portfolio-page">
      <div className="hero-shell">
        <Header />
        <HomeSectionReturn section="skills" />

        <section className="sp-hero">
          <div className="sp-hero-container">
            <span className="eyebrow">
              {t("skillsPage.eyebrow" as TranslationKey)}
            </span>
            <h1 className="sp-hero-title">
              {t("skillsPage.title" as TranslationKey)}{" "}
              <span className="sp-hero-highlight">
                {t("skillsPage.titleHighlight" as TranslationKey)}
              </span>
            </h1>
            <p className="sp-hero-intro">
              {t("skillsPage.intro" as TranslationKey)}
            </p>

            <div className="sp-filters">
              {filterTabs.map((tab) => (
                <button
                  key={tab.key}
                  className={`sp-filter-btn ${activeFilter === tab.key ? "active" : ""}`}
                  onClick={() => setActiveFilter(tab.key)}
                >
                  {t(tab.labelKey as TranslationKey)}
                </button>
              ))}
            </div>
          </div>
        </section>

        <div className="sp-categories">
          {filteredCategories.map((cat, catIdx) => (
            <section
              key={cat.titleKey}
              className={`sp-category sp-category-${cat.key}`}
              style={{ animationDelay: `${0.1 + catIdx * 0.1}s` }}
            >
              <div className="sp-category-heading">
                <h2 className="sp-category-title">{t(cat.titleKey as TranslationKey)}</h2>
                <span className="sp-category-count" aria-label={`${t(cat.titleKey as TranslationKey)}: ${cat.skills.length}`}>
                  {String(cat.skills.length).padStart(2, "0")}
                </span>
              </div>
              <div className="sp-skills-list">
                {(expandedCategories[cat.key] ? cat.skills : cat.skills.slice(0, 6)).map((skill, skillIdx) => (
                  <article
                    key={skill.name}
                    className="sp-skill-card"
                    style={{ animationDelay: `${0.2 + catIdx * 0.1 + skillIdx * 0.05}s` }}
                  >
                    <div className="sp-skill-top">
                      <div className="sp-skill-icon">
                        <SkillIcon skill={skill} category={cat.key} />
                      </div>
                      <div className="sp-skill-info">
                        <h3 className="sp-skill-name">{locale === "en" ? skill.nameEn ?? skill.name : skill.name}</h3>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              {cat.skills.length > 6 && (
                <button
                  type="button"
                  className="sp-show-more"
                  aria-expanded={Boolean(expandedCategories[cat.key])}
                  onClick={() => setExpandedCategories((current) => ({ ...current, [cat.key]: !current[cat.key] }))}
                >
                  {t(expandedCategories[cat.key] ? "skills.showLess" as TranslationKey : "skills.showAll" as TranslationKey)}
                </button>
              )}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

function SkillIcon({ skill, category }: { skill: SkillItem; category: SkillCategory["key"] }) {
  if (skill.iconSrc) return <img src={skill.iconSrc} alt="" aria-hidden="true" />;
  if (skill.devicon) return <i className={skill.devicon} aria-hidden="true" />;
  const Icon = fallbackIcons[category];
  return <Icon size={24} aria-hidden="true" />;
}
