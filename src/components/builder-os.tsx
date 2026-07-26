"use client";

import { useState, type CSSProperties } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Code2,
  Cpu,
  Lightbulb,
  PenTool,
  Rocket,
  Search,
  type LucideIcon
} from "lucide-react";

type BuilderAccent = "blue" | "cyan" | "purple";

type BuilderStep = {
  id: string;
  number: string;
  title: string;
  short: string;
  description: string;
  icon: LucideIcon;
  accent: BuilderAccent;
};

type OrbitNode = BuilderStep & {
  angle: number;
};

const builderSteps: BuilderStep[] = [
  {
    id: "ideate",
    number: "01",
    title: "Ideate",
    short: "Find real problems",
    description:
      "Understand the problem, validate the idea, study alternatives, and define the MVP.",
    icon: Lightbulb,
    accent: "cyan"
  },
  {
    id: "research",
    number: "02",
    title: "Research",
    short: "Understand deeply",
    description:
      "Study users, competitors, workflows, technical risks, and product opportunities.",
    icon: Search,
    accent: "blue"
  },
  {
    id: "design",
    number: "03",
    title: "Design",
    short: "Wireframe and plan",
    description:
      "Create the information architecture, UX flow, interface system, and product structure.",
    icon: PenTool,
    accent: "cyan"
  },
  {
    id: "code",
    number: "04",
    title: "Code",
    short: "Build with focus",
    description:
      "Develop maintainable frontend and backend systems with clear product logic.",
    icon: Code2,
    accent: "purple"
  },
  {
    id: "deploy",
    number: "05",
    title: "Deploy",
    short: "Ship to the world",
    description:
      "Configure production, deployment pipelines, monitoring, authentication, and reliability.",
    icon: Rocket,
    accent: "purple"
  },
  {
    id: "iterate",
    number: "06",
    title: "Iterate",
    short: "Measure and improve",
    description:
      "Observe usage, fix friction, improve performance, and refine the product continuously.",
    icon: BarChart3,
    accent: "blue"
  }
];

const orbitAngles = [-60, 0, 60, 120, 180, 240];
const MOBILE_RADIUS = 120;
const TABLET_RADIUS = 170;
const DESKTOP_RADIUS = 220;

const orbitNodes: OrbitNode[] = builderSteps.map((step, index) => ({
  ...step,
  angle: orbitAngles[index]
}));

const builderStats = [
  { label: "Projects Built", value: "05" },
  { label: "Products Live", value: "03" },
  { label: "Deployments", value: "20+" },
  { label: "Lines of Code", value: "50K+" },
  { label: "Coffee", value: "\u221e" }
];

export function BuilderOS() {
  const [activeStep, setActiveStep] = useState(0);
  const active = builderSteps[activeStep];

  return (
    <section
      id="builder-os"
      aria-label="Builder OS"
      className="relative overflow-hidden bg-[#030712] py-24 md:py-28"
    >
      <BuilderBackground />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-6 lg:px-10">
        <div className="grid items-center gap-12 xl:grid-cols-[300px_1fr_260px]">
          <BuilderIntro />

          <div>
            <BuilderOrbit activeStep={activeStep} setActiveStep={setActiveStep} />
          </div>

          <BuilderStats />
        </div>

        <BuilderDetailPanel step={active} />
      </div>
    </section>
  );
}

function BuilderBackground() {
  return (
    <div className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_22%,rgba(37,99,235,0.18),transparent_26rem),radial-gradient(circle_at_74%_28%,rgba(34,211,238,0.10),transparent_24rem),radial-gradient(circle_at_52%_82%,rgba(139,92,246,0.10),transparent_28rem)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.035)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30" />
      <div className="absolute left-[18%] top-[18%] h-1 w-1 rounded-full bg-cyan-300/50 shadow-[0_0_18px_rgba(34,211,238,0.6)]" />
      <div className="absolute right-[18%] top-[30%] h-1.5 w-1.5 rounded-full bg-blue-300/35 shadow-[0_0_18px_rgba(59,130,246,0.5)]" />
      <div className="absolute bottom-[20%] left-[46%] h-1 w-1 rounded-full bg-violet-300/40 shadow-[0_0_18px_rgba(139,92,246,0.5)]" />
    </div>
  );
}

function BuilderIntro() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="relative z-10"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-400">
        Builder OS
      </p>

      <h2 className="mt-5 text-5xl font-bold tracking-tight text-white md:text-6xl">
        How I Think.
        <span className="block">
          How I{" "}
          <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
            Build.
          </span>
        </span>
      </h2>

      <p className="mt-6 max-w-[300px] text-base leading-7 text-slate-400">
        I turn ideas into products through a repeatable process focused on
        solving real-world problems.
      </p>

      <a
        href="#builder-process"
        className="mt-8 inline-flex items-center gap-2 rounded-xl border border-blue-400/30 bg-blue-500/10 px-5 py-3 text-sm font-semibold text-blue-300 transition hover:border-blue-400/60 hover:bg-blue-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
      >
        Explore Process
      </a>
    </motion.div>
  );
}

