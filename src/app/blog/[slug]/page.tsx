import type { Metadata } from "next";
import fs from "fs";
import path from "path";
import { read as matter } from "gray-matter";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/config";
import { Calendar, ChevronLeft, BookOpen } from "lucide-react";
import { formatDate, estimateReadingTime } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const contentDir = path.join(process.cwd(), "src", "content", "blog");

function getPostContent(slug: string) {
  const filePath = path.join(contentDir, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const { data, content } = matter(filePath);
  return { content, ...data };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const meta = blogPosts.find((p) => p.slug === slug);
  if (!meta) return { title: "文章未找到" };
  return { title: `${meta.title} — Ac` };
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const meta = blogPosts.find((p) => p.slug === slug);
  if (!meta) notFound();

  const fileData = getPostContent(slug);
  const content = fileData?.content || meta.excerpt;

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Back link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-current/50 hover:text-peach dark:hover:text-warm-peach-dark mb-8 transition-colors"
        >
          <ChevronLeft size={16} /> 返回文章列表
        </Link>

        {/* Header */}
        <header className="mb-10">
          <div className="flex flex-wrap gap-2 mb-4">
            {(meta.tags || []).map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs rounded-full bg-peach/15 text-peach dark:bg-warm-peach-dark/20 dark:text-warm-peach-dark"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-4 gradient-text">
            {meta.title}
          </h1>
          <div className="flex items-center gap-4 text-sm text-current/40">
            <span className="flex items-center gap-1.5">
              <Calendar size={14} />
              {formatDate(meta.date)}
            </span>
            <span className="flex items-center gap-1.5">
              <BookOpen size={14} />
              {estimateReadingTime(content)}
            </span>
          </div>
        </header>

        {/* Content */}
        <article className="glass-card rounded-2xl p-8 leading-relaxed text-current/80">
          <pre className="whitespace-pre-wrap font-sans text-base">
            {content}
          </pre>
        </article>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-current/10 text-center">
          <Link href="/blog" className="text-peach dark:text-warm-peach-dark hover:underline">
            ← 回到博客列表
          </Link>
        </div>
      </div>
    </div>
  );
}
