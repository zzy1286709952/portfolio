import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getSessionFromRequest } from "@/lib/admin/session";

export async function GET(request: NextRequest) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }
  const db = getDb();
  const result = await db.execute({ sql: "SELECT * FROM timeline_items ORDER BY display_order" });
  return NextResponse.json(result.rows);
}

export async function POST(request: NextRequest) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }

  const { year, event, displayOrder } = await request.json();
  if (!year || !event) {
    return NextResponse.json({ error: "年份和事件不能为空" }, { status: 400 });
  }

  const db = getDb();
  const result = await db.execute({
    sql: "INSERT INTO timeline_items (year, event, display_order) VALUES (?, ?, ?)",
    args: [year, event, displayOrder ?? 0],
  });

  return NextResponse.json({ id: result.lastInsertRowid, year, event });
}
