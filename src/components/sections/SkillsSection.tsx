"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/lib/config";
import GlassCard from "@/components/ui/GlassCard";

export default function SkillsSection() {
  const { skills } = siteConfig;

  // Skill icon mapping — using emoji/SVG fallbacks since skill-icons-ts wasn't available
  const skillIcons: Record<string, string> = {
    React: "⚛️",
    NextJS: "▲",
    Vue: "💚",
    NodeJS: "🟢",
    Python: "🐍",
    Docker: "🐳",
    Linux: "🐧",
    Git: "📦",
    TailwindCSS: "🎨",
    MySQL: "🗄️",
  };

  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-bold text-center mb-12 gradient-text"
        >
          技能栈
        </motion.h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {skills.map((skill, i) => (
            <motion.div
              key={skill}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.08 }}
            >
              <GlassCard className="flex flex-col items-center gap-2 py-6 cursor-default">
                <span className="text-3xl">{skillIcons[skill] || "✨"}</span>
                <span className="text-sm text-current/70">{skill}</span>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
