import { createClient } from "@libsql/client";
import * as path from "path";
import * as fs from "fs";

let client: ReturnType<typeof createClient> | null = null;

export function getDb(): ReturnType<typeof createClient> {
  if (client) return client;

  const TURSO_DB_URL = process.env.TURSO_DATABASE_URL;
  const TURSO_AUTH_TOKEN = process.env.TURSO_AUTH_TOKEN;

  if (TURSO_DB_URL && TURSO_AUTH_TOKEN) {
    client = createClient({
      url: TURSO_DB_URL,
      authToken: TURSO_AUTH_TOKEN,
    });
  } else {
    // Development fallback: file-based SQLite in the project root
    const dbPath = path.join(process.cwd(), "portfolio.db");
    client = createClient({
      url: `file:${dbPath}`,
    });
  }
  return client;
}

export async function initDatabase(): Promise<void> {
  const db = getDb();
  const sqlPath = path.join(__dirname, "init.sql");
  const sql = fs.readFileSync(sqlPath, "utf-8");
  // Execute each statement separately
  const statements = sql
    .split(";")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  for (const stmt of statements) {
    await db.execute({ sql: stmt });
  }
}
