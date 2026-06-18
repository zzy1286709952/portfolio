import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getSessionFromRequest } from "@/lib/admin/session";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const session = await getSessionFromRequest(_request);
  if (!session) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }

  const { slug } = await params;
  const db = getDb();
  const result = await db.execute({ sql: "SELECT * FROM blog_posts WHERE slug = ?", args: [slug] });
  if ((result.rows as any[]).length === 0) {
    return NextResponse.json({ error: "文章不存在" }, { status: 404 });
  }
  const post = result.rows[0] as any;
  return NextResponse.json({ ...post, tags: JSON.parse(post.tags || "[]") });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }

  const { slug } = await params;
  const { title, date, excerpt, tags, coverImageUrl, body } = await request.json();

  const db = getDb();
  await db.execute({
    sql: "UPDATE blog_posts SET title = COALESCE(?, title), date = COALESCE(?, date), excerpt = COALESCE(?, excerpt), tags = COALESCE(?, tags), cover_image_url = COALESCE(?, cover_image_url), body = COALESCE(?, body), updated_at = datetime('now') WHERE slug = ?",
    args: [
      title ?? null, date ?? null, excerpt ?? null,
      tags !== undefined ? JSON.stringify(tags) : null,
      coverImageUrl ?? null, body ?? null, slug,
    ],
  });

  return NextResponse.json({ success: true });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }

  const { slug } = await params;
  const db = getDb();
  await db.execute({ sql: "DELETE FROM blog_posts WHERE slug = ?", args: [slug] });
  return NextResponse.json({ success: true });
}
