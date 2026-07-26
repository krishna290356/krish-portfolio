"use client";

import { motion } from "framer-motion";

type ManifestoPrinciple = {
  number: string;
  text: string;
};

type ManifestoPrincipleRowProps = {
  principle: ManifestoPrinciple;
  index: number;
};

const principles: ManifestoPrinciple[] = [
  {
    number: "01",
    text: "Every line of code should reduce effort."
  },
  {
    number: "02",
    text: "Every interaction should feel obvious."
  },
  {
    number: "03",
    text: "Every product should solve a real business problem."
  }
];

export default function DeveloperManifesto() {
  return (
    <section
      id="about"
      aria-label="Developer Manifesto"
      className="relative overflow-x-clip bg-[#030712] py-24 md:py-28 xl:py-36"
    >
      <ManifestoBackground />

      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-6 lg:px-10">
        <div className="grid items-start gap-14 xl:grid-cols-[1.15fr_0.85fr] xl:gap-24">
          <ManifestoStatement />
          <ManifestoPrinciples />
        </div>
      </div>
    </section>
  );
}

function ManifestoBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-[5%] top-[18%] h-[440px] w-[440px] rounded-full bg-blue-500/[0.06] blur-[150px]" />
      <div className="absolute right-[8%] bottom-[12%] h-[380px] w-[380px] rounded-full bg-violet-500/[0.045] blur-[140px]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:72px_72px]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent" />
    </div>
  );
}

function ManifestoStatement() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 50
      }}
      whileInView={{
        opacity: 1,
        y: 0
      }}
      viewport={{
        once: true,
        amount: 0.35
      }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1]
      }}
      className="motion-reduce:opacity-100 motion-reduce:transform-none motion-reduce:transition-none"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
        DEVELOPER MANIFESTO
      </p>

      <h2 className="mt-6 max-w-[860px] text-[clamp(3.2rem,15vw,6rem)] font-black uppercase leading-[0.84] tracking-[-0.065em] text-white xl:text-[clamp(4rem,7vw,8rem)]">
        <span className="block">I BUILD SOFTWARE</span>
        <span className="block">THAT PEOPLE</span>
        <span className="block bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400 bg-clip-text text-transparent">
          ACTUALLY ENJOY USING.
        </span>
      </h2>

      <div className="mt-10 h-px w-20 bg-gradient-to-r from-blue-500 to-cyan-400" />
    </motion.div>
  );
}

function ManifestoPrinciples() {
  return (
    <div className="xl:pt-20">
      {principles.map((principle, index) => (
        <ManifestoPrincipleRow
          key={principle.number}
          principle={principle}
          index={index}
        />
      ))}

      <motion.p
        initial={{
          opacity: 0,
          y: 24
        }}
        whileInView={{
          opacity: 1,
          y: 0
        }}
        viewport={{
          once: true,
          amount: 0.6
        }}
        transition={{
          duration: 0.65,
          delay: 0.35,
          ease: [0.22, 1, 0.36, 1]
        }}
        className="mt-10 max-w-[620px] text-lg leading-8 text-slate-400 motion-reduce:opacity-100 motion-reduce:transform-none motion-reduce:transition-none"
      >
        I do not build for complexity. I build for clarity, usefulness, and impact.
      </motion.p>
    </div>
  );
}

function ManifestoPrincipleRow({ principle, index }: ManifestoPrincipleRowProps) {
  return (
    <motion.article
      initial={{
        opacity: 0,
        x: 40
      }}
      whileInView={{
        opacity: 1,
        x: 0
      }}
      viewport={{
        once: true,
        amount: 0.5
      }}
      transition={{
        duration: 0.65,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1]
      }}
      className="group border-t border-white/[0.08] py-9 last:border-b motion-reduce:opacity-100 motion-reduce:transform-none motion-reduce:transition-none"
    >
      <div className="grid gap-5 sm:grid-cols-[72px_1fr] sm:items-start">
        <span className="text-xs font-semibold tracking-[0.24em] text-cyan-400">
          {principle.number}
        </span>

        <p className="max-w-[620px] text-[clamp(1.5rem,7vw,2.2rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-slate-300 transition-colors duration-300 group-hover:text-white xl:text-[clamp(1.7rem,3vw,3rem)]">
          {principle.text}
        </p>
      </div>

      <div className="mt-7 h-px w-10 bg-white/10 transition-all duration-300 group-hover:w-20 group-hover:bg-cyan-400/60 sm:ml-[72px]" />
    </motion.article>
  );
}
