"use client";

import AdminLayoutClient from "@/components/admin/AdminLayoutClient";
import { useState, useEffect } from "react";

interface Photo {
  id: number;
  image_url: string;
  alt: string;
  category: string;
  display_order: number;
}

export default function GalleryPage() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [imageUrl, setImageUrl] = useState("");
  const [alt, setAlt] = useState("");
  const [category, setCategory] = useState("生活");
  const [editing, setEditing] = useState<Photo | null>(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    const res = await fetch("/api/admin/gallery");
    const data = await res.json();
    setPhotos(data);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function handleSave() {
    if (editing) {
      await fetch(`/api/admin/gallery/${editing.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageUrl, alt, category }),
      });
    } else {
      await fetch("/api/admin/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageUrl, alt, category }),
      });
    }
    setEditing(null);
    setImageUrl("");
    setAlt("");
    setCategory("生活");
    load();
  }

  async function handleDelete(id: number) {
    if (!confirm("确定删除？")) return;
    await fetch(`/api/admin/gallery/${id}`, { method: "DELETE" });
    load();
  }

  if (loading) return <AdminLayoutClient><p className="text-center py-8">加载中...</p></AdminLayoutClient>;

  return (
    <AdminLayoutClient>
      <div className="max-w-3xl">
        <h1 className="text-2xl font-bold mb-6">相册管理</h1>

        <div className="glass-card p-4 mb-6">
          <h3 className="font-bold mb-3">{editing ? "编辑照片" : "添加照片"}</h3>
          <div className="space-y-3">
            <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="图片路径" className="w-full px-3 py-2 rounded-lg bg-white/50 dark:bg-black/20 border border-current/10 outline-none focus:border-peach/50" />
            <input value={alt} onChange={(e) => setAlt(e.target.value)} placeholder="描述文字" className="w-full px-3 py-2 rounded-lg bg-white/50 dark:bg-black/20 border border-current/10 outline-none focus:border-peach/50" />
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-3 py-2 rounded-lg bg-white/50 dark:bg-black/20 border border-current/10 outline-none focus:border-peach/50">
              <option value="生活">生活</option>
              <option value="旅行">旅行</option>
              <option value="风景">风景</option>
              <option value="日常">日常</option>
            </select>
            <div className="flex gap-2">
              <button onClick={handleSave} className="px-4 py-2 bg-peach text-white rounded-lg hover:bg-coral transition">{editing ? "更新" : "添加"}</button>
              {editing && (
                <button onClick={() => { setEditing(null); setImageUrl(""); setAlt(""); setCategory("生活"); }} className="px-4 py-2 bg-current/10 rounded-lg hover:bg-current/20 transition">取消</button>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {photos.map((photo) => (
            <div key={photo.id} className="glass-card p-2 group relative">
              <img src={photo.image_url} alt={photo.alt} className="w-full aspect-square object-cover rounded-lg bg-current/5" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; (e.target as HTMLImageElement).parentElement!.innerHTML = `<div class="w-full aspect-square flex items-center justify-center text-4xl">🖼️</div><p class="text-xs mt-1 text-center">${photo.alt}</p>`; }} />
              <p className="text-sm mt-1 truncate">{photo.alt}</p>
              <span className="text-xs px-2 py-0.5 rounded-full bg-peach/20">{photo.category}</span>
              <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition">
                <button onClick={() => { setEditing(photo); setImageUrl(photo.image_url); setAlt(photo.alt); setCategory(photo.category); }} className="px-2 py-1 text-xs bg-peach/80 text-white rounded">编辑</button>
                <button onClick={() => handleDelete(photo.id)} className="px-2 py-1 text-xs bg-red-500/80 text-white rounded">删除</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayoutClient>
  );
}
