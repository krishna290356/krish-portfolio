"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Github, Play, X } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import type { Project } from "@/types/project";

type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
};

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="fixed inset-0 z-[80] overflow-y-auto bg-brand-bg/84 p-0 backdrop-blur-sm md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onMouseDown={onClose}
        >
          <motion.div
            className="mx-auto min-h-screen max-w-5xl overflow-hidden border border-[rgba(148,163,184,0.16)] bg-brand-surface shadow-cinema md:min-h-0 md:rounded-sm"
            initial={{ opacity: 0, y: 42, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.98 }}
            transition={{ duration: 0.24 }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="relative h-[54vw] min-h-[330px] max-h-[520px]">
              <Image src={project.banner} alt={`${project.title} banner`} fill sizes="(max-width: 1024px) 100vw, 1024px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-surface via-brand-surface/56 to-brand-bg/24" />
              <button
                type="button"
                onClick={onClose}
                className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-sm border border-[rgba(148,163,184,0.16)] bg-brand-bg/70 text-brand-text transition hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                aria-label="Close project details"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
                <p className="mb-2 text-sm font-black uppercase tracking-[0.26em] text-brand-accent">{project.category}</p>
                <h2 id="project-modal-title" className="text-4xl font-black text-brand-text sm:text-6xl">
                  {project.title}
                </h2>
                <p className="mt-3 max-w-3xl text-lg font-semibold text-brand-muted">{project.pitch}</p>
              </div>
            </div>

            <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[1.3fr_0.7fr]">
              <div className="space-y-8">
                <div className="flex flex-wrap gap-3">
                  <a
                    href={project.demoUrl}
                    className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-brand-primary px-5 py-3 text-sm font-bold text-white shadow-glow transition hover:bg-brand-primaryHover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                  >
                    <Play className="h-4 w-4 fill-white" aria-hidden="true" />
                    Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-[rgba(148,163,184,0.16)] bg-brand-hover/72 px-5 py-3 text-sm font-bold text-brand-text transition hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    GitHub
                  </a>
                </div>

                <ModalSection title="Overview" body={project.overview} />
                <ModalSection title="Problem" body={project.problem} />
                <ModalSection title="Solution" body={project.solution} />

                <section>
                  <h3 className="text-xl font-bold text-brand-text">Screenshots</h3>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {project.screenshots.map((screenshot) => (
                      <div key={screenshot} className="relative aspect-video overflow-hidden rounded-sm border border-[rgba(148,163,184,0.16)] bg-brand-bg">
                        <Image src={screenshot} alt={`${project.title} screenshot`} fill sizes="(max-width: 640px) 100vw, 450px" className="object-cover" />
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              <aside className="space-y-7">
                <DetailList title="Core Features" items={project.features} />
                <DetailList title="Tech Stack" items={project.techStack} />
                <DetailList title="Challenges Solved" items={project.challenges} />
                <div className="rounded-sm border border-[rgba(148,163,184,0.16)] bg-brand-hover/40 p-5">
                  <p className="text-sm text-brand-muted">Metadata</p>
                  <div className="mt-3 flex flex-wrap gap-2 text-sm font-semibold text-brand-text/82">
                    <span>{project.year}</span>
                    <span aria-hidden="true">•</span>
                    <span>{project.status}</span>
                    <span aria-hidden="true">•</span>
                    <span>{project.category}</span>
                  </div>
                </div>
              </aside>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function ModalSection({ title, body }: { title: string; body: string }) {
  return (
    <section>
      <h3 className="text-xl font-bold text-brand-text">{title}</h3>
      <p className="mt-3 text-base leading-8 text-brand-muted">{body}</p>
    </section>
  );
}

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="rounded-sm border border-[rgba(148,163,184,0.16)] bg-brand-hover/40 p-5">
      <h3 className="text-lg font-bold text-brand-text">{title}</h3>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-brand-muted">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
