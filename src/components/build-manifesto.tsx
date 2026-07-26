"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

type ManifestoItem = {
  number: string;
  lineOne: string;
  lineTwo: string;
  description: string;
};

type ManifestoSidebarProps = {
  activeIndex: number;
  total: number;
};

type ManifestoStatementProps = {
  item: ManifestoItem;
  index: number;
  activeIndex: number;
  onActivate: (index: number) => void;
};

const manifestoItems: ManifestoItem[] = [
  {
    number: "01",
    lineOne: "I BUILD FOR",
    lineTwo: "CLARITY.",
    description:
      "Complex systems should feel simple to the people using them."
  },
  {
    number: "02",
    lineOne: "I BUILD FOR",
    lineTwo: "SPEED.",
    description:
      "Performance is part of the product experience, not an afterthought."
  },
  {
    number: "03",
    lineOne: "I BUILD FOR",
    lineTwo: "SCALE.",
    description:
      "Good architecture should support growth without slowing the product down."
  },
  {
    number: "04",
    lineOne: "I BUILD FOR",
    lineTwo: "PEOPLE.",
    description:
      "Technology matters only when it makes someone's work easier."
  },
  {
    number: "05",
    lineOne: "I BUILD TO",
    lineTwo: "SHIP.",
    description:
      "Ideas become valuable only when they reach real users."
  }
];

export default function BuildManifesto() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="experience"
      aria-label="Build Manifesto"
      className="relative overflow-x-clip bg-[#030712] py-24 md:py-28 xl:py-36"
    >
      <ManifestoBackground />

      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-6 lg:px-10">
        <div className="grid gap-14 xl:grid-cols-[250px_1fr] xl:gap-24">
          <ManifestoSidebar
            activeIndex={activeIndex}
            total={manifestoItems.length}
          />

          <div className="space-y-14 md:space-y-20 xl:space-y-28">
            {manifestoItems.map((item, index) => (
              <ManifestoStatement
                key={item.number}
                item={item}
                index={index}
                activeIndex={activeIndex}
                onActivate={setActiveIndex}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ManifestoBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-[12%] top-[12%] h-[460px] w-[460px] rounded-full bg-blue-500/[0.06] blur-[150px]" />
      <div className="absolute right-[8%] top-[48%] h-[420px] w-[420px] rounded-full bg-cyan-500/[0.045] blur-[145px]" />
      <div className="absolute bottom-[6%] left-[40%] h-[360px] w-[360px] rounded-full bg-violet-500/[0.035] blur-[135px]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:72px_72px]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent" />
    </div>
  );
}

function ManifestoSidebar({ activeIndex, total }: ManifestoSidebarProps) {
  const progress = ((activeIndex + 1) / total) * 100;

  return (
    <aside className="self-start xl:sticky xl:top-28">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
        Build Manifesto
      </p>

      <p className="mt-5 max-w-[220px] text-sm leading-6 text-slate-500">
        The principles behind how I design, engineer, and ship digital products.
      </p>

      <div className="mt-10">
        <div className="flex items-end gap-3">
          <span className="text-5xl font-semibold tracking-tight text-white">
            {String(activeIndex + 1).padStart(2, "0")}
          </span>

          <span className="pb-1 text-sm text-slate-600">
            / {String(total).padStart(2, "0")}
          </span>
        </div>

        <div className="mt-5 h-px w-full max-w-[200px] overflow-hidden bg-white/10">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          />
        </div>

        <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-700">
          Scroll to continue
        </p>
      </div>
    </aside>
  );
}

function ManifestoStatement({
  item,
  index,
  activeIndex,
  onActivate
}: ManifestoStatementProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, {
    amount: 0.6,
    margin: "-18% 0px -18% 0px"
  });

  useEffect(() => {
    if (isInView) {
      onActivate(index);
    }
  }, [index, isInView, onActivate]);

  const isActive = activeIndex === index;
  const inactiveClass =
    "opacity-50 translate-y-2 scale-[0.985] xl:opacity-[0.24] xl:translate-y-[18px] xl:scale-[0.97]";
  const activeClass = "opacity-100 translate-y-0 scale-100";

  return (
    <motion.article
      ref={ref}
      aria-current={isActive ? "step" : undefined}
      whileHover={{ x: 6 }}
      transition={{
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1]
      }}
      className={[
        "relative min-h-[420px] border-b border-white/[0.07] py-14 transition-[opacity,transform] duration-500 last:border-b-0 motion-reduce:translate-y-0 motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none sm:min-h-[500px] md:min-h-[62vh] md:py-16 xl:min-h-[68vh] xl:py-20",
        isActive ? activeClass : inactiveClass
      ].join(" ")}
    >
      <div className="absolute left-0 top-14 h-px w-10 bg-cyan-400/70 md:top-16 xl:top-20" />

      <div className="pl-0 md:pl-16">
        <div className="flex items-center gap-4">
          <span
            className={[
              "text-xs font-semibold tracking-[0.24em] transition-colors",
              isActive ? "text-cyan-400" : "text-slate-700"
            ].join(" ")}
          >
            {item.number}
          </span>

          <div
            className={[
              "h-px transition-all duration-500",
              isActive
                ? "w-20 bg-gradient-to-r from-blue-500 to-cyan-400"
                : "w-8 bg-white/10"
            ].join(" ")}
          />
        </div>

        <h3 className="mt-10 max-w-[1050px] break-words text-[clamp(3.2rem,17vw,6.2rem)] font-black uppercase leading-[0.82] tracking-[-0.065em] text-white md:text-[clamp(4.8rem,9vw,9.5rem)]">
          <span className="block">{item.lineOne}</span>

          <span
            className={[
              "mt-2 block transition-all duration-500",
              isActive
                ? "bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400 bg-clip-text text-transparent"
                : "text-slate-700"
            ].join(" ")}
          >
            {item.lineTwo}
          </span>
        </h3>

        <p
          className={[
            "mt-10 max-w-[720px] text-lg leading-8 transition-colors duration-500 md:text-xl md:leading-9",
            isActive ? "text-slate-300" : "text-slate-700"
          ].join(" ")}
        >
          {item.description}
        </p>
      </div>
    </motion.article>
  );
}
