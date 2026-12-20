import { NextResponse } from "next/server";
import { mysqlPool } from "@/lib/mysql";
import { defaultCvContent, type CvContent } from "@/app/cv/cv-data";

export const dynamic = "force-dynamic";

export async function GET() {
  let connection;
  try {
    connection = await mysqlPool.getConnection();
    const [rows] = await connection.query("SELECT content FROM portfolio_cv_content WHERE id = 1 LIMIT 1");
    const record = (rows as Array<{ content: CvContent | string }>)[0];
    if (!record) return NextResponse.json({ content: defaultCvContent, source: "default" });

    const content = typeof record.content === "string" ? JSON.parse(record.content) : record.content;
    return NextResponse.json({ content, source: "database" });
  } catch (error) {
    console.error("CV content load failed; using built-in CV data:", error);
    return NextResponse.json({ content: defaultCvContent, source: "default" });
  } finally {
    connection?.release();
  }
}
