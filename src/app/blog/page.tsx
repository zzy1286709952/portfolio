import Link from "next/link";
import BlogCard from "@/components/ui/BlogCard";
import { BookOpen } from "lucide-react";
import { getBlogPosts } from "@/lib/data";
import { blogPosts as fallbackPosts } from "@/lib/config";

export const metadata = {
  title: "博客文章 — Ac",
  description: "我的文章和想法",
};

export default async function BlogPage() {
  const posts = await getBlogPosts();
  const sortedPosts = (posts.length > 0 ? posts : fallbackPosts).sort(
    (a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <BookOpen size={32} className="mx-auto mb-4 text-peach dark:text-warm-peach-dark" />
          <h1 className="text-4xl font-bold gradient-text mb-2">博客文章</h1>
          <p className="text-current/50">记录想法、技术和生活</p>
        </div>

        <div className="space-y-6">
          {sortedPosts.map((post: any) => (
            <BlogCard
              key={post.slug}
              title={post.title}
              date={post.date}
              excerpt={post.excerpt}
              slug={post.slug}
              tags={post.tags}
            />
          ))}
        </div>

        {sortedPosts.length === 0 && (
          <p className="text-center text-current/40 py-12">
            还没有文章，敬请期待~
          </p>
        )}

        <div className="mt-12 text-center">
          <Link href="/" className="text-peach dark:text-warm-peach-dark hover:underline">
            ← 返回首页
          </Link>
        </div>
      </div>
    </div>
  );
}
