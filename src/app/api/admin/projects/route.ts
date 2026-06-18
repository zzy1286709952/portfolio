import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getSessionFromRequest } from "@/lib/admin/session";

export async function GET(request: NextRequest) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }
  const db = getDb();
  const result = await db.execute({ sql: "SELECT * FROM projects ORDER BY display_order" });
  const projects = (result.rows as any[]).map((r: any) => ({ ...r, tags: JSON.parse(r.tags || "[]") }));
  return NextResponse.json(projects);
}

export async function POST(request: NextRequest) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }

  const { title, description, link, imageUrl, tags, displayOrder } = await request.json();
  const db = getDb();
  const result = await db.execute({
    sql: "INSERT INTO projects (title, description, link, image_url, tags, display_order) VALUES (?, ?, ?, ?, ?, ?)",
    args: [title, description, link, imageUrl || null, JSON.stringify(tags || []), displayOrder ?? 0],
  });

  return NextResponse.json({ id: result.lastInsertRowid, title, description, link, imageUrl, tags });
}
