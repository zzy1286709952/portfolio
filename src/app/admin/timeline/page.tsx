"use client";

import AdminLayoutClient from "@/components/admin/AdminLayoutClient";
import { useState, useEffect } from "react";

interface TimelineItem {
  id: number;
  year: string;
  event: string;
  display_order: number;
}

export default function TimelinePage() {
  const [items, setItems] = useState<TimelineItem[]>([]);
  const [editing, setEditing] = useState<TimelineItem | null>(null);
  const [year, setYear] = useState("");
  const [event, setEvent] = useState("");
  const [loading, setLoading] = useState(true);

  async function load() {
    const res = await fetch("/api/admin/timeline");
    const data = await res.json();
    setItems(data);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function handleSave() {
    if (editing) {
      await fetch(`/api/admin/timeline/${editing.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ year, event, displayOrder: editing.display_order }),
      });
    } else {
      await fetch("/api/admin/timeline", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ year, event }),
      });
    }
    setEditing(null);
    setYear("");
    setEvent("");
    load();
  }

  async function handleDelete(id: number) {
    if (!confirm("确定删除？")) return;
    await fetch(`/api/admin/timeline/${id}`, { method: "DELETE" });
    load();
  }

  if (loading) return <AdminLayoutClient><p className="text-center py-8">加载中...</p></AdminLayoutClient>;

  return (
    <AdminLayoutClient>
      <div className="max-w-2xl">
        <h1 className="text-2xl font-bold mb-6">时间线管理</h1>

        <div className="glass-card p-4 mb-6">
          <h3 className="font-bold mb-3">{editing ? "编辑条目" : "添加新条目"}</h3>
          <div className="space-y-3">
            <input
              value={year}
              onChange={(e) => setYear(e.target.value)}
              placeholder="年份（如 2025）"
              className="w-full px-3 py-2 rounded-lg bg-white/50 dark:bg-black/20 border border-current/10 outline-none focus:border-peach/50"
            />
            <input
              value={event}
              onChange={(e) => setEvent(e.target.value)}
              placeholder="事件描述"
              className="w-full px-3 py-2 rounded-lg bg-white/50 dark:bg-black/20 border border-current/10 outline-none focus:border-peach/50"
            />
            <div className="flex gap-2">
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-peach text-white rounded-lg hover:bg-coral transition"
              >
                {editing ? "更新" : "添加"}
              </button>
              {editing && (
                <button
                  onClick={() => { setEditing(null); setYear(""); setEvent(""); }}
                  className="px-4 py-2 bg-current/10 rounded-lg hover:bg-current/20 transition"
                >
                  取消
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          {items.map((item) => (
            <div
              key={item.id}
              className="glass-card p-3 flex items-center justify-between"
            >
              <div>
                <span className="font-bold text-peach dark:text-warm-peach-dark mr-3">
                  {item.year}
                </span>
                <span>{item.event}</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setEditing(item);
                    setYear(item.year);
                    setEvent(item.event);
                  }}
                  className="px-3 py-1 text-sm bg-peach/20 rounded hover:bg-peach/30 transition"
                >
                  编辑
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="px-3 py-1 text-sm bg-red-500/20 rounded hover:bg-red-500/30 transition text-red-500"
                >
                  删除
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayoutClient>
  );
}
