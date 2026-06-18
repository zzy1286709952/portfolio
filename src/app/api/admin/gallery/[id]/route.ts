import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getSessionFromRequest } from "@/lib/admin/session";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }

  const { id } = await params;
  const { imageUrl, alt, category, displayOrder } = await request.json();

  const db = getDb();
  await db.execute({
    sql: "UPDATE gallery_photos SET image_url = COALESCE(?, image_url), alt = COALESCE(?, alt), category = COALESCE(?, category), display_order = COALESCE(?, display_order) WHERE id = ?",
    args: [imageUrl ?? null, alt ?? null, category ?? null, displayOrder ?? null, id],
  });

  return NextResponse.json({ success: true });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }

  const { id } = await params;
  const db = getDb();
  await db.execute({ sql: "DELETE FROM gallery_photos WHERE id = ?", args: [id] });
  return NextResponse.json({ success: true });
}
