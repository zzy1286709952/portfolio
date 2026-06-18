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
  const { year, event, displayOrder } = await request.json();

  const db = getDb();
  await db.execute({
    sql: "UPDATE timeline_items SET year = COALESCE(?, year), event = COALESCE(?, event), display_order = COALESCE(?, display_order) WHERE id = ?",
    args: [year ?? null, event ?? null, displayOrder ?? null, id],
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
  await db.execute({ sql: "DELETE FROM timeline_items WHERE id = ?", args: [id] });
  return NextResponse.json({ success: true });
}
