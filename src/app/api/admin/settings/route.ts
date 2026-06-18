import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getSessionFromRequest } from "@/lib/admin/session";

export async function GET(request: NextRequest) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }
  const db = getDb();
  const result = await db.execute({ sql: "SELECT key, value FROM settings" });
  const rows = result.rows as any[];
  const settings: Record<string, string> = {};
  for (const row of rows) {
    settings[row.key] = row.value;
  }
  return NextResponse.json(settings);
}

export async function PATCH(request: NextRequest) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }

  const { settings } = await request.json();
  if (!settings || typeof settings !== "object") {
    return NextResponse.json({ error: "参数错误" }, { status: 400 });
  }

  const db = getDb();

  for (const [key, value] of Object.entries(settings)) {
    await db.execute({
      sql: "INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)",
      args: [key, String(value)],
    });
  }

  return NextResponse.json({ success: true });
}
