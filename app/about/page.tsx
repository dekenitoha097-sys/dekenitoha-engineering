"use client";

import Header from "@/components/Header";
import HomeSectionReturn from "@/components/HomeSectionReturn";
import Timeline from "./components/Timeline";
import TechStack from "./components/TechStack";
import { useTranslation } from "@/lib/i18n";
import type { TranslationKey } from "@/lib/i18n/translations";
import { MapPin, Sparkles } from "lucide-react";
import "./about-page.css";

export default function AboutPage() {
  const { t, locale } = useTranslation();

  const highlights = [1, 2, 3];

  const stats = [
    { valueKey: "about.stat.projects.value", labelKey: "about.stat.projects" },
    { valueKey: "about.stat.experience.value", labelKey: "about.stat.experience" },
    { valueKey: "about.stat.technologies.value", labelKey: "about.stat.technologies" },
    { valueKey: "about.stat.satisfaction.value", labelKey: "about.stat.satisfaction" },
  ] as const;

  return (
    <main className="portfolio-page">
      <div className="hero-shell">
        <Header />
        <HomeSectionReturn section="about" />

        <section className="about-page-hero">
          <div className="about-page-hero-container">
            <span className="eyebrow">
              {t("aboutPage.hero.eyebrow" as TranslationKey)}
            </span>
            <h1 className="about-page-hero-title">
              {t("aboutPage.hero.title" as TranslationKey)}{" "}
              <span className="about-page-hero-highlight">
                {t("aboutPage.hero.titleHighlight" as TranslationKey)}
              </span>
            </h1>
            <p className="about-page-hero-bio">
              {t("aboutPage.hero.bio" as TranslationKey)}
            </p>
            <div className="about-page-hero-meta">
              <span className="about-page-meta-item">
                <MapPin size={16} />
                {t("aboutPage.hero.location" as TranslationKey)}
              </span>
              <span className="about-page-meta-item status">
                <Sparkles size={16} />
                {t("aboutPage.hero.status" as TranslationKey)}
              </span>
            </div>
          </div>
        </section>

        <section
          className="about-page-highlights"
          aria-label={locale === "fr" ? "Points clés du profil" : "Profile highlights"}
        >
          <div className="about-page-highlights-grid">
            {highlights.map((id) => (
              <article key={id} className="about-page-highlight-card">
                <h2 className="about-page-highlight-title">
                  {t(`aboutPage.highlight.${id}.title` as TranslationKey)}
                </h2>
                <p className="about-page-highlight-text">
                  {t(`aboutPage.highlight.${id}.text` as TranslationKey)}
                </p>
              </article>
            ))}
          </div>

          <div
            className="about-page-kpis"
            aria-label={locale === "fr" ? "Repères du parcours" : "Profile overview"}
          >
            {stats.map(({ valueKey, labelKey }) => (
              <article key={labelKey} className="about-page-kpi-card">
                <span className="about-page-kpi-value">{t(valueKey as TranslationKey)}</span>
                <span className="about-page-kpi-label">{t(labelKey as TranslationKey)}</span>
              </article>
            ))}
          </div>
        </section>

        <Timeline />
        <TechStack />
      </div>
    </main>
  );
}
