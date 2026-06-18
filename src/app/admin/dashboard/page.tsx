import AdminLayoutClient from "@/components/admin/AdminLayoutClient";

export default function DashboardPage() {
  return (
    <AdminLayoutClient>
      <h1 className="text-2xl font-bold mb-6">欢迎使用后台管理</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { title: "基本信息", desc: "修改昵称、简介、社交链接等", href: "/admin/settings" },
          { title: "时间线", desc: "管理人生里程碑事件", href: "/admin/timeline" },
          { title: "项目作品", desc: "增删改项目展示卡片", href: "/admin/projects" },
          { title: "技能", desc: "管理技能图标列表", href: "/admin/skills" },
          { title: "相册", desc: "管理照片和分类", href: "/admin/gallery" },
          { title: "博客", desc: "管理文章列表和内容", href: "/admin/blog" },
        ].map((card) => (
          <a
            key={card.href}
            href={card.href}
            className="glass-card p-5 hover:scale-[1.02] transition-transform cursor-pointer"
          >
            <h3 className="font-bold text-peach dark:text-warm-peach-dark mb-1">{card.title}</h3>
            <p className="text-sm text-current/50">{card.desc}</p>
          </a>
        ))}
      </div>
    </AdminLayoutClient>
  );
}
