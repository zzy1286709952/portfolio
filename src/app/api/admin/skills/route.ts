import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getSessionFromRequest } from "@/lib/admin/session";

export async function GET(request: NextRequest) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }
  const db = getDb();
  const result = await db.execute({ sql: "SELECT * FROM skills ORDER BY display_order" });
  return NextResponse.json(result.rows);
}

export async function POST(request: NextRequest) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }

  const { name } = await request.json();
  if (!name) {
    return NextResponse.json({ error: "技能名称不能为空" }, { status: 400 });
  }

  const db = getDb();
  const result = await db.execute({
    sql: "INSERT OR IGNORE INTO skills (name, display_order) VALUES (?, 0)",
    args: [name],
  });

  return NextResponse.json({ id: result.lastInsertRowid || 0, name });
}
