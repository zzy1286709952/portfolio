"use client";

import { ReactNode, useState } from "react";
import { motion } from "framer-motion";

interface SocialIconProps {
  href: string;
  icon: ReactNode;
  label: string;
  onClick?: () => void;
}

export default function SocialIcon({ href, icon, label, onClick }: SocialIconProps) {
  const [hovered, setHovered] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    if (onClick) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <motion.a
      href={href}
      target={onClick ? undefined : "_blank"}
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={handleClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="relative flex items-center"
    >
      <div className="p-2.5 rounded-full glass-card hover:bg-peach/20 transition-colors cursor-pointer">
        {icon}
      </div>
      {/* Tooltip */}
      <motion.span
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : 10 }}
        className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs bg-current/10 px-2 py-0.5 rounded"
      >
        {label}
      </motion.span>
    </motion.a>
  );
}
