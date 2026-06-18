"use client";

import AdminLayoutClient from "@/components/admin/AdminLayoutClient";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";

export default function BlogEditorPage() {
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;
  const isNew = slug === "new";

  const [title, setTitle] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [excerpt, setExcerpt] = useState("");
  const [tagsStr, setTagsStr] = useState("");
  const [coverImageUrl, setCoverImageUrl] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isNew) {
      fetch(`/api/admin/blog/${slug}`)
        .then((r) => r.json())
        .then((data) => {
          setTitle(data.title);
          setDate(data.date);
          setExcerpt(data.excerpt);
          setTagsStr((data.tags || []).join(", "));
          setCoverImageUrl(data.cover_image_url || "");
          setBody(data.body || "");
          setLoading(false);
        })
        .catch(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [isNew, slug]);

  async function handleSave() {
    setSaving(true);
    const tags = tagsStr.split(",").map((t) => t.trim()).filter(Boolean);
    const postSlug = slug === "new" ? title.toLowerCase().replace(/\s+/g, "-") : slug;

    await fetch(isNew ? "/api/admin/blog" : `/api/admin/blog/${postSlug}`, {
      method: isNew ? "POST" : "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug: postSlug,
        title,
        date,
        excerpt,
        tags,
        coverImageUrl,
        body,
      }),
    });
    setSaving(false);
    router.push("/admin/blog");
  }

  if (loading) return <AdminLayoutClient><p className="text-center py-8">加载中...</p></AdminLayoutClient>;

  return (
    <AdminLayoutClient>
      <div className="max-w-3xl">
        <h1 className="text-2xl font-bold mb-6">{isNew ? "新建文章" : "编辑文章"}</h1>

        <div className="space-y-4 mb-8">
          <div>
            <label className="block text-sm font-medium mb-1">标题</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-3 py-2 rounded-lg bg-white/50 dark:bg-black/20 border border-current/10 outline-none focus:border-peach/50" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">日期</label>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-3 py-2 rounded-lg bg-white/50 dark:bg-black/20 border border-current/10 outline-none focus:border-peach/50" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">标签（逗号分隔）</label>
              <input value={tagsStr} onChange={(e) => setTagsStr(e.target.value)} placeholder="技术, 生活" className="w-full px-3 py-2 rounded-lg bg-white/50 dark:bg-black/20 border border-current/10 outline-none focus:border-peach/50" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">摘要</label>
            <input value={excerpt} onChange={(e) => setExcerpt(e.target.value)} className="w-full px-3 py-2 rounded-lg bg-white/50 dark:bg-black/20 border border-current/10 outline-none focus:border-peach/50" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">封面图路径</label>
            <input value={coverImageUrl} onChange={(e) => setCoverImageUrl(e.target.value)} placeholder="/img/cover.jpg" className="w-full px-3 py-2 rounded-lg bg-white/50 dark:bg-black/20 border border-current/10 outline-none focus:border-peach/50" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">正文（Markdown）</label>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white/50 dark:bg-black/20 border border-current/10 outline-none focus:border-peach/50 min-h-[400px] font-mono text-sm"
            />
          </div>
        </div>

        <div className="flex gap-2">
          <button onClick={handleSave} disabled={saving} className="px-6 py-2 bg-peach text-white rounded-lg hover:bg-coral transition disabled:opacity-50">
            {saving ? "保存中..." : "保存文章"}
          </button>
          <button onClick={() => router.back()} className="px-4 py-2 bg-current/10 rounded-lg hover:bg-current/20 transition">
            取消
          </button>
        </div>
      </div>
    </AdminLayoutClient>
  );
}
