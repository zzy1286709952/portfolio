import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  const db = getDb();
  const result = await db.execute({ sql: "SELECT * FROM projects ORDER BY display_order" });
  const projects = (result.rows as any[]).map((r: any) => ({ ...r, tags: JSON.parse(r.tags || "[]") }));
  return NextResponse.json(projects);
}
