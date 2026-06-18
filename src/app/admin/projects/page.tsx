"use client";

import AdminLayoutClient from "@/components/admin/AdminLayoutClient";
import { useState, useEffect } from "react";

interface Project {
  id: number;
  title: string;
  description: string;
  link: string;
  image_url: string;
  tags: string[];
  display_order: number;
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [editing, setEditing] = useState<Project | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [link, setLink] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [tagsStr, setTagsStr] = useState("");
  const [loading, setLoading] = useState(true);

  async function load() {
    const res = await fetch("/api/admin/projects");
    const data = await res.json();
    setProjects(data);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function handleSave() {
    const tags = tagsStr.split(",").map((t) => t.trim()).filter(Boolean);
    if (editing) {
      await fetch(`/api/admin/projects/${editing.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, link, imageUrl, tags }),
      });
    } else {
      await fetch("/api/admin/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, link, imageUrl, tags }),
      });
    }
    setEditing(null);
    setTitle(""); setDescription(""); setLink(""); setImageUrl(""); setTagsStr("");
    load();
  }

  async function handleDelete(id: number) {
    if (!confirm("确定删除？")) return;
    await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
    load();
  }

  if (loading) return <AdminLayoutClient><p className="text-center py-8">加载中...</p></AdminLayoutClient>;

  return (
    <AdminLayoutClient>
      <div className="max-w-2xl">
        <h1 className="text-2xl font-bold mb-6">项目作品管理</h1>

        <div className="glass-card p-4 mb-6">
          <h3 className="font-bold mb-3">{editing ? "编辑项目" : "添加新项目"}</h3>
          <div className="space-y-3">
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="项目名称" className="w-full px-3 py-2 rounded-lg bg-white/50 dark:bg-black/20 border border-current/10 outline-none focus:border-peach/50" />
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="项目描述" className="w-full px-3 py-2 rounded-lg bg-white/50 dark:bg-black/20 border border-current/10 outline-none focus:border-peach/50 min-h-[60px]" />
            <input value={link} onChange={(e) => setLink(e.target.value)} placeholder="项目链接" className="w-full px-3 py-2 rounded-lg bg-white/50 dark:bg-black/20 border border-current/10 outline-none focus:border-peach/50" />
            <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="封面图路径" className="w-full px-3 py-2 rounded-lg bg-white/50 dark:bg-black/20 border border-current/10 outline-none focus:border-peach/50" />
            <input value={tagsStr} onChange={(e) => setTagsStr(e.target.value)} placeholder="标签（逗号分隔，如 Vue,全栈）" className="w-full px-3 py-2 rounded-lg bg-white/50 dark:bg-black/20 border border-current/10 outline-none focus:border-peach/50" />
            <div className="flex gap-2">
              <button onClick={handleSave} className="px-4 py-2 bg-peach text-white rounded-lg hover:bg-coral transition">{editing ? "更新" : "添加"}</button>
              {editing && (
                <button onClick={() => { setEditing(null); setTitle(""); setDescription(""); setLink(""); setImageUrl(""); setTagsStr(""); }} className="px-4 py-2 bg-current/10 rounded-lg hover:bg-current/20 transition">取消</button>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          {projects.map((p) => (
            <div key={p.id} className="glass-card p-3 flex items-center justify-between">
              <div>
                <span className="font-bold mr-2">{p.title}</span>
                <span className="text-sm text-current/50">{p.description}</span>
                <div className="flex gap-1 mt-1">
                  {p.tags.map((t) => (
                    <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-peach/20">{t}</span>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setEditing(p); setTitle(p.title); setDescription(p.description); setLink(p.link); setImageUrl(p.image_url || ""); setTagsStr(p.tags.join(", ")); }} className="px-3 py-1 text-sm bg-peach/20 rounded hover:bg-peach/30 transition">编辑</button>
                <button onClick={() => handleDelete(p.id)} className="px-3 py-1 text-sm bg-red-500/20 rounded hover:bg-red-500/30 transition text-red-500">删除</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayoutClient>
  );
}
