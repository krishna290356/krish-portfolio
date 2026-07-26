"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Project } from "@/types/project";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.article
      className="group/card relative h-[178px] w-[78vw] max-w-[360px] shrink-0 snap-start overflow-hidden rounded-sm border border-[rgba(148,163,184,0.16)] bg-brand-surface shadow-cinema outline-none transition-colors hover:border-brand-accent/45 sm:w-[320px] md:h-[190px] md:w-[342px] lg:w-[360px]"
      whileHover={{ scale: 1.06, y: -8 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
    >
      <Image
        src={project.image}
        alt={`${project.title} project thumbnail`}
        fill
        sizes="(max-width: 640px) 78vw, 360px"
        className="object-cover transition duration-500 group-hover/card:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/42 to-transparent opacity-88 transition group-hover/card:opacity-95" />
      <div className="absolute inset-x-0 bottom-0 p-4 transition duration-300 md:translate-y-9 md:group-hover/card:translate-y-0">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-lg font-black text-brand-text">{project.title}</h3>
            <p className="truncate text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">{project.category}</p>
          </div>
          <span className="shrink-0 rounded-sm border border-brand-accent/30 bg-brand-accent/12 px-2 py-1 text-[11px] font-bold text-brand-accent">
            {project.status}
          </span>
        </div>

        <p className="mt-3 line-clamp-1 text-sm leading-6 text-brand-muted opacity-100 md:opacity-0 md:transition md:group-hover/card:opacity-100">
          {project.shortDescription}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-brand-muted opacity-100 md:opacity-0 md:transition md:group-hover/card:opacity-100">
          <span>{project.year}</span>
          <span aria-hidden="true">•</span>
          <span>{project.techStack.slice(0, 2).join(" + ")}</span>
        </div>
      </div>
    </motion.article>
  );
}
