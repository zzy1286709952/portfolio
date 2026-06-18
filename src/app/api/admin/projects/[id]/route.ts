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
  const { title, description, link, imageUrl, tags, displayOrder } = await request.json();

  const db = getDb();
  await db.execute({
    sql: "UPDATE projects SET title = COALESCE(?, title), description = COALESCE(?, description), link = COALESCE(?, link), image_url = COALESCE(?, image_url), tags = COALESCE(?, tags), display_order = COALESCE(?, display_order) WHERE id = ?",
    args: [title ?? null, description ?? null, link ?? null, imageUrl ?? null, tags !== undefined ? JSON.stringify(tags) : null, displayOrder ?? null, id],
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
  await db.execute({ sql: "DELETE FROM projects WHERE id = ?", args: [id] });
  return NextResponse.json({ success: true });
}
