"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Project } from "@/types/project";

type HeroProps = {
  project: Project;
  onMoreInfo: () => void;
};

export function Hero(props: HeroProps) {
  void props;

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-72px)] overflow-hidden bg-brand-bg pt-[72px] max-md:min-h-[100svh]"
      aria-label="Developer portfolio introduction"
    >
      <motion.div
        className="absolute inset-0 z-0"
        animate={{ scale: [1, 1.015, 1], y: [0, -4, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      >
        <Image
          src="/images/hero-developer.png"
          alt="Developer working at a dual-monitor desk with a BUILD SOLVE IMPACT neon sign"
          fill
          priority
          sizes="100vw"
          className="h-full w-full object-cover object-[62%_center] sm:object-[64%_center] lg:object-right"
        />
      </motion.div>

      <div className="absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(2,6,23,0.98)_0%,rgba(2,6,23,0.92)_25%,rgba(2,6,23,0.68)_48%,rgba(2,6,23,0.20)_72%,rgba(2,6,23,0.05)_100%)] max-md:bg-[linear-gradient(90deg,rgba(2,6,23,0.98)_0%,rgba(2,6,23,0.94)_34%,rgba(2,6,23,0.78)_62%,rgba(2,6,23,0.42)_100%)]" />
      <div className="absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(2,6,23,0.20)_0%,rgba(2,6,23,0.05)_45%,rgba(2,6,23,0.55)_100%)] max-md:bg-[linear-gradient(180deg,rgba(2,6,23,0.42)_0%,rgba(2,6,23,0.24)_45%,rgba(2,6,23,0.78)_100%)]" />

      <div className="relative z-[2] mx-auto flex min-h-[calc(100vh-144px)] max-w-[1500px] items-center px-5 py-8 sm:px-8 md:py-10 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="max-w-[680px] text-center lg:text-left"
        >
          <p className="mb-7 text-xs font-black uppercase tracking-[0.34em] text-white/68 sm:text-sm">
            A WEB DEVELOPER
          </p>
          <h1 className="text-[clamp(2.5rem,12vw,4rem)] font-black leading-[0.96] tracking-[-0.04em] text-brand-text sm:text-[clamp(3rem,4.7vw,5.5rem)]">
            WHO BUILDS
            <span className="mt-2 block bg-gradient-to-r from-brand-primary via-brand-primaryHover to-brand-accent bg-clip-text text-transparent">
              SaaS PRODUCTS &amp;
            </span>
            <span className="mt-2 block text-brand-text">DIGITAL EXPERIENCES</span>
          </h1>
          <p className="mx-auto mt-7 max-w-[570px] text-base leading-8 text-brand-muted sm:text-lg lg:mx-0">
            I build scalable SaaS products, intelligent automation, and polished digital experiences that help businesses
            move faster, work smarter, and create meaningful impact.
          </p>

          <div className="mt-[30px] flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="#projects"
              className="inline-flex h-[52px] items-center justify-center rounded-lg bg-brand-primary px-7 text-base font-bold text-white shadow-[0_18px_46px_rgba(37,99,235,0.28)] transition duration-200 hover:-translate-y-1 hover:bg-brand-primaryHover hover:shadow-[0_22px_54px_rgba(37,99,235,0.34)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="inline-flex h-[52px] items-center justify-center rounded-lg border border-[rgba(148,163,184,0.24)] bg-brand-surface/40 px-7 text-base font-bold text-brand-text transition duration-200 hover:-translate-y-1 hover:border-brand-primaryHover hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
            >
              Hire Me
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
