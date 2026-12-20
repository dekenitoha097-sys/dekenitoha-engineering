"use client";

import { useEffect, useRef, useState } from "react";
import Header from "@/components/Header";
import HomeSectionReturn from "@/components/HomeSectionReturn";
import { useTranslation } from "@/lib/i18n";
import type { TranslationKey } from "@/lib/i18n/translations";
import { Download, Printer, MapPin, Mail, Phone, Github, Linkedin, Globe, Shield } from "lucide-react";
import TryHackMeLogo from "@/components/TryHackMeLogo";
import { trackCvDownload, trackCvPrint, trackGithubVisit } from "@/lib/analytics";
import { defaultCvContent, type CvContent, type CvSkillGroupKey, type LocalizedList, type LocalizedText } from "./cv-data";
import "./cv-page.css";

const skillOrder: CvSkillGroupKey[] = ["other", "tools", "languages", "frameworks", "databases", "api", "systems", "devtools", "ai"];

export default function CVPage() {
  const { t, locale } = useTranslation();
  const cvRef = useRef<HTMLDivElement>(null);
  const [cv, setCv] = useState<CvContent>(defaultCvContent);
  const [documentReady, setDocumentReady] = useState(false);
  const isFrench = locale === "fr";
  const text = (value: LocalizedText) => value[locale];
  const list = (value: LocalizedList) => value[locale];

  useEffect(() => {
    let cancelled = false;
    fetch("/api/cv/content", { cache: "no-store" })
      .then((response) => response.json())
      .then((data) => {
        if (!cancelled && data?.content) setCv(data.content as CvContent);
      })
      .catch((error) => console.error("Could not load saved CV content:", error))
      .finally(() => {
        if (!cancelled) setDocumentReady(true);
      });
    return () => { cancelled = true; };
  }, []);

  const handleDownloadPDF = async () => {
    if (!cvRef.current) return;
    trackCvDownload();

    // Mobile browsers paginate a native print layout more reliably than a
    // long html2canvas render, which can crop or rearrange text on phones.
    if (window.matchMedia("(max-width: 760px)").matches) {
      window.print();
      return;
    }

    const documentElement = cvRef.current;
    documentElement.classList.add("cv-document-exporting");
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    try {
      const html2pdf = (await import("html2pdf.js")).default;
      const safeName = cv.header.name.trim().replace(/[^a-z0-9_-]+/gi, "_") || "DEKENI_Toha";
      await html2pdf()
        .set({
          margin: 0,
          filename: `CV_${safeName}.pdf`,
          image: { type: "jpeg", quality: 0.98 },
          html2canvas: { scale: 2, useCORS: true, backgroundColor: "#ffffff", windowWidth: 1100 },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        })
        .from(documentElement)
        .save();
    } finally {
      documentElement.classList.remove("cv-document-exporting");
    }
  };

  const handlePrint = () => {
    trackCvPrint();
    window.print();
  };

  const contactItems = [
    { label: isFrench ? "Téléphone" : "Phone", value: cv.header.phone, href: cv.header.phone ? `tel:${cv.header.phone.replace(/\s/g, "")}` : "", Icon: Phone },
    { label: "Email", value: cv.header.email, href: cv.header.email ? `mailto:${cv.header.email}` : "", Icon: Mail },
    { label: isFrench ? "Localisation" : "Location", value: text(cv.header.location), href: "", Icon: MapPin },
    { label: "Portfolio", value: cv.header.portfolio, href: cv.header.portfolio, Icon: Globe },
    { label: "LinkedIn", value: cv.header.linkedin, href: cv.header.linkedin, Icon: Linkedin },
    { label: "GitHub", value: cv.header.github, href: cv.header.github, Icon: Github },
  ].filter((item) => item.value.trim());

  return (
    <main className="portfolio-page cv-page">
      <div className="hero-shell">
        <Header />
        <HomeSectionReturn section="cv" />
        <section className="cv-hero">
          <div className="cv-hero-container">
            <div className="cv-hero-copy">
              <span className="eyebrow">{t("cv.eyebrow" as TranslationKey)}</span>
              <h1 className="cv-hero-title">
                {t("cv.title" as TranslationKey)} <span className="cv-hero-highlight">{t("cv.titleHighlight" as TranslationKey)}</span>
              </h1>
              <div className="cv-actions">
                <button onClick={handleDownloadPDF} className="btn btn-primary cv-btn" disabled={!documentReady}>
                  <Download size={18} />{t("cv.download" as TranslationKey)}
                </button>
                <button onClick={handlePrint} className="btn btn-ghost cv-btn" disabled={!documentReady}>
                  <Printer size={18} />{t("cv.print" as TranslationKey)}
                </button>
              </div>
              <p className="cv-mobile-download-hint">
                {isFrench ? "Sur téléphone, choisis « Enregistrer en PDF » dans le menu d’impression." : "On mobile, choose “Save as PDF” in the print menu."}
              </p>
            </div>
            <div className="cv-hero-portrait-wrap">
              <img
                className="cv-hero-portrait"
                src="/image copy.png"
                alt={locale === "fr" ? "Portrait de Toha DEKENI" : "Portrait of Toha DEKENI"}
                fetchPriority="high"
              />
              <span className="cv-hero-portrait-glow" aria-hidden="true" />
            </div>
          </div>
        </section>

        <div className="cv-document" ref={cvRef}>
          <aside className="cv-sidebar">
            {cv.header.photo.trim() && (
              <img className="cv-photo" src={cv.header.photo} alt={cv.header.name} />
            )}
            <section className="cv-sidebar-section cv-contact-section">
              <h2 className="cv-sidebar-title">{isFrench ? "Contact" : "Contact"}</h2>
              {contactItems.map(({ label, value, href, Icon }) => (
                <div className="cv-contact-item" key={label}>
                  <Icon size={13} aria-hidden="true" />
                  {href ? (
                    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} onClick={label === "GitHub" ? trackGithubVisit : undefined}>
                      <span className="cv-contact-label">{label}</span>{value}
                    </a>
                  ) : <span><span className="cv-contact-label">{label}</span>{value}</span>}
                </div>
              ))}
              {cv.header.tryhackme.trim() && (
                <div className="cv-contact-item">
                  <Shield size={13} aria-hidden="true" />
                  <a href={cv.header.tryhackme} target="_blank" rel="noopener noreferrer">
                    <span className="cv-contact-label">TryHackMe</span>{cv.header.tryhackme.replace(/^https?:\/\//, "")}
                  </a>
                </div>
              )}
            </section>

            <section className="cv-sidebar-section">
              <h2 className="cv-sidebar-title">{text(cv.sectionTitles.skills)}</h2>
              {skillOrder.map((key) => cv.skills[key].length > 0 && (
                <div className="cv-skill-group" key={key}>
                  <h3 className="cv-skill-group-title">{text(cv.skillLabels[key])}</h3>
                  <p className="cv-sidebar-list">{cv.skills[key].join(", ")}</p>
                </div>
              ))}
            </section>

            {list(cv.softSkills).length > 0 && (
              <section className="cv-sidebar-section">
                <h2 className="cv-sidebar-title">{text(cv.sectionTitles.softSkills)}</h2>
                <ul className="cv-compact-list">{list(cv.softSkills).map((item, index) => <li key={`${item}-${index}`}>{item}</li>)}</ul>
              </section>
            )}
            {list(cv.languages).length > 0 && (
              <section className="cv-sidebar-section">
                <h2 className="cv-sidebar-title">{text(cv.sectionTitles.languages)}</h2>
                <ul className="cv-compact-list">{list(cv.languages).map((item, index) => <li key={`${item}-${index}`}>{item}</li>)}</ul>
              </section>
            )}
            {list(cv.interests).length > 0 && (
              <section className="cv-sidebar-section">
                <h2 className="cv-sidebar-title">{text(cv.sectionTitles.interests)}</h2>
                <ul className="cv-compact-list">{list(cv.interests).map((item, index) => <li key={`${item}-${index}`}>{item}</li>)}</ul>
              </section>
            )}
          </aside>

          <div className="cv-main">
            <header className="cv-doc-header">
              <h1 className="cv-name">{cv.header.name}</h1>
              <p className="cv-role">{text(cv.header.role)}</p>
              <div className="cv-header-rule" />
            </header>

            {text(cv.profile).trim() && (
              <section className="cv-main-section">
                <h2 className="cv-section-title">{text(cv.sectionTitles.profile)}</h2>
                <p className="cv-profile-text">{text(cv.profile)}</p>
              </section>
            )}

            {cv.education.length > 0 && (
              <section className="cv-main-section">
                <h2 className="cv-section-title">{text(cv.sectionTitles.education)}</h2>
                {cv.education.map((item, index) => (
                  <article className="cv-entry" key={`${item.degree.fr}-${index}`}>
                    <div className="cv-entry-heading">
                      <div className="cv-entry-school">
                        <h3 className="cv-entry-title">{text(item.degree)}</h3>
                        <p className="cv-entry-org">{text(item.school)} · {text(item.location)}</p>
                      </div>
                      <span className="cv-entry-period">{text(item.period)}</span>
                    </div>
                    {text(item.description).trim() && <p className="cv-entry-desc">{text(item.description)}</p>}
                    {list(item.subjects).length > 0 && <p className="cv-detail-line"><strong>{isFrench ? "Matières :" : "Subjects:"}</strong> {list(item.subjects).join(" · ")}</p>}
                    {list(item.achievements).length > 0 && <ul className="cv-entry-list">{list(item.achievements).map((detail, detailIndex) => <li key={`${detail}-${detailIndex}`}>{detail}</li>)}</ul>}
                  </article>
                ))}
              </section>
            )}

            {cv.experiences.length > 0 && (
              <section className="cv-main-section">
                <h2 className="cv-section-title">{text(cv.sectionTitles.experience)}</h2>
                {cv.experiences.map((item, index) => (
                  <article className="cv-entry" key={`${item.role.fr}-${index}`}>
                    <div className="cv-entry-heading">
                      <div className="cv-entry-school">
                        <h3 className="cv-entry-title">{text(item.role)}</h3>
                        <p className="cv-entry-org">{text(item.company)}</p>
                      </div>
                      <span className="cv-entry-period">{text(item.period)}</span>
                    </div>
                    <ul className="cv-entry-list">{list(item.tasks).map((task, taskIndex) => <li key={`${task}-${taskIndex}`}>{task}</li>)}</ul>
                  </article>
                ))}
              </section>
            )}

            {cv.projects.length > 0 && (
              <section className="cv-main-section">
                <h2 className="cv-section-title">{text(cv.sectionTitles.projects)}</h2>
                {cv.projects.map((item, index) => (
                  <article className="cv-entry cv-project-entry" key={`${item.title.fr}-${index}`}>
                    <h3 className="cv-entry-title">{text(item.title)}</h3>
                    <p className="cv-entry-desc">{text(item.description)}</p>
                    {item.techs.length > 0 && <p className="cv-detail-line"><strong>{isFrench ? "Outils :" : "Tools:"}</strong> {item.techs.join(" · ")}</p>}
                  </article>
                ))}
              </section>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
