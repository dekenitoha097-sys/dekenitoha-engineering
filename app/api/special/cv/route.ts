import { NextRequest, NextResponse } from "next/server";
import { mysqlPool } from "@/lib/mysql";
import { isAuthorizedSpecialRequest } from "@/lib/special-auth";
import type { CvContent } from "@/app/cv/cv-data";

export const dynamic = "force-dynamic";

function isLocalizedText(value: unknown): value is { fr: string; en: string } {
  return Boolean(value && typeof value === "object" && typeof (value as any).fr === "string" && typeof (value as any).en === "string");
}

function isLocalizedList(value: unknown): value is { fr: string[]; en: string[] } {
  return Boolean(value && typeof value === "object" && Array.isArray((value as any).fr) && Array.isArray((value as any).en)
    && (value as any).fr.every((item: unknown) => typeof item === "string")
    && (value as any).en.every((item: unknown) => typeof item === "string"));
}

function isCvContent(value: unknown): value is CvContent {
  if (!value || typeof value !== "object") return false;
  const content = value as CvContent;
  const localizedTitleKeys = ["profile", "education", "experience", "projects", "skills", "softSkills", "languages", "interests"] as const;
  const skillKeys = ["languages", "frameworks", "databases", "api", "systems", "tools", "devtools", "other", "ai"] as const;

  return Boolean(
    content.header && typeof content.header.name === "string"
    && ["location", "role"].every((key) => isLocalizedText((content.header as any)[key]))
    && ["email", "phone", "portfolio", "github", "linkedin", "tryhackme", "photo"].every((key) => typeof (content.header as any)[key] === "string")
    && isLocalizedText(content.profile)
    && content.sectionTitles && localizedTitleKeys.every((key) => isLocalizedText(content.sectionTitles[key]))
    && Array.isArray(content.education) && content.education.every((item) => item && isLocalizedText(item.period) && isLocalizedText(item.degree) && isLocalizedText(item.school) && isLocalizedText(item.location) && isLocalizedText(item.description) && isLocalizedList(item.subjects) && isLocalizedList(item.achievements))
    && Array.isArray(content.experiences) && content.experiences.every((item) => item && isLocalizedText(item.period) && isLocalizedText(item.role) && isLocalizedText(item.company) && isLocalizedList(item.tasks))
    && Array.isArray(content.projects) && content.projects.every((item) => item && isLocalizedText(item.title) && isLocalizedText(item.description) && Array.isArray(item.techs) && item.techs.every((tech) => typeof tech === "string"))
    && content.skillLabels && skillKeys.every((key) => isLocalizedText(content.skillLabels[key]))
    && content.skills && skillKeys.every((key) => Array.isArray(content.skills[key]) && content.skills[key].every((skill) => typeof skill === "string"))
    && isLocalizedList(content.softSkills) && isLocalizedList(content.languages) && isLocalizedList(content.interests)
  );
}

export async function PUT(request: NextRequest) {
  if (!isAuthorizedSpecialRequest(request)) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  let connection;
  try {
    const body = await request.json();
    if (!isCvContent(body?.content)) {
      return NextResponse.json({ success: false, error: "Le contenu du CV est incomplet ou invalide." }, { status: 400 });
    }

    const serialized = JSON.stringify(body.content);
    if (Buffer.byteLength(serialized, "utf8") > 1_000_000) {
      return NextResponse.json({ success: false, error: "Le contenu du CV dépasse la taille autorisée." }, { status: 413 });
    }

    connection = await mysqlPool.getConnection();
    await connection.query(
      `INSERT INTO portfolio_cv_content (id, content, updated_at)
       VALUES (1, ?, CURRENT_TIMESTAMP)
       ON DUPLICATE KEY UPDATE content = VALUES(content), updated_at = CURRENT_TIMESTAMP`,
      [serialized],
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("CV content save failed:", error);
    return NextResponse.json(
      { success: false, error: "Enregistrement impossible. Vérifie la connexion MySQL et exécute cv-content-mysql.sql." },
      { status: 500 },
    );
  } finally {
    connection?.release();
  }
}
