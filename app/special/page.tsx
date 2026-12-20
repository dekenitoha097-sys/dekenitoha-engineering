"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import HomeSectionReturn from "@/components/HomeSectionReturn";
import { useTranslation } from "@/lib/i18n";
import { defaultCvContent } from "@/app/cv/cv-data";
import {
  Award,
  ExternalLink,
  Lock,
  Eye,
  EyeOff,
  CheckCircle,
  Users,
  MousePointer,
  Activity,
  Globe,
  Calendar,
  Save,
  RotateCcw,
} from "lucide-react";
import "./special-page.css";

// Données des certificats
const certsList = [
  {
    id: 6,
    title: "Oracle SQL Basics",
    titleEn: "Oracle SQL Basics",
    image: "/courcera-certificats/oracle_sql_basique.png",
    link: "https://coursera.org/share/c012d2a11daaf2ecc28ebb5481a2bb59",
    platform: "Coursera",
    color: "#f97316",
  },
  {
    id: 7,
    title: "Oracle Database Foundations",
    titleEn: "Oracle Database Foundations",
    image: "/courcera-certificats/les_base_de_oracle_database.png",
    link: "https://coursera.org/share/65c8696bf7706a3f84f6dc3ddf22011c",
    platform: "Coursera",
    color: "#ef4444",
  },
  {
    id: 8,
    title: "Introduction aux outils de cybersécurité et aux cyberattaques",
    titleEn: "Introduction to Cybersecurity Tools & Cyberattacks",
    image: "/courcera-certificats/introduction_cybersecurite_et_cuberattaque.png",
    link: "https://coursera.org/share/f5c648dad87f30855942cd40d50afc0a",
    platform: "Coursera",
    color: "#2563eb",
  },
  {
    id: 1,
    title: "Développement Web",
    titleEn: "Web Development",
    image: "/courcera-certificats/developpement_web.png",
    link: "https://www.coursera.org/account/accomplishments/verify/KZYXSW93VCLW",
    platform: "Coursera",
    color: "#0070f3",
  },
  {
    id: 2,
    title: "Communication Professionnelle",
    titleEn: "Professional Communication",
    image: "/courcera-certificats/communication.png",
    link: "https://www.coursera.org/account/accomplishments/verify/TXT97Q2TQGNO",
    platform: "Coursera",
    color: "#a855f7",
  },
  {
    id: 3,
    title: "Réseaux & Sécurité Informatique",
    titleEn: "Networking & Cybersecurity",
    image: "/courcera-certificats/network_and_security.png",
    link: "https://www.coursera.org/account/accomplishments/verify/IW89T3BPL73V",
    platform: "Coursera",
    color: "#22c55e",
  },
  {
    id: 4,
    title: "Gestion de Projet",
    titleEn: "Project Management",
    image: "/courcera-certificats/project_management.png",
    link: "https://www.coursera.org/account/accomplishments/verify/IPP6T58ZM2PC",
    platform: "Coursera",
    color: "#f97316",
  },
  {
    id: 5,
    title: "JavaScript Essentials",
    titleEn: "JavaScript Essentials",
    image: "/courcera-certificats/javascript_cisco.png",
    link: "/courcera-certificats/javascript_cisco.png",
    platform: "Cisco",
    color: "#0ea5e9",
  },
];

interface AnalyticsData {
  visitors: {
    totalVisitors: number;
    totalVisits: number;
    languages: number;
    firstVisit: string | null;
    lastVisit: string | null;
  };
  events: { event_type: string; count: number }[];
  actions: { action_type: string; count: number }[];
  recentVisitors: any[];
}

