"use client";

import { motion } from "framer-motion";
import { MapPin, GraduationCap, Cake, User } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import TimelineItem from "@/components/ui/TimelineItem";

interface AboutSectionProps {
  location: string;
  school: string;
  age: string;
  gender: string;
  occupation: string;
  description: string;
  timeline: { year: string; event: string }[];
}

export default function AboutSection({
  location, school, age, gender, occupation, description, timeline,
}: AboutSectionProps) {
  const infoItems = [
    { icon: <MapPin size={16} />, label: location, show: !!location },
    { icon: <GraduationCap size={16} />, label: school, show: !!school },
    { icon: <Cake size={16} />, label: `${age}岁`, show: !!age },
    { icon: <User size={16} />, label: gender, show: !!gender },
  ].filter((i) => i.show);

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-bold text-center mb-12 gradient-text"
        >
          关于我
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left: Bio */}
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <GlassCard>
              <p className="text-base leading-relaxed text-current/80 mb-6">
                {description}
              </p>
              <div className="space-y-3">
                {infoItems.map((item) => (
                  <div key={item.label} className="flex items-center gap-3 text-sm text-current/60">
                    <span className="text-peach dark:text-warm-peach-dark">{item.icon}</span>
                    <span>{item.label}</span>
                  </div>
                ))}
                {occupation && (
                  <div className="flex items-center gap-3 text-sm text-current/60">
                    <span className="text-peach dark:text-warm-peach-dark">💼</span>
                    <span>{occupation}</span>
                  </div>
                )}
              </div>
            </GlassCard>
          </motion.div>

          {/* Right: Timeline */}
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <GlassCard>
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <span className="text-peach dark:text-warm-peach-dark">📅</span>
                时光轴
              </h3>
              <div className="pl-2">
                {timeline.map((item, i) => (
                  <TimelineItem
                    key={`${item.year}-${i}`}
                    year={item.year}
                    event={item.event}
                    index={i}
                  />
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
