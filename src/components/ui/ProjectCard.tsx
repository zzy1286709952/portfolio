"use client";

import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import GlassCard from "./GlassCard";

interface ProjectCardProps {
  title: string;
  description: string;
  link: string;
  image?: string;
  tags?: readonly string[];
}

export default function ProjectCard({ title, description, link, image, tags }: ProjectCardProps) {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -6 }}
      className="block"
    >
      <GlassCard className="h-full group">
        {image && (
          <div className="mb-4 overflow-hidden rounded-xl">
            <img
              src={image}
              alt={title}
              className="w-full h-40 object-cover transition-transform duration-500 group-hover:scale-105"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
        )}
        <h3 className="text-lg font-bold mb-1 flex items-center justify-between">
          {title}
          <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity text-peach" />
        </h3>
        <p className="text-sm text-current/60 mb-3">{description}</p>
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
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
      </GlassCard>
    </motion.a>
  );
}