function BuilderOrbit({
  activeStep,
  setActiveStep
}: {
  activeStep: number;
  setActiveStep: (step: number) => void;
}) {
  return (
    <div className="-mx-5 overflow-visible sm:mx-0">
      <div
        id="builder-process"
        className="relative mx-auto aspect-square w-[320px] max-w-[100vw] [--node-size:80px] [--orbit-radius:120px] md:w-[436px] md:[--node-size:96px] md:[--orbit-radius:170px] xl:w-[552px] xl:[--node-size:112px] xl:[--orbit-radius:220px]"
      >
        <div className="absolute left-1/2 top-1/2 h-[calc(var(--orbit-radius)*2)] w-[calc(var(--orbit-radius)*2)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/20" />
        <div className="absolute left-1/2 top-1/2 h-[calc(var(--orbit-radius)*1.3)] w-[calc(var(--orbit-radius)*1.3)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-blue-400/15" />
        <div className="absolute left-1/2 top-1/2 h-[calc(var(--orbit-radius)*0.8)] w-[calc(var(--orbit-radius)*0.8)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/5 blur-2xl" />

        <svg
          className="pointer-events-none absolute left-1/2 top-1/2 h-[calc(var(--orbit-radius)*2)] w-[calc(var(--orbit-radius)*2)] -translate-x-1/2 -translate-y-1/2"
          viewBox="0 0 100 100"
          role="presentation"
        >
          {orbitNodes.map((node) => {
            const rad = (node.angle * Math.PI) / 180;
            const x = 50 + Math.cos(rad) * 50;
            const y = 50 + Math.sin(rad) * 50;

            return (
              <line
                key={node.id}
                x1="50"
                y1="50"
                x2={x}
                y2={y}
                stroke="rgba(34,211,238,.15)"
                strokeWidth="0.2"
              />
            );
          })}
        </svg>

        <motion.div
          className="absolute left-1/2 top-1/2 z-20 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-cyan-400/30 bg-slate-950/80 shadow-[0_0_80px_rgba(34,211,238,0.16)] backdrop-blur-xl md:h-36 md:w-36 xl:h-40 xl:w-40"
          animate={{ boxShadow: ["0 0 54px rgba(34,211,238,0.12)", "0 0 82px rgba(37,99,235,0.20)", "0 0 54px rgba(34,211,238,0.12)"] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <Cpu className="h-8 w-8 text-cyan-300 md:h-9 md:w-9 xl:h-10 xl:w-10" />
          <span className="mt-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-cyan-300 md:mt-4 md:text-xs md:tracking-[0.28em]">
            Builder OS
          </span>
        </motion.div>

        {orbitNodes.map((step, index) => {
          const Icon = step.icon;
          const isActive = activeStep === index;
          const rad = (step.angle * Math.PI) / 180;
          const x = Math.cos(rad);
          const y = Math.sin(rad);

          return (
            <div
              key={step.id}
              className="absolute left-1/2 top-1/2 z-30 [--node-x:var(--node-x-mobile)] [--node-y:var(--node-y-mobile)] md:[--node-x:var(--node-x-tablet)] md:[--node-y:var(--node-y-tablet)] xl:[--node-x:var(--node-x-desktop)] xl:[--node-y:var(--node-y-desktop)]"
              style={{
                "--node-x-mobile": `${x * MOBILE_RADIUS}px`,
                "--node-y-mobile": `${y * MOBILE_RADIUS}px`,
                "--node-x-tablet": `${x * TABLET_RADIUS}px`,
                "--node-y-tablet": `${y * TABLET_RADIUS}px`,
                "--node-x-desktop": `${x * DESKTOP_RADIUS}px`,
                "--node-y-desktop": `${y * DESKTOP_RADIUS}px`,
                transform: "translate(-50%, -50%) translate(var(--node-x), var(--node-y))"
              } as CSSProperties}
            >
              <motion.button
                type="button"
                onMouseEnter={() => setActiveStep(index)}
                onFocus={() => setActiveStep(index)}
                onClick={() => setActiveStep(index)}
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className={[
                  "relative flex h-[var(--node-size)] w-[var(--node-size)] flex-col items-center justify-center rounded-full border bg-slate-950/90 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-[350ms] hover:shadow-[0_0_35px_rgba(34,211,238,.25)]",
                  isActive
                    ? "border-cyan-400 bg-[rgba(8,47,73,.55)]"
                    : "border-white/10 hover:border-cyan-400/40"
                ].join(" ")}
                style={{
                  boxShadow: isActive ? "0 0 35px rgba(34,211,238,.25)" : "0 0 0 rgba(34,211,238,0)"
                }}
                aria-pressed={isActive}
              >
                {isActive ? (
                  <span className="absolute inset-[-12px] -z-10 rounded-full bg-cyan-400/15 blur-xl" />
                ) : null}
                <Icon
                  className={[
                    "h-5 w-5 md:h-6 md:w-6",
                    isActive ? "text-cyan-300" : "text-slate-400"
                  ].join(" ")}
                />

                <span className="mt-1.5 text-[8px] font-semibold uppercase tracking-[0.12em] text-white md:mt-2 md:text-[10px] md:tracking-[0.15em]">
                  {step.title}
                </span>
              </motion.button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function BuilderStats() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
      {builderStats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 shadow-[0_18px_60px_rgba(1,10,28,0.28)] backdrop-blur-xl"
        >
          <p className="text-xs text-slate-500">{stat.label}</p>
          <p className="mt-2 text-3xl font-bold text-white">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}

function BuilderDetailPanel({ step }: { step: BuilderStep }) {
  return (
    <motion.div
      key={step.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className="mx-auto mt-14 max-w-[900px] rounded-[24px] border border-cyan-400/20 bg-slate-950/60 p-8 text-center shadow-[0_24px_80px_rgba(1,10,28,0.36)] backdrop-blur-xl"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
        {step.number} - {step.title}
      </p>

      <p className="mx-auto mt-4 max-w-[680px] text-base leading-7 text-slate-300">
        {step.description}
      </p>
    </motion.div>
  );
}
