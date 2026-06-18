"use client";

import { motion } from "framer-motion";
import ProjectCard from "@/components/ui/ProjectCard";

interface ProjectsSectionProps {
  projects: {
    id: number;
    title: string;
    description: string;
    link: string;
    image_url: string;
    tags: string[];
  }[];
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-bold text-center mb-12 gradient-text"
        >
          项目作品
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <ProjectCard
                title={project.title}
                description={project.description}
                link={project.link}
                image={project.image_url}
                tags={project.tags}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
