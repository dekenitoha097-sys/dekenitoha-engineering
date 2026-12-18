"use client";

import { useState, useEffect } from "react";
import "./Header.css";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "@/lib/i18n";
import type { TranslationKey } from "@/lib/i18n/translations";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function Header() {
  const { t } = useTranslation();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const navigation = [
    { label: t("nav.home"), href: "/" },
    { label: t("nav.about"), href: "/about" },
    { label: t("nav.education"), href: "/education" },
    { label: t("nav.skills"), href: "/skills" },
    { label: t("nav.projects"), href: "/projects" },
    {label:t("nav.certifications"), href: "/certifications"},
    { label: t("nav.blog"), href: "/blogs" },
    { label: t("nav.creations" as TranslationKey), href: "/creations" },
    {label: t("nav.cv"), href: "/cv" },
    { label: t("nav.contact"), href: "/contact" },
  ];

  return (
    <>
      <header className="site-header fixed" role="banner">
        <Link href="/" className="brand" aria-label="Retour à l'accueil">
          <span className="brand-logo">DK</span>
          {t("brand")}
        </Link>

        <nav className={`main-nav ${menuOpen ? "open" : ""}`} aria-label="Navigation principale">
          {navigation.map(({ label, href }) => {
            const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={label}
                href={href}
                className={`nav-link ${isActive ? "active" : ""}`}
                aria-current={isActive ? "page" : undefined}
              >
                {label}
              </Link>
            );
          })}
          {/* Mobile-only actions inside nav */}
          <div className="mobile-nav-actions">
            <LanguageSwitcher />
          </div>
        </nav>

        <div className="header-actions">
          <LanguageSwitcher />
        </div>

        <button
          className={`burger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <div className="header-spacer" aria-hidden="true" />
      {menuOpen && <div className="nav-overlay" onClick={() => setMenuOpen(false)} />}
    </>
  );
}
