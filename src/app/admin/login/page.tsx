import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { verifySession } from "@/lib/admin/session";

export default async function LoginPage() {
  // 如果已登录，直接跳到后台
  const cookieHeader = (await headers()).get("cookie") || "";
  const cookies = Object.fromEntries(
    cookieHeader.split(";").map((c) => c.trim().split("="))
  );
  const session = await verifySession(cookies["admin_session"]);
  if (session) {
    redirect("/admin/dashboard");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-warm-cream to-peach/20 dark:from-warm-dark dark:to-warm-surface-dark flex items-center justify-center px-4">
      <div className="glass-card w-full max-w-md p-8">
        <h1 className="text-2xl font-bold text-center mb-2">后台管理</h1>
        <p className="text-center text-current/50 mb-8">请输入密码登录</p>

        <form action="/api/admin/auth" method="POST" className="space-y-4">
          <div>
            <input
              type="password"
              name="password"
              placeholder="密码"
              className="w-full px-4 py-3 rounded-lg bg-white/50 dark:bg-black/20 border border-current/10 focus:border-peach/50 outline-none transition"
              autoFocus
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-peach hover:bg-coral text-white rounded-lg transition"
          >
            登录
          </button>
        </form>
      </div>
    </div>
  );
}
