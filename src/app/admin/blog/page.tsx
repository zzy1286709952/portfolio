"use client";

import AdminLayoutClient from "@/components/admin/AdminLayoutClient";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface BlogPost {
  id: number;
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  cover_image_url: string;
}

export default function BlogPage() {
  const router = useRouter();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/blog")
      .then((r) => r.json())
      .then((data) => { setPosts(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  async function handleDelete(slug: string) {
    if (!confirm("确定删除这篇文章？")) return;
    await fetch(`/api/admin/blog/${slug}`, { method: "DELETE" });
    setPosts(posts.filter((p) => p.slug !== slug));
  }

  if (loading) return <AdminLayoutClient><p className="text-center py-8">加载中...</p></AdminLayoutClient>;

  return (
    <AdminLayoutClient>
      <div className="max-w-3xl">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">博客文章</h1>
          <button
            onClick={() => router.push("/admin/blog/new")}
            className="px-4 py-2 bg-peach text-white rounded-lg hover:bg-coral transition"
          >
            + 新建文章
          </button>
        </div>

        <div className="space-y-3">
          {posts.map((post) => (
            <div key={post.slug} className="glass-card p-4 flex items-center justify-between">
              <div>
                <h3 className="font-bold">{post.title}</h3>
                <p className="text-sm text-current/50">{post.date} · {post.excerpt.substring(0, 50)}...</p>
                <div className="flex gap-1 mt-1">
                  {post.tags.map((t) => (
                    <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-peach/20">{t}</span>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => router.push(`/admin/blog/${post.slug}/edit`)}
                  className="px-3 py-1 text-sm bg-peach/20 rounded hover:bg-peach/30 transition"
                >
                  编辑
                </button>
                <button
                  onClick={() => handleDelete(post.slug)}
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
