import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const db = getDb();
  const result = await db.execute({ sql: "SELECT * FROM blog_posts WHERE slug = ?", args: [slug] });
  if ((result.rows as any[]).length === 0) {
    return NextResponse.json({ error: "文章不存在" }, { status: 404 });
  }
  const post = result.rows[0] as any;
  return NextResponse.json({ ...post, tags: JSON.parse(post.tags || "[]") });
}
