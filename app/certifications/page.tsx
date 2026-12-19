"use client";

import { useState } from "react";
import Header from "@/components/Header";
import HomeSectionReturn from "@/components/HomeSectionReturn";
import { useTranslation } from "@/lib/i18n";
import type { TranslationKey } from "@/lib/i18n/translations";
import { Award, ExternalLink, Shield } from "lucide-react";
import "./certifications-page.css";

// Données des certificats
const certsList = [
  {
    id: 6,
    image: "/courcera-certificats/oracle_sql_basique.png",
    link: "https://coursera.org/share/c012d2a11daaf2ecc28ebb5481a2bb59",
    platform: "Coursera",
    color: "#f97316",
  },
  {
    id: 7,
    image: "/courcera-certificats/les_base_de_oracle_database.png",
    link: "https://coursera.org/share/65c8696bf7706a3f84f6dc3ddf22011c",
    platform: "Coursera",
    color: "#ef4444",
  },
  {
    id: 8,
    image: "/courcera-certificats/introduction_cybersecurite_et_cuberattaque.png",
    link: "https://coursera.org/share/f5c648dad87f30855942cd40d50afc0a",
    platform: "Coursera",
    color: "#2563eb",
  },
  {
    id: 1,
    image: "/courcera-certificats/developpement_web.png",
    link: "https://www.coursera.org/account/accomplishments/verify/KZYXSW93VCLW",
    platform: "Coursera",
    color: "#0070f3",
  },
  {
    id: 2,
    image: "/courcera-certificats/communication.png",
    link: "https://www.coursera.org/account/accomplishments/verify/TXT97Q2TQGNO",
    platform: "Coursera",
    color: "#a855f7",
  },
  {
    id: 3,
    image: "/courcera-certificats/network_and_security.png",
    link: "https://www.coursera.org/account/accomplishments/verify/IW89T3BPL73V",
    platform: "Coursera",
    color: "#22c55e",
  },
  {
    id: 4,
    image: "/courcera-certificats/project_management.png",
    link: "https://www.coursera.org/account/accomplishments/verify/IPP6T58ZM2PC",
    platform: "Coursera",
    color: "#f97316",
  },
  {
    id: 5,
    image: "/courcera-certificats/javascript_cisco.png",
    link: "/courcera-certificats/javascript_cisco.png",
    platform: "Cisco",
    color: "#0ea5e9",
  },
];

export default function CertificationsPage() {
  const { t } = useTranslation();
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const totalCerts = certsList.length;
  const platforms = [...new Set(certsList.map((c) => c.platform))].length;

  return (
    <main className="portfolio-page">
      <div className="hero-shell">
        <Header />
        <HomeSectionReturn section="certifications" />

        {/* ── Hero ── */}
        <section className="cp-hero">
          <div className="cp-hero-orb cp-orb-1" />
          <div className="cp-hero-orb cp-orb-2" />
          <div className="cp-hero-orb cp-orb-3" />

          <div className="cp-hero-container">
            <span className="eyebrow">
              {t("certificationsPage.eyebrow" as TranslationKey)}
            </span>
            <h1 className="cp-hero-title">
              {t("certificationsPage.title" as TranslationKey)}{" "}
              <span className="cp-hero-highlight">
                {t("certificationsPage.titleHighlight" as TranslationKey)}
              </span>
            </h1>
            <p className="cp-hero-intro">
              {t("certificationsPage.intro" as TranslationKey)}
            </p>

            {/* Stats */}
            <div className="cp-stats-row">
              <div className="cp-stat">
                <span className="cp-stat-value">{totalCerts}</span>
                <span className="cp-stat-label">
                  {t("certificationsPage.stats.total" as TranslationKey)}
                </span>
              </div>
              <div className="cp-stat-divider" />
              <div className="cp-stat">
                <span className="cp-stat-value">{platforms}</span>
                <span className="cp-stat-label">
                  {t("certificationsPage.stats.platforms" as TranslationKey)}
                </span>
              </div>
              <div className="cp-stat-divider" />
              <div className="cp-stat">
                <span className="cp-stat-value">2024</span>
                <span className="cp-stat-label">
                  {t("certificationsPage.stats.year" as TranslationKey)}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Certifications Grid ── */}
        <div className="cp-grid-section">
          <div className="cp-grid">
            {certsList.map((cert, idx) => (
              <article
                key={cert.id}
                className={`cp-card ${expandedId === cert.id ? "cp-card--expanded" : ""}`}
                style={{
                  animationDelay: `${0.05 + idx * 0.1}s`,
                  "--cert-accent": cert.color,
                } as React.CSSProperties}
                onClick={() => setExpandedId(expandedId === cert.id ? null : cert.id)}
              >
                {/* Accent line */}
                <div className="cp-card-accent" />

                {/* Image */}
                <div className="cp-card-image-wrap">
                  <img
                    src={cert.image}
                    alt={t(`cert.${cert.id}.title` as TranslationKey)}
                    className="cp-card-image"
                  />
                  <div className="cp-card-badge">
                    <Award size={20} />
                  </div>
                  <div className="cp-card-shine" />
                </div>

                {/* Content */}
                <div className="cp-card-content">
                  <div className="cp-card-meta">
                    <span className="cp-card-platform">
                      <Shield size={12} />
                      {t(`cert.${cert.id}.issuer` as TranslationKey)}
                    </span>
                    <span className="cp-card-date">
                      {t(`cert.${cert.id}.date` as TranslationKey)}
                    </span>
                  </div>

                  <h2 className="cp-card-title">
                    {t(`cert.${cert.id}.title` as TranslationKey)}
                  </h2>

                  <p className="cp-card-desc">
                    {t(`cert.${cert.id}.desc` as TranslationKey)}
                  </p>

                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cp-card-action"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ExternalLink size={15} />
                    {t("certificationsPage.viewCredential" as TranslationKey)}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
