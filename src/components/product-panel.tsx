"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Product, ProductAccent } from "@/types/product";

const accentClasses: Record<
  ProductAccent,
  {
    text: string;
    activeBorder: string;
    activeGlow: string;
    badge: string;
  }
> = {
  blue: {
    text: "text-blue-400",
    activeBorder: "border-blue-400/70",
    activeGlow: "shadow-[0_0_100px_rgba(59,130,246,0.24)]",
    badge: "border-blue-400/30 bg-blue-500/10 text-blue-300"
  },
  cyan: {
    text: "text-cyan-400",
    activeBorder: "border-cyan-400/70",
    activeGlow: "shadow-[0_0_100px_rgba(34,211,238,0.20)]",
    badge: "border-cyan-400/30 bg-cyan-500/10 text-cyan-300"
  },
  purple: {
    text: "text-violet-400",
    activeBorder: "border-violet-400/70",
    activeGlow: "shadow-[0_0_100px_rgba(139,92,246,0.22)]",
    badge: "border-violet-400/30 bg-violet-500/10 text-violet-300"
  },
  green: {
    text: "text-emerald-400",
    activeBorder: "border-emerald-400/70",
    activeGlow: "shadow-[0_0_100px_rgba(52,211,153,0.18)]",
    badge: "border-emerald-400/30 bg-emerald-500/10 text-emerald-300"
  },
  amber: {
    text: "text-amber-400",
    activeBorder: "border-amber-400/70",
    activeGlow: "shadow-[0_0_100px_rgba(251,191,36,0.18)]",
    badge: "border-amber-400/30 bg-amber-500/10 text-amber-300"
  }
};

type ProductPanelProps = {
  product: Product;
  active?: boolean;
  decorative?: boolean;
};

export function ProductPanel({ product, active = false, decorative = false }: ProductPanelProps) {
  const accent = accentClasses[product.accent];

  return (
    <motion.article
      whileHover={{
        y: -8,
        scale: 1.01
      }}
      transition={{
        type: "spring",
        stiffness: 180,
        damping: 22
      }}
      className={[
        "group flex h-full w-full max-w-full select-none flex-col overflow-hidden",
        "rounded-[22px] border bg-slate-950/60",
        decorative
          ? "min-h-[500px] p-4 backdrop-blur-xl sm:p-5 xl:rounded-[26px] xl:p-5"
          : "p-6 backdrop-blur-xl sm:p-6 xl:rounded-[26px] xl:p-5",
        active ? accent.activeBorder : "border-white/10",
        active ? accent.activeGlow : "shadow-[0_15px_50px_rgba(0,0,0,0.35)]"
      ].join(" ")}
    >
      {decorative ? (
        <div className="pointer-events-none flex min-h-[468px] items-start justify-center pt-5">
          <div className="relative aspect-[16/10] w-28 overflow-hidden rounded-lg border border-white/10 bg-slate-950">
            <Image
              src={product.image}
              alt=""
              fill
              draggable={false}
              sizes="112px"
              className="pointer-events-none select-none object-cover object-top opacity-70"
            />
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-start justify-between gap-4">
            <span className={`text-lg font-semibold ${accent.text}`}>{product.number}</span>

            <span
              className={[
                "rounded-full border px-3 py-1",
                "text-[10px] font-semibold uppercase tracking-[0.16em]",
                accent.badge
              ].join(" ")}
            >
              {product.status}
            </span>
          </div>

          <div className="mt-5">
            <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">{product.title}</h3>

            <p className={`mt-2 text-[11px] font-semibold uppercase tracking-[0.16em] ${accent.text}`}>
              {product.category}
            </p>

            <p className="mt-4 text-sm leading-6 text-slate-300">{product.description}</p>
          </div>

          <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-slate-950 sm:rounded-2xl">
            <Image
              src={product.image}
              alt={`${product.title} screenshot`}
              fill
              draggable={false}
              sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1279px) 50vw, 340px"
              className="pointer-events-none select-none object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
            />
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {product.tech.map((item) => (
              <span
                key={item}
                className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 text-[10px] text-slate-300 sm:text-[11px]"
              >
                {item}
              </span>
            ))}
          </div>
        </>
      )}
    </motion.article>
  );
}
