"use client";

import Link from "next/link";
import { useState } from "react";

const menuItems = [
  { href: "/admin/dashboard", label: "概览" },
  { href: "/admin/settings", label: "基本信息" },
  { href: "/admin/timeline", label: "时间线" },
  { href: "/admin/projects", label: "项目作品" },
  { href: "/admin/skills", label: "技能" },
  { href: "/admin/gallery", label: "相册" },
  { href: "/admin/blog", label: "博客文章" },
];

export default function AdminLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.href = "/admin/login";
  }

  return (
    <div className="min-h-screen bg-warm-cream dark:bg-warm-dark flex">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-48" : "w-0"
        } bg-white/80 dark:bg-black/30 backdrop-blur-md border-r border-current/10 transition-all duration-300 overflow-hidden flex flex-col`}
      >
        <div className="p-4 border-b border-current/10">
          <h2 className="font-bold text-peach dark:text-warm-peach-dark">后台管理</h2>
        </div>
        <nav className="flex-1 p-2 space-y-1">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block px-3 py-2 rounded-lg hover:bg-peach/10 text-sm transition"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-2 border-t border-current/10">
          <button
            onClick={handleLogout}
            className="w-full px-3 py-2 rounded-lg hover:bg-red-500/10 text-red-500 text-sm transition"
          >
            退出登录
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        {/* Top bar */}
        <header className="sticky top-0 z-10 bg-white/80 dark:bg-black/30 backdrop-blur-md border-b border-current/10 px-4 py-3 flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-current/5 transition"
          >
            ☰
          </button>
          <h1 className="font-semibold">
            {menuItems.find((m) => m.href === location.pathname)?.label || "管理面板"}
          </h1>
        </header>
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}
