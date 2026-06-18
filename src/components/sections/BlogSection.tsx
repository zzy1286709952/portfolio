"use client";

import { motion } from "framer-motion";
import BlogCard from "@/components/ui/BlogCard";
import Link from "next/link";

interface BlogPreviewSectionProps {
  posts: {
    slug: string;
    title: string;
    date: string;
    excerpt: string;
    tags: string[];
  }[];
}

export default function BlogPreviewSection({ posts }: BlogPreviewSectionProps) {
  const recentPosts = posts.slice(0, 3);

  return (
    <section id="blog" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <motion.h2
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold gradient-text"
          >
            最新文章
          </motion.h2>
          <Link
            href="/blog"
            className="text-sm text-peach dark:text-warm-peach-dark hover:underline"
          >
            查看全部 →
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentPosts.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <BlogCard
                title={post.title}
                date={post.date}
                excerpt={post.excerpt}
                slug={post.slug}
                tags={post.tags}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
