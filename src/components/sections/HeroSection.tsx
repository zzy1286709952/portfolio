"use client";

import { motion } from "framer-motion";
import { Mail, MessageCircle, Send, Sparkles } from "lucide-react";
import SocialIcon from "@/components/ui/SocialIcon";

const GitHubIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

interface HeroSectionProps {
  name: string;
  displayName: string;
  tagline: string;
  motto: string;
  avatar: string;
  tags: string[];
  github: string;
  email: string;
  wechatQR: string;
  qqQR: string;
}

export default function HeroSection({
  name, displayName, tagline, motto, avatar, tags, github, email, wechatQR, qqQR,
}: HeroSectionProps) {
  const socials = [
    {
      href: github,
      icon: <GitHubIcon size={20} />,
      label: "GitHub",
      action: undefined,
    },
    {
      href: `mailto:${email}`,
      icon: <Mail size={20} />,
      label: "邮箱",
      action: undefined,
    },
    {
      href: "#",
      icon: <MessageCircle size={20} />,
      label: "微信",
      action: () => alert(`微信号二维码: ${wechatQR}`),
    },
    {
      href: "#",
      icon: <Send size={20} />,
      label: "QQ",
      action: () => alert(`QQ二维码: ${qqQR}`),
    },
  ].filter((s) => s.href !== "#");

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-peach/10 dark:bg-warm-peach-dark/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-teal/10 dark:bg-teal/5 blur-3xl" />
      </div>

      <div className="text-center relative z-10">
        {/* Avatar */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-6 inline-block"
        >
          <div className="relative">
            <div className="w-32 h-32 rounded-full glass-card p-1">
              <img
                src={avatar}
                alt={name}
                className="w-full h-full rounded-full object-cover bg-peach/20"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${displayName}&backgroundColor=E8A87C`;
                }}
              />
            </div>
            {/* Decorative ring */}
            <div className="absolute inset-0 -m-2 rounded-full border-2 border-peach/30 dark:border-warm-peach-dark/30" />
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-5xl sm:text-6xl md:text-7xl font-handwriting gradient-text mb-3"
        >
          {displayName}
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-lg sm:text-xl text-current/60 mb-4"
        >
          {tagline}
        </motion.p>

        {/* Motto */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex items-center justify-center gap-2 text-sm text-peach dark:text-warm-peach-dark mb-6"
        >
          <Sparkles size={14} />
          <span className="italic">{motto}</span>
          <Sparkles size={14} />
        </motion.div>

        {/* Tags */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-2 mb-8"
        >
          {tags.map((tag, i) => (
            <span
              key={i}
              className="px-3 py-1 text-xs rounded-full glass-card text-current/70"
            >
              {tag}
            </span>
          ))}
        </motion.div>

        {/* Social Icons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex justify-center gap-4"
        >
          {socials.map((s) => (
            <SocialIcon
              key={s.label}
              href={s.href}
              icon={s.icon}
              label={s.label}
              onClick={s.action}
            />
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-current/30 text-sm"
      >
        ↓ 向下滚动
      </motion.div>
    </section>
  );
}
