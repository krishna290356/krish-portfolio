"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/skills";

export function SkillsRow() {
  return (
    <section id="skills" className="scroll-mt-28 bg-brand-bg py-16" aria-labelledby="skills-heading">
      <div className="mx-auto max-w-[1560px] px-5 sm:px-8 lg:px-12">
        <p className="text-sm font-black uppercase tracking-[0.28em] text-brand-accent">Skill Categories</p>
        <h2 id="skills-heading" className="mt-3 text-3xl font-black text-brand-text md:text-5xl">
          Built with a production stack
        </h2>
      </div>
      <div className="mt-8 overflow-x-auto px-5 pb-3 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1560px] gap-3 pr-5">
          {skills.map(({ name, icon: Icon }) => (
            <motion.div
              key={name}
              whileHover={{ y: -4 }}
              className="flex min-h-28 w-44 shrink-0 flex-col justify-between rounded-sm border border-[rgba(148,163,184,0.16)] bg-brand-surface p-4 shadow-[0_14px_42px_rgba(1,10,28,0.22)] transition hover:border-brand-accent/45 hover:bg-brand-hover"
            >
              <Icon className="h-6 w-6 text-brand-accent" aria-hidden="true" />
              <span className="text-sm font-bold text-brand-text">{name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
