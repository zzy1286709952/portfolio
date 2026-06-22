import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { comparePasswords } from "@/lib/admin/password";
import { createSession, setSessionCookie } from "@/lib/admin/session";

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get("content-type") || "";
    let password: string;

    if (contentType.includes("application/json")) {
      const body = await request.json();
      password = body.password;
    } else {
      const formData = await request.formData();
      password = formData.get("password") as string;
    }

    if (!password) {
      return NextResponse.json({ error: "请输入密码" }, { status: 400 });
    }

    const db = getDb();
    const result = await db.execute({ sql: "SELECT password_hash FROM admin_users LIMIT 1" });

    const rows = result.rows as any[];
    if (rows.length === 0) {
      return NextResponse.json({ error: "密码错误" }, { status: 401 });
    }

    const hash = rows[0].password_hash;
    const valid = await comparePasswords(password, hash);
    if (!valid) {
      return NextResponse.json({ error: "密码错误" }, { status: 401 });
    }

    const userResult = await db.execute({ sql: "SELECT id FROM admin_users LIMIT 1" });
    const userId = (userResult.rows[0] as any).id;
    const token = await createSession(userId);

    const response = NextResponse.redirect(new URL("/admin/dashboard", request.url));
    setSessionCookie(response, token);
    return response;
  } catch (error) {
    console.error("Auth error:", error);
    return NextResponse.json({ error: "登录失败" }, { status: 500 });
  }
}
