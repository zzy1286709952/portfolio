"use client";

import AdminLayoutClient from "@/components/admin/AdminLayoutClient";
import { useState, useEffect } from "react";

interface Skill {
  id: number;
  name: string;
  display_order: number;
}

export default function SkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [newSkill, setNewSkill] = useState("");
  const [loading, setLoading] = useState(true);

  async function load() {
    const res = await fetch("/api/admin/skills");
    const data = await res.json();
    setSkills(data);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function handleAdd() {
    if (!newSkill.trim()) return;
    await fetch("/api/admin/skills", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newSkill.trim() }),
    });
    setNewSkill("");
    load();
  }

  async function handleDelete(id: number) {
    if (!confirm("确定删除？")) return;
    await fetch(`/api/admin/skills/${id}`, { method: "DELETE" });
    load();
  }

  if (loading) return <AdminLayoutClient><p className="text-center py-8">加载中...</p></AdminLayoutClient>;

  return (
    <AdminLayoutClient>
      <div className="max-w-2xl">
        <h1 className="text-2xl font-bold mb-6">技能管理</h1>

        <div className="glass-card p-4 mb-6">
          <div className="flex gap-2">
            <input
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAdd()}
              placeholder="输入技能名称"
              className="flex-1 px-3 py-2 rounded-lg bg-white/50 dark:bg-black/20 border border-current/10 outline-none focus:border-peach/50"
            />
            <button onClick={handleAdd} className="px-4 py-2 bg-peach text-white rounded-lg hover:bg-coral transition">添加</button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <div key={skill.id} className="glass-card px-4 py-2 flex items-center gap-2">
              <span>{skill.name}</span>
              <button onClick={() => handleDelete(skill.id)} className="text-red-500 hover:text-red-600">×</button>
            </div>
          ))}
        </div>
      </div>
    </AdminLayoutClient>
  );
}