export default function SpecialPage() {
  const { locale } = useTranslation();
  const [password, setPassword] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);
  const [authMessage, setAuthMessage] = useState("");
  const [loginBusy, setLoginBusy] = useState(false);
  const [cvJson, setCvJson] = useState("");
  const [cvLoaded, setCvLoaded] = useState(false);
  const [cvSaving, setCvSaving] = useState(false);
  const [cvMessage, setCvMessage] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [loadingAnalytics, setLoadingAnalytics] = useState(false);

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginBusy(true);
    setAuthMessage("");
    try {
      const response = await fetch("/api/special/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(true);
        setAuthMessage(response.status === 503
          ? (locale === "fr" ? "Configure SPECIAL_ADMIN_PASSWORD dans .env.local ou dans les variables de ton hébergement." : "Set SPECIAL_ADMIN_PASSWORD in .env.local or your hosting environment variables.")
          : (locale === "fr" ? "Mot de passe incorrect." : "Incorrect password."));
        return;
      }
      setAdminPassword(password);
      setPassword("");
      setIsUnlocked(true);
      setError(false);
    } catch {
      setError(true);
      setAuthMessage(locale === "fr" ? "Connexion impossible. Réessaie." : "Could not connect. Please try again.");
    } finally {
      setLoginBusy(false);
    }
  };

  // Fetch analytics data when page is unlocked
  useEffect(() => {
    if (isUnlocked && !analyticsData) {
      setLoadingAnalytics(true);
      fetch('/api/special/data', { headers: { Authorization: `Bearer ${adminPassword}` }, cache: "no-store" })
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setAnalyticsData(data.data);
          }
        })
        .catch(err => {
          console.error('Failed to fetch analytics:', err);
        })
        .finally(() => {
          setLoadingAnalytics(false);
        });
    }
  }, [isUnlocked, analyticsData, adminPassword]);

  useEffect(() => {
    if (!isUnlocked || !adminPassword || cvLoaded) return;
    fetch("/api/cv/content", { cache: "no-store" })
      .then((response) => response.json())
      .then((data) => setCvJson(JSON.stringify(data.content ?? defaultCvContent, null, 2)))
      .catch(() => setCvJson(JSON.stringify(defaultCvContent, null, 2)))
      .finally(() => setCvLoaded(true));
  }, [isUnlocked, adminPassword, cvLoaded]);

  const saveCvContent = async () => {
    setCvSaving(true);
    setCvMessage("");
    try {
      const content = JSON.parse(cvJson);
      const response = await fetch("/api/special/cv", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminPassword}`,
        },
        body: JSON.stringify({ content }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Save failed");
      setCvJson(JSON.stringify(content, null, 2));
      setCvMessage(locale === "fr" ? "CV enregistré. Les changements apparaîtront sur la page CV." : "CV saved. Changes will appear on the CV page.");
    } catch (saveError) {
      setCvMessage(saveError instanceof SyntaxError
        ? (locale === "fr" ? "Le JSON est invalide. Vérifie les virgules et les guillemets." : "Invalid JSON. Check commas and quotation marks.")
        : saveError instanceof Error ? saveError.message : (locale === "fr" ? "Échec de l’enregistrement." : "Could not save."));
    } finally {
      setCvSaving(false);
    }
  };

  const totalCerts = certsList.length;
  const platforms = [...new Set(certsList.map((c) => c.platform))].length;

  // Get event label in French
  const getEventLabel = (eventType: string) => {
    const labels: Record<string, string> = {
      first_visit: "Première visite",
      page_view: "Page consultée",
      cv_download: "Téléchargement CV",
      cv_print: "Impression CV",
      certificate_view: "Vue certificat",
      certificate_click: "Clic certificat",
      project_view: "Vue projet",
      project_click_github: "Clic GitHub",
      project_click_demo: "Clic Démo",
      contact_submit: "Formulaire contact",
      github_visit: "Visite GitHub",
    };
    return labels[eventType] || eventType;
  };

  // Format date
  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return '-';
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  return (
    <main className="portfolio-page special-page">
      <Header />
      <HomeSectionReturn section="hero" />
      
      {!isUnlocked ? (
        <div className="password-gate">
          <div className="password-container">
            <div className="lock-icon">
              <Lock size={48} />
            </div>
            <h1 className="password-title">
              {locale === "fr" ? "Page Spéciale" : "Special Page"}
            </h1>
            <p className="password-description">
              {locale === "fr" 
                ? "Entrez le mot de passe pour accéder à cette page" 
                : "Enter the password to access this page"}
            </p>
            
            <form onSubmit={handlePasswordSubmit} className="password-form">
              <div className="password-input-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError(false);
                  }}
                  placeholder={locale === "fr" ? "Mot de passe" : "Password"}
                  className={`password-input ${error ? "error" : ""}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="password-toggle"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              
                  {error && (
                <p className="password-error">
                  {authMessage || (locale === "fr" ? "Mot de passe incorrect" : "Incorrect password")}
                </p>
              )}
              
              <button type="submit" className="password-submit" disabled={loginBusy}>
                {loginBusy ? (locale === "fr" ? "Vérification…" : "Checking…") : locale === "fr" ? "Accéder" : "Access"}
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="special-content">
          <div className="special-header">
            <div className="special-badge">
              <Award size={24} />
              <span>{locale === "fr" ? "ACCÈS SPÉCIAL" : "SPECIAL ACCESS"}</span>
            </div>
            
            <h1 className="special-title">
              {locale === "fr" ? "Espace" : "Management"}{" "}
              <span className="highlight">{locale === "fr" ? "de gestion" : "space"}</span>
            </h1>
            
            <div className="special-stats">
              <div className="stat-item">
                <span className="stat-number">{totalCerts}</span>
                <span className="stat-label">
                  {locale === "fr" ? "Certifications" : "Certifications"}
                </span>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <span className="stat-number">{platforms}</span>
                <span className="stat-label">
                  {locale === "fr" ? "Plateformes" : "Platforms"}
                </span>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <span className="stat-number">2024</span>
                <span className="stat-label">
                  {locale === "fr" ? "Année" : "Year"}
                </span>
              </div>
            </div>
          </div>

          <section className="cv-admin-panel">
            <div className="cv-admin-heading">
              <div>
                <h2>{locale === "fr" ? "Modifier le contenu du CV" : "Edit CV content"}</h2>
                <p>{locale === "fr" ? "Cette configuration contrôle toutes les rubriques du CV téléchargé : coordonnées, profil, formation, expériences, projets, compétences et langues. Modifie les textes fr/en. Pour ajouter une compétence, ajoute une valeur dans le tableau correspondant ; pour une expérience, une formation ou un projet, copie un objet du même tableau puis modifie ses champs." : "This controls every section of the downloadable CV: contact details, profile, education, experience, projects, skills, and languages. Edit the fr/en text. Add a skill to its list; copy an object in the education, experience, or projects array to add an entry."}</p>
              </div>
              <a href="/cv" target="_blank" rel="noreferrer" className="cv-admin-preview">{locale === "fr" ? "Aperçu du CV" : "Preview CV"}</a>
            </div>
            <label className="cv-admin-label" htmlFor="cv-content-json">{locale === "fr" ? "Contenu complet (JSON)" : "Full content (JSON)"}</label>
            <textarea
              id="cv-content-json"
              className="cv-admin-editor"
              value={cvJson}
              onChange={(event) => { setCvJson(event.target.value); setCvMessage(""); }}
              spellCheck={false}
              aria-label={locale === "fr" ? "Modifier toutes les données du CV au format JSON" : "Edit all CV data as JSON"}
            />
            <div className="cv-admin-actions">
              <button type="button" className="cv-admin-save" onClick={saveCvContent} disabled={cvSaving || !cvJson}>
                <Save size={17} /> {cvSaving ? (locale === "fr" ? "Enregistrement…" : "Saving…") : (locale === "fr" ? "Enregistrer les modifications" : "Save changes")}
              </button>
              <button type="button" className="cv-admin-reset" onClick={() => { setCvJson(JSON.stringify(defaultCvContent, null, 2)); setCvMessage(locale === "fr" ? "Modèle initial chargé. Enregistre pour l’appliquer." : "Default content loaded. Save to apply it."); }}>
                <RotateCcw size={16} /> {locale === "fr" ? "Recharger le modèle initial" : "Reload default content"}
              </button>
              {cvMessage && <span className="cv-admin-message" role="status">{cvMessage}</span>}
            </div>
          </section>

          {/* Certifications Section */}
          <div className="section-title">
            <Award size={24} />
            <h2>{locale === "fr" ? "Mes Certifications" : "My Certifications"}</h2>
          </div>
          
          <div className="cert-grid">
            {certsList.map((cert) => (
              <div
                key={cert.id}
                className={`cert-card ${expandedId === cert.id ? "expanded" : ""}`}
                onClick={() => setExpandedId(expandedId === cert.id ? null : cert.id)}
                style={{ "--accent-color": cert.color } as React.CSSProperties}
              >
                <div className="cert-header">
                  <div className="cert-icon" style={{ backgroundColor: cert.color }}>
                    <Award size={24} />
                  </div>
                  <div className="cert-info">
                    <h3 className="cert-title">
                      {locale === "fr" ? cert.title : cert.titleEn}
                    </h3>
                    <span className="cert-platform">{cert.platform}</span>
                  </div>
                  <CheckCircle 
                    size={24} 
                    className="cert-check"
                    style={{ color: cert.color }}
                  />
                </div>
                
                <div className="cert-preview">
                  <img src={cert.image} alt={cert.title} />
                </div>
                
                {expandedId === cert.id && (
                  <div className="cert-details">
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-link"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {locale === "fr" ? "Voir le certificat" : "View credential"}
                      <ExternalLink size={16} />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Analytics Section */}
          <div className="analytics-section">
            <div className="section-title">
              <Activity size={24} />
              <h2>{locale === "fr" ? "Données du Portfolio" : "Portfolio Data"}</h2>
            </div>
            
            {loadingAnalytics ? (
              <div className="analytics-loading">
                <div className="loading-spinner" />
                <p>{locale === "fr" ? "Chargement des données..." : "Loading data..."}</p>
              </div>
            ) : analyticsData ? (
              <>
                {/* Visitor Stats */}
                <div className="analytics-grid">
                  <div className="analytics-card main-stat">
                    <div className="analytics-icon visitors">
                      <Users size={28} />
                    </div>
                    <div className="analytics-content">
                      <span className="analytics-number">
                        {analyticsData.visitors.totalVisitors || 0}
                      </span>
                      <span className="analytics-label">
                        {locale === "fr" ? "Sessions suivies" : "Tracked Sessions"}
                      </span>
                    </div>
                  </div>
                  
                  <div className="analytics-card">
                    <div className="analytics-icon visits">
                      <MousePointer size={24} />
                    </div>
                    <div className="analytics-content">
                      <span className="analytics-number">
                        {analyticsData.visitors.totalVisits || 0}
                      </span>
                      <span className="analytics-label">
                        {locale === "fr" ? "Visites totales" : "Total Visits"}
                      </span>
                    </div>
                  </div>
                  
                  <div className="analytics-card">
                    <div className="analytics-icon languages">
                      <Globe size={24} />
                    </div>
                    <div className="analytics-content">
                      <span className="analytics-number">
                        {analyticsData.visitors.languages || 0}
                      </span>
                      <span className="analytics-label">
                        {locale === "fr" ? "Langues" : "Languages"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Events & Actions */}
                <div className="analytics-details">
                  <div className="detail-card">
                    <h3>
                      <Activity size={18} />
                      {locale === "fr" ? "Événements" : "Events"}
                    </h3>
                    <div className="detail-list">
                      {analyticsData.events.length > 0 ? (
                        analyticsData.events.map((event, index) => (
                          <div key={index} className="detail-item">
                            <span className="detail-name">
                              {getEventLabel(event.event_type)}
                            </span>
                            <span className="detail-count">{event.count}</span>
                          </div>
                        ))
                      ) : (
                        <p className="no-data">
                          {locale === "fr" ? "Aucun événement" : "No events"}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <div className="detail-card">
                    <h3>
                      <MousePointer size={18} />
                      {locale === "fr" ? "Actions" : "Actions"}
                    </h3>
                    <div className="detail-list">
                      {analyticsData.actions.length > 0 ? (
                        analyticsData.actions.map((action, index) => (
                          <div key={index} className="detail-item">
                            <span className="detail-name">
                              {getEventLabel(action.action_type)}
                            </span>
                            <span className="detail-count">{action.count}</span>
                          </div>
                        ))
                      ) : (
                        <p className="no-data">
                          {locale === "fr" ? "Aucune action" : "No actions"}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Date Range */}
                <div className="date-range">
                  <Calendar size={16} />
                  <span>
                    {locale === "fr" 
                      ? `Période: ${formatDate(analyticsData.visitors.firstVisit)} - ${formatDate(analyticsData.visitors.lastVisit)}`
                      : `Period: ${formatDate(analyticsData.visitors.firstVisit)} - ${formatDate(analyticsData.visitors.lastVisit)}`
                    }
                  </span>
                </div>
              </>
            ) : (
              <div className="analytics-error">
                <Activity size={48} />
                <h3>{locale === "fr" ? "Base de données non connectée" : "Database not connected"}</h3>
                <p>{locale === "fr" 
                  ? "Pour voir les statistiques, configurez votre base de données MySQL avec les variables d'environnement:"
                  : "To see statistics, configure your MySQL database with environment variables:"}</p>
                <code>DATABASE_HOST, DATABASE_USER, DATABASE_PASSWORD, DATABASE_NAME</code>
                <p className="db-hint">{locale === "fr" 
                  ? "Créez les tables avec le fichier analytics-mysql.sql"
                  : "Create tables using analytics-mysql.sql file"}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
