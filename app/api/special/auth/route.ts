import { NextRequest, NextResponse } from "next/server";
import { isSpecialPasswordConfigured, isSpecialPasswordValid } from "@/lib/special-auth";

export async function POST(request: NextRequest) {
  if (!isSpecialPasswordConfigured()) {
    return NextResponse.json(
      { success: false, error: "SPECIAL_ADMIN_PASSWORD is not configured" },
      { status: 503 },
    );
  }

  try {
    const { password } = await request.json();
    if (!isSpecialPasswordValid(password)) {
      return NextResponse.json({ success: false, error: "Invalid password" }, { status: 401 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request" }, { status: 400 });
  }
}
