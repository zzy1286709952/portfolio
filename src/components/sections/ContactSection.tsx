"use client";

import { motion } from "framer-motion";
import { Mail, MessageCircle, Send } from "lucide-react";
import SocialIcon from "@/components/ui/SocialIcon";
import GlassCard from "@/components/ui/GlassCard";

interface ContactSectionProps {
  github: string;
  email: string;
  wechatQR: string;
  qqQR: string;
}

const GitHubIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

export default function ContactSection({ github, email, wechatQR, qqQR }: ContactSectionProps) {
  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-bold text-center mb-12 gradient-text"
        >
          联系我
        </motion.h2>

        <GlassCard className="text-center max-w-xl mx-auto">
          <p className="text-current/60 mb-8">
            有任何想法或合作机会？欢迎通过以下方式联系我~
          </p>

          <div className="flex justify-center gap-6">
            <SocialIcon
              href={github}
              icon={<GitHubIcon size={24} />}
              label="GitHub"
            />
            <SocialIcon
              href={`mailto:${email}`}
              icon={<Mail size={24} />}
              label="邮箱"
            />
            <SocialIcon
              href="#"
              icon={<MessageCircle size={24} />}
              label="微信"
              onClick={() => {
                alert(`微信二维码: ${wechatQR}\n\n请把图片放到 public/img/wxzsm.jpg 来替换这个提示`);
              }}
            />
            <SocialIcon
              href="#"
              icon={<Send size={24} />}
              label="QQ"
              onClick={() => {
                alert(`QQ二维码: ${qqQR}\n\n请把图片放到 public/img/qq1.jpg 来替换这个提示`);
              }}
            />
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
