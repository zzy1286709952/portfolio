import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  const db = getDb();
  const result = await db.execute({ sql: "SELECT * FROM blog_posts ORDER BY date DESC" });
  const posts = (result.rows as any[]).map((r: any) => ({
    ...r,
    tags: JSON.parse(r.tags || "[]"),
    coverImage: r.cover_image_url,
  }));
  return NextResponse.json(posts);
}
