"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

interface GalleryPreviewSectionProps {
  photos: {
    id: number;
    image_url: string;
    alt: string;
    category: string;
  }[];
}

export default function GalleryPreviewSection({ photos }: GalleryPreviewSectionProps) {
  const previewPhotos = photos.slice(0, 6);

  return (
    <section id="gallery" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <motion.h2
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold gradient-text"
          >
            相册
          </motion.h2>
          <Link
            href="/gallery"
            className="flex items-center gap-1 text-sm text-peach dark:text-warm-peach-dark hover:underline"
          >
            全部照片 <ChevronRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {previewPhotos.map((photo, i) => (
            <motion.div
              key={photo.id}
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group relative overflow-hidden rounded-xl aspect-square"
            >
              <img
                src={photo.image_url}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                onError={(e) => {
                  const el = e.target as HTMLImageElement;
                  el.style.display = "none";
                  el.parentElement!.classList.add("bg-peach/20", "flex", "items-center", "justify-center");
                  el.parentElement!.innerHTML = `<span class="text-4xl">📷</span>`;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <p className="text-white text-sm">{photo.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
