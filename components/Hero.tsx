"use client";

import "./Hero.css";
import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin, Mail, FileText, Shield } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "@/lib/i18n";
import type { TranslationKey } from "@/lib/i18n/translations";
import { portfolioSkillCategories } from "@/lib/skills";

interface SocialItem {
  nameKey: TranslationKey;
  href: string;
  icon: React.ReactNode;
  isExternal?: boolean;
}

const SOCIAL_LINKS: ReadonlyArray<SocialItem> = [
  { nameKey: "social.github", href: "https://github.com/dekenitoha097-sys", isExternal: true, icon: <Github size={18} /> },
  { nameKey: "social.linkedin", href: "https://www.linkedin.com/in/toha-dekeni", isExternal: true, icon: <Linkedin size={18} /> },
  { nameKey: "social.tryhackme", href: "https://tryhackme.com/p/dekenitoha097", isExternal: true, icon: <Shield size={18} /> },
  { nameKey: "social.email", href: "mailto:dekenitoha097@gmail.com", isExternal: true, icon: <Mail size={18} /> },
  { nameKey: "social.cv", href: "/cv", icon: <FileText size={18} /> },
];

const featuredOrbitSkillNames = [
  "Kali Linux",
  "Nmap",
  "Wireshark",
  "Burp Suite",
  "Metasploit",
  "FTP",
  "Python",
  "TypeScript",
  "C/C++",
  "React",
  "PostgreSQL",
];

const orbitSkills = portfolioSkillCategories
  .flatMap((category) => category.skills)
  .filter((skill) => skill.devicon || skill.iconSrc || featuredOrbitSkillNames.includes(skill.name))
  .sort((a, b) => {
    const aPriority = featuredOrbitSkillNames.indexOf(a.name);
    const bPriority = featuredOrbitSkillNames.indexOf(b.name);
    return (aPriority === -1 ? Infinity : aPriority) - (bPriority === -1 ? Infinity : bPriority);
  });

export default function Hero() {
  const { t, locale } = useTranslation();
  const [orbitPage, setOrbitPage] = useState(0);
  const orbitPageSize = featuredOrbitSkillNames.length;
  const visibleOrbitSkills = orbitSkills.slice(
    orbitPage * orbitPageSize,
    (orbitPage + 1) * orbitPageSize,
  );

  return (
    <section className="hero" id="hero" aria-labelledby="hero-heading">
      <div className="hero-content">
        <p className="eyebrow" aria-hidden="true">{t("hero.greeting")}</p>
        <h1 id="hero-heading" className="hero-title">
          <span>{t("hero.firstName")}</span>
          <span>{t("hero.lastName")}</span>
        </h1>
        <p
          className="hero-description"
          dangerouslySetInnerHTML={{ __html: t("hero.description") }}
        />

        <div className="social-row">
          <span className="social-label" id="social-label">{t("hero.socialLabel")}</span>
          <ul className="social-list" aria-labelledby="social-label">
            {SOCIAL_LINKS.map(({ nameKey, href, isExternal, icon }) => (
              <li key={nameKey as string}>
                <a
                  href={href}
                  className="social-link"
                  aria-label={t(nameKey)}
                  {...(isExternal && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                >
                  {nameKey === "social.tryhackme" ? (
                    <img src="/tryhackme-logo.svg" alt="" className="social-tryhackme-logo" aria-hidden="true" />
                  ) : icon}
                  <span className="social-tooltip" aria-hidden="true">{t(nameKey)}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-actions">
          <Link href="/contact" className="btn btn-primary">
            {t("hero.cta.contact")}
          </Link>
          <Link href="/projects" className="btn btn-ghost">
            {t("hero.cta.projects")}
          </Link>
        </div>

      </div>

      <div className="hero-visual">
        <div className="orbit-wrapper">
          <div className="orbit-ring"></div>

          {visibleOrbitSkills.map((tech, i) => {
            const techName = locale === "en" ? tech.nameEn ?? tech.name : tech.name;
            return (
              <div
                key={tech.name}
                className="orbit-icon"
                role="img"
                tabIndex={0}
                aria-label={techName}
                title={techName}
                style={{ "--i": i, "--total": visibleOrbitSkills.length } as React.CSSProperties}
              >
                <div className="orbit-icon-inner">
                  {tech.iconSrc ? (
                    <img src={tech.iconSrc} alt="" className="orbit-tool-icon" aria-hidden="true" />
                  ) : tech.devicon ? (
                    <i className={`orbit-devicon ${tech.devicon}`} aria-hidden="true" />
                  ) : (
                    <span className="orbit-text-icon" aria-hidden="true">{tech.name}</span>
                  )}
                </div>
                <span className="orbit-tooltip" aria-hidden="true">{techName}</span>
              </div>
            );
          })}

          <div className="portrait-frame">
            <Image
              src="/image copy.png"
              alt="Portrait de DEKENI Toha"
              fill
              sizes="(max-width: 992px) 100vw, 420px"
              className="portrait-image"
              priority
            />
            <span className="status-badge">{t("hero.badge")}</span>
            <button
              type="button"
              className="orbit-switch"
              onClick={() => setOrbitPage((page) => (page === 0 ? 1 : 0))}
              aria-label={t(orbitPage === 0 ? "hero.techs.toggle" : "hero.techs.back")}
              title={t(orbitPage === 0 ? "hero.techs.toggle" : "hero.techs.back")}
            >
              <svg className="dice-mark" viewBox="0 0 48 48" aria-hidden="true">
                <path d="M14 5.5h18.2a4.3 4.3 0 0 1 4.3 4.3V29L23.7 42.5 8.8 33.2a4.3 4.3 0 0 1-2-3.7V13.3L14 5.5Z" fill="#fff" stroke="#111827" strokeWidth="2.5" strokeLinejoin="round" />
                <path d="M36.5 29 23.7 42.5V23.8L36.5 9.8V29Z" fill="#e5e7eb" stroke="#111827" strokeWidth="2.5" strokeLinejoin="round" />
                <path d="M6.8 13.3 23.7 23.8 36.5 9.8" fill="none" stroke="#111827" strokeWidth="2.5" strokeLinejoin="round" />
                <circle cx="14" cy="15" r="2.1" fill="#111827" />
                <circle cx="18.5" cy="21.2" r="2.1" fill="#111827" />
                <circle cx="12" cy="28" r="2.1" fill="#111827" />
                <circle cx="29.5" cy="15" r="2.1" fill="#111827" />
                <circle cx="31" cy="24" r="2.1" fill="#111827" />
                <circle cx="24.2" cy="32" r="2.1" fill="#111827" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
