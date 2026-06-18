import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPost, getBlogPosts } from "@/lib/data";
import { blogPosts as fallbackPosts } from "@/lib/config";
import { Calendar, ChevronLeft, BookOpen } from "lucide-react";
import { formatDate, estimateReadingTime } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) {
    const meta = fallbackPosts.find((p) => p.slug === slug);
    if (!meta) return { title: "文章未找到" };
    return { title: `${meta.title} — Ac` };
  }
  return { title: `${post.title} — Ac` };
}

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return (posts.length > 0 ? posts : fallbackPosts).map((post: any) => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    const meta = fallbackPosts.find((p) => p.slug === slug);
    if (!meta) notFound();
    // Fallback: show excerpt if DB not available
    return (
      <div className="min-h-screen pt-24 pb-16 px-4">
        <div className="max-w-3xl mx-auto">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-current/50 hover:text-peach dark:hover:text-warm-peach-dark mb-8 transition-colors">
            <ChevronLeft size={16} /> 返回文章列表
          </Link>
          <header className="mb-10">
            <div className="flex flex-wrap gap-2 mb-4">
              {(meta.tags || []).map((tag) => (
                <span key={tag} className="px-3 py-1 text-xs rounded-full bg-peach/15 text-peach dark:bg-warm-peach-dark/20 dark:text-warm-peach-dark">
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-4 gradient-text">{meta.title}</h1>
            <div className="flex items-center gap-4 text-sm text-current/40">
              <span className="flex items-center gap-1.5"><Calendar size={14} />{formatDate(meta.date)}</span>
            </div>
          </header>
          <article className="glass-card rounded-2xl p-8 leading-relaxed text-current/80">
            <pre className="whitespace-pre-wrap font-sans text-base">{meta.excerpt}</pre>
          </article>
          <div className="mt-12 pt-8 border-t border-current/10 text-center">
            <Link href="/blog" className="text-peach dark:text-warm-peach-dark hover:underline">← 回到博客列表</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-3xl mx-auto">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-current/50 hover:text-peach dark:hover:text-warm-peach-dark mb-8 transition-colors">
          <ChevronLeft size={16} /> 返回文章列表
        </Link>
        <header className="mb-10">
          <div className="flex flex-wrap gap-2 mb-4">
            {(post.tags || []).map((tag: string) => (
              <span key={tag} className="px-3 py-1 text-xs rounded-full bg-peach/15 text-peach dark:bg-warm-peach-dark/20 dark:text-warm-peach-dark">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-4 gradient-text">{post.title}</h1>
          <div className="flex items-center gap-4 text-sm text-current/40">
            <span className="flex items-center gap-1.5"><Calendar size={14} />{formatDate(post.date)}</span>
            <span className="flex items-center gap-1.5"><BookOpen size={14} />{estimateReadingTime(post.body || post.excerpt)}</span>
          </div>
        </header>
        <article className="glass-card rounded-2xl p-8 leading-relaxed text-current/80">
          <pre className="whitespace-pre-wrap font-sans text-base">{post.body || post.excerpt}</pre>
        </article>
        <div className="mt-12 pt-8 border-t border-current/10 text-center">
          <Link href="/blog" className="text-peach dark:text-warm-peach-dark hover:underline">← 回到博客列表</Link>
        </div>
      </div>
    </div>
  );
}
