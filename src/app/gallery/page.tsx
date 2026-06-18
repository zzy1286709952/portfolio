"use client";

import { useState, useEffect } from "react";
import { Camera } from "lucide-react";
import Lightbox from "@/components/ui/Lightbox";
import Link from "next/link";

interface Photo {
  id: number;
  image_url: string;
  alt: string;
  category: string;
}

export default function GalleryPage() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [filter, setFilter] = useState("全部");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/content/gallery")
      .then((r) => r.json())
      .then((data) => { setPhotos(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="min-h-screen pt-24 pb-16 px-4 flex items-center justify-center">
      <p className="text-current/50">加载中...</p>
    </div>
  );

  const categories = ["全部", ...Array.from(new Set(photos.map((p) => p.category)))];
  const filtered = filter === "全部" ? photos : photos.filter((p) => p.category === filter);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const nextImage = () => setLightboxIndex((lightboxIndex! + 1) % filtered.length);
  const prevImage = () => setLightboxIndex((lightboxIndex! - 1 + filtered.length) % filtered.length);

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <Camera size={32} className="mx-auto mb-4 text-peach dark:text-warm-peach-dark" />
          <h1 className="text-4xl font-bold gradient-text mb-2">相册</h1>
          <p className="text-current/50">生活中的美好瞬间</p>
        </div>

        {/* Category filters */}
        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-1.5 text-sm rounded-full transition-colors ${
                filter === cat
                  ? "bg-peach/20 text-peach dark:bg-warm-peach-dark/20 dark:text-warm-peach-dark"
                  : "glass-card text-current/50 hover:text-current"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Photo grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((photo, i) => (
            <button
              key={photo.id}
              onClick={() => openLightbox(i)}
              className="group relative overflow-hidden rounded-xl aspect-square glass-card p-1"
            >
              <img
                src={photo.image_url}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                onError={(e) => {
                  const el = e.target as HTMLImageElement;
                  el.style.display = "none";
                  el.parentElement!.classList.add("bg-peach/10", "flex", "items-center", "justify-center");
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                <p className="text-white text-sm">{photo.alt}</p>
              </div>
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-current/40 py-12">暂无照片</p>
        )}

        <div className="mt-12 text-center">
          <Link href="/" className="text-peach dark:text-warm-peach-dark hover:underline">
            ← 返回首页
          </Link>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          images={filtered.map(p => ({ src: p.image_url, alt: p.alt }))}
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onNext={nextImage}
          onPrev={prevImage}
        />
      )}
    </div>
  );
}
