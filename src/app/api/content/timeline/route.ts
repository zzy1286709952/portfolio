import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  const db = getDb();
  const result = await db.execute({ sql: "SELECT * FROM timeline_items ORDER BY display_order" });
  return NextResponse.json(result.rows);
}
