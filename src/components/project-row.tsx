"use client";

import { ProjectCard } from "@/components/project-card";
import type { Project } from "@/types/project";

type ProjectRowProps = {
  title: string;
  projects: Project[];
};

export function ProjectRow({ title, projects }: ProjectRowProps) {
  return (
    <section className="group/row scroll-mt-28" aria-labelledby={`${title.replace(/\s+/g, "-").toLowerCase()}-heading`}>
      <div className="mx-auto max-w-[1560px] px-5 sm:px-8 lg:px-12">
        <h2 id={`${title.replace(/\s+/g, "-").toLowerCase()}-heading`} className="mb-7 text-xl font-bold text-brand-text md:text-2xl">
          {title}
        </h2>
      </div>
      <div className="overflow-x-auto overflow-y-visible px-5 pb-8 pt-2 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1560px] snap-x gap-4 pr-5">
          {projects.map((project) => (
            <ProjectCard key={`${title}-${project.id}`} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
