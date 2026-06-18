import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getSessionFromRequest } from "@/lib/admin/session";

export async function GET(request: NextRequest) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }
  const db = getDb();
  const result = await db.execute({ sql: "SELECT * FROM blog_posts ORDER BY date DESC" });
  const posts = (result.rows as any[]).map((r: any) => ({
    ...r,
    tags: JSON.parse(r.tags || "[]"),
    coverImage: r.cover_image_url,
  }));
  return NextResponse.json(posts);
}

export async function POST(request: NextRequest) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }

  const { slug, title, date, excerpt, tags, coverImageUrl, body } = await request.json();
  if (!slug || !title || !date) {
    return NextResponse.json({ error: "缺少必要字段" }, { status: 400 });
  }

  const db = getDb();
  const result = await db.execute({
    sql: "INSERT INTO blog_posts (slug, title, date, excerpt, tags, cover_image_url, body) VALUES (?, ?, ?, ?, ?, ?, ?)",
    args: [slug, title, date, excerpt || "", JSON.stringify(tags || []), coverImageUrl || null, body || ""],
  });

  return NextResponse.json({ id: result.lastInsertRowid, slug, title, date });
}
