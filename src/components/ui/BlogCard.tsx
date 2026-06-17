import { Calendar } from "lucide-react";
import Link from "next/link";
import GlassCard from "./GlassCard";
import { formatDate } from "@/lib/utils";

interface BlogCardProps {
  title: string;
  date: string;
  excerpt: string;
  slug: string;
  tags?: readonly string[];
}

export default function BlogCard({ title, date, excerpt, slug, tags }: BlogCardProps) {
  return (
    <GlassCard className="group">
      <Link href={`/blog/${slug}`} className="block">
        <div className="flex items-center gap-2 text-xs text-current/40 mb-2">
          <Calendar size={12} />
          <span>{formatDate(date)}</span>
        </div>
        <h3 className="text-lg font-bold mb-2 group-hover:text-peach transition-colors">
          {title}
        </h3>
        <p className="text-sm text-current/60 line-clamp-2">{excerpt}</p>
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 text-xs rounded-full bg-peach/15 text-peach dark:bg-warm-peach-dark/20 dark:text-warm-peach-dark"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </Link>
    </GlassCard>
  );
}
