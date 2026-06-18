import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getSessionFromRequest } from "@/lib/admin/session";

export async function GET(request: NextRequest) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }
  const db = getDb();
  const result = await db.execute({ sql: "SELECT * FROM gallery_photos ORDER BY display_order" });
  return NextResponse.json(result.rows);
}

export async function POST(request: NextRequest) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }

  const { imageUrl, alt, category, displayOrder } = await request.json();
  if (!imageUrl || !alt) {
    return NextResponse.json({ error: "图片和描述不能为空" }, { status: 400 });
  }

  const db = getDb();
  const result = await db.execute({
    sql: "INSERT INTO gallery_photos (image_url, alt, category, display_order) VALUES (?, ?, ?, ?)",
    args: [imageUrl, alt, category || "生活", displayOrder ?? 0],
  });

  return NextResponse.json({ id: result.lastInsertRowid, imageUrl, alt, category });
}
