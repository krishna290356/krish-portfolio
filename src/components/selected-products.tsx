"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ProductPanel } from "@/components/product-panel";
import { products } from "@/data/products";
import { motion, useReducedMotion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/types/product";

type CardState = {
  x: number;
  y: number;
  scale: number;
  rotate: number;
  opacity: number;
  zIndex: number;
  filter: string;
};

type DeckStageProps = {
  activeIndex: number;
  goNext: () => void;
  goPrevious: () => void;
  variant: "desktop" | "tablet" | "mobile";
};

function getRelativeIndex(index: number, activeIndex: number, total: number) {
  let distance = index - activeIndex;

  if (distance > total / 2) {
    distance -= total;
  }

  if (distance < -total / 2) {
    distance += total;
  }

  return distance;
}

function getDesktopCardState(relativeIndex: number): CardState {
  if (relativeIndex === 0) {
    return {
      x: 0,
      y: 0,
      scale: 1,
      rotate: 0,
      opacity: 1,
      zIndex: 50,
      filter: "brightness(1)"
    };
  }

  if (relativeIndex === 1) {
    return {
      x: 220,
      y: 56,
      scale: 0.92,
      rotate: 2,
      opacity: 0.78,
      zIndex: 40,
      filter: "brightness(0.82)"
    };
  }

  if (relativeIndex === 2) {
    return {
      x: 360,
      y: 116,
      scale: 0.84,
      rotate: 4,
      opacity: 0.5,
      zIndex: 30,
      filter: "brightness(0.68)"
    };
  }

  if (relativeIndex === -1) {
    return {
      x: -220,
      y: 56,
      scale: 0.92,
      rotate: -2,
      opacity: 0.78,
      zIndex: 40,
      filter: "brightness(0.82)"
    };
  }

  if (relativeIndex === -2) {
    return {
      x: -360,
      y: 116,
      scale: 0.84,
      rotate: -4,
      opacity: 0.5,
      zIndex: 30,
      filter: "brightness(0.68)"
    };
  }

  return {
    x: relativeIndex > 0 ? 430 : -430,
    y: 150,
    scale: 0.78,
    rotate: relativeIndex > 0 ? 5 : -5,
    opacity: 0,
    zIndex: 10,
    filter: "brightness(0.55)"
  };
}

function getMobileCardState(relativeIndex: number): CardState {
  if (relativeIndex === 0) {
    return {
      x: 0,
      y: 0,
      scale: 1,
      rotate: 0,
      opacity: 1,
      zIndex: 50,
      filter: "brightness(1)"
    };
  }

  if (relativeIndex === 1) {
    return {
      x: 170,
      y: 24,
      scale: 0.88,
      rotate: 1.5,
      opacity: 0.1,
      zIndex: 40,
      filter: "blur(4px) brightness(0.72)"
    };
  }

  if (relativeIndex === -1) {
    return {
      x: -170,
      y: 24,
      scale: 0.88,
      rotate: -1.5,
      opacity: 0.1,
      zIndex: 40,
      filter: "blur(4px) brightness(0.72)"
    };
  }

  return {
    x: relativeIndex > 0 ? 220 : -220,
    y: 44,
    scale: 0.84,
    rotate: relativeIndex > 0 ? 2 : -2,
    opacity: 0,
    zIndex: 10,
    filter: "brightness(0.65)"
  };
}

function getTabletCardState(relativeIndex: number): CardState {
  if (relativeIndex === 0) {
    return {
      x: 0,
      y: 0,
      scale: 1,
      rotate: 0,
      opacity: 1,
      zIndex: 50,
      filter: "brightness(1)"
    };
  }

  if (relativeIndex === 1) {
    return {
      x: 28,
      y: 18,
      scale: 0.96,
      rotate: 1,
      opacity: 0.5,
      zIndex: 40,
      filter: "brightness(0.8)"
    };
  }

  if (relativeIndex === -1) {
    return {
      x: -28,
      y: 18,
      scale: 0.96,
      rotate: -1,
      opacity: 0.5,
      zIndex: 40,
      filter: "brightness(0.8)"
    };
  }

  return {
    x: relativeIndex > 0 ? 55 : -55,
    y: 32,
    scale: 0.92,
    rotate: relativeIndex > 0 ? 2 : -2,
    opacity: 0,
    zIndex: 10,
    filter: "brightness(0.65)"
  };
}

const swipeThreshold = 65;
const velocityThreshold = 450;

function handleSwipe(
  info: PanInfo,
  isActive: boolean,
  goNext: () => void,
  goPrevious: () => void
) {
  if (!isActive) {
    return;
  }

  const offset = info.offset.x;
  const velocity = info.velocity.x;
  const passedDistanceThreshold = Math.abs(offset) > swipeThreshold;
  const passedVelocityThreshold = Math.abs(velocity) > velocityThreshold;

  if (!passedDistanceThreshold && !passedVelocityThreshold) {
    return;
  }

  if (offset < 0 || velocity < -velocityThreshold) {
    goNext();
    return;
  }

  if (offset > 0 || velocity > velocityThreshold) {
    goPrevious();
  }
}

const deckTransition = {
  type: "spring",
  stiffness: 170,
  damping: 24,
  mass: 0.8
} as const;

const reducedDeckTransition = {
  duration: 0.18,
  ease: "easeOut"
} as const;

const stageClassName = {
  desktop:
    "relative mx-auto hidden h-[650px] w-full max-w-[1180px] overflow-visible overscroll-x-contain xl:block",
  tablet:
    "relative mx-auto hidden h-[720px] w-full max-w-[430px] overflow-visible overscroll-x-contain lg:block xl:hidden",
  mobile:
    "relative mx-auto h-[660px] w-full max-w-[430px] overflow-visible overscroll-x-contain sm:h-[700px] md:h-[720px] lg:hidden"
};

const cardWidthClassName = {
  desktop: "w-[300px] 2xl:w-[340px]",
  tablet: "w-full max-w-[360px] sm:max-w-[390px] md:max-w-[420px]",
  mobile: "w-[min(90vw,360px)]"
};

export function SelectedProducts() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = products.length;

  const goNext = useCallback(() => {
    setActiveIndex((current) => (current + 1) % total);
  }, [total]);

  const goPrevious = useCallback(() => {
    setActiveIndex((current) => (current - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        goNext();
      }

      if (event.key === "ArrowLeft") {
        goPrevious();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [goNext, goPrevious]);

  return (
    <section
      id="projects"
      aria-label="Selected Products"
      className="relative scroll-mt-20 overflow-x-clip bg-[#030712] py-24 md:py-28"
    >
      <BackgroundGlows />

      <div className="relative mx-auto w-full max-w-[1780px] px-5 sm:px-6 lg:px-10">
        <div className="grid gap-10 xl:grid-cols-[260px_1fr]">
          <SelectedProductsIntro activeIndex={activeIndex} total={total} />

          <div className="relative min-w-0">
            <DeckStage
              activeIndex={activeIndex}
              goNext={goNext}
              goPrevious={goPrevious}
              variant="mobile"
            />
            <DeckStage
              activeIndex={activeIndex}
              goNext={goNext}
              goPrevious={goPrevious}
              variant="tablet"
            />
            <DeckStage
              activeIndex={activeIndex}
              goNext={goNext}
              goPrevious={goPrevious}
              variant="desktop"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function DeckStage({ activeIndex, goNext, goPrevious, variant }: DeckStageProps) {
  const deckRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const getCardState =
    variant === "desktop"
      ? getDesktopCardState
      : variant === "tablet"
        ? getTabletCardState
        : getMobileCardState;

  useEffect(() => {
    const element = deckRef.current;

    if (!element) {
      return;
    }

    let accumulatedX = 0;
    let lock = false;
    let resetTimer: ReturnType<typeof setTimeout> | null = null;

    const resetGesture = () => {
      accumulatedX = 0;

      if (resetTimer) {
        clearTimeout(resetTimer);
        resetTimer = null;
      }
    };

    const handleWheel = (event: WheelEvent) => {
      const horizontalIntent = Math.abs(event.deltaX) > Math.abs(event.deltaY) * 1.15;

      if (!horizontalIntent) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      if (lock) {
        return;
      }

      accumulatedX += event.deltaX;

      if (resetTimer) {
        clearTimeout(resetTimer);
      }

      resetTimer = setTimeout(resetGesture, 140);

      const threshold = 55;

      if (accumulatedX >= threshold) {
        lock = true;
        goNext();
        resetGesture();

        window.setTimeout(() => {
          lock = false;
        }, 450);
      } else if (accumulatedX <= -threshold) {
        lock = true;
        goPrevious();
        resetGesture();

        window.setTimeout(() => {
          lock = false;
        }, 450);
      }
    };

    element.addEventListener("wheel", handleWheel, {
      passive: false
    });

    return () => {
      element.removeEventListener("wheel", handleWheel);

      if (resetTimer) {
        clearTimeout(resetTimer);
      }
    };
  }, [goNext, goPrevious]);

  return (
    <div
      ref={deckRef}
      className={stageClassName[variant]}
      aria-label="Swipeable selected products"
      style={{
        touchAction: "pan-y",
        overscrollBehaviorX: "contain"
      }}
    >
      {products.map((product, index) => {
        const relativeIndex = getRelativeIndex(index, activeIndex, products.length);
        const state = getCardState(relativeIndex);
        const isActive = relativeIndex === 0;

        return (
          <DeckCard
            key={product.id}
            product={product}
            state={state}
            isActive={isActive}
            goNext={goNext}
            goPrevious={goPrevious}
            shouldReduceMotion={Boolean(shouldReduceMotion)}
            widthClassName={cardWidthClassName[variant]}
            decorativeInactive={variant === "mobile" && !isActive}
          />
        );
      })}

      <DeckControls goNext={goNext} goPrevious={goPrevious} />
    </div>
  );
}

type DeckCardProps = {
  product: Product;
  state: CardState;
  isActive: boolean;
  goNext: () => void;
  goPrevious: () => void;
  shouldReduceMotion: boolean;
  widthClassName: string;
  decorativeInactive: boolean;
};

function DeckCard({
  product,
  state,
  isActive,
  goNext,
  goPrevious,
  shouldReduceMotion,
  widthClassName,
  decorativeInactive
}: DeckCardProps) {
  return (
    <motion.div
      aria-current={isActive ? "true" : undefined}
      aria-hidden={!isActive}
      drag={isActive ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.22}
      dragMomentum={false}
      onDragEnd={(_, info) => handleSwipe(info, isActive, goNext, goPrevious)}
      whileDrag={{
        scale: shouldReduceMotion ? 1 : 1.02,
        rotate: 0,
        cursor: "grabbing"
      }}
      dragTransition={{
        bounceStiffness: 320,
        bounceDamping: 24
      }}
      animate={{
        x: state.x,
        y: shouldReduceMotion ? 0 : state.y,
        scale: shouldReduceMotion ? 1 : state.scale,
        rotate: shouldReduceMotion ? 0 : state.rotate,
        opacity: state.opacity,
        filter: shouldReduceMotion ? "brightness(1)" : state.filter
      }}
      transition={shouldReduceMotion ? reducedDeckTransition : deckTransition}
      style={{
        zIndex: state.zIndex,
        touchAction: "pan-y"
      }}
      className={[
        "absolute left-1/2 top-0",
        isActive
          ? "pointer-events-auto cursor-grab select-none active:cursor-grabbing"
          : "pointer-events-none",
        "motion-reduce:transform-none"
      ].join(" ")}
    >
      <div className={["-translate-x-1/2", widthClassName].join(" ")}>
        <ProductPanel product={product} active={isActive} decorative={decorativeInactive} />
      </div>
    </motion.div>
  );
}

type DeckControlsProps = {
  goNext: () => void;
  goPrevious: () => void;
};

function DeckControls({ goNext, goPrevious }: DeckControlsProps) {
  return (
    <div className="absolute bottom-4 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-3">
      <button
        type="button"
        onClick={goPrevious}
        aria-label="Previous project"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-slate-950/70 text-slate-300 backdrop-blur-xl transition hover:border-cyan-400/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="Next project"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-slate-950/70 text-slate-300 backdrop-blur-xl transition hover:border-cyan-400/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );
}

function BackgroundGlows() {
  return (
    <div className="pointer-events-none absolute inset-0">
      <div className="absolute left-[22%] top-[20%] h-[420px] w-[420px] rounded-full bg-blue-500/10 blur-[140px]" />
      <div className="absolute right-[20%] top-[36%] h-[360px] w-[360px] rounded-full bg-violet-500/10 blur-[130px]" />
      <div className="absolute bottom-[8%] left-[48%] h-[320px] w-[320px] rounded-full bg-cyan-500/[0.07] blur-[120px]" />
    </div>
  );
}

type SelectedProductsIntroProps = {
  activeIndex: number;
  total: number;
};

function SelectedProductsIntro({ activeIndex, total }: SelectedProductsIntroProps) {
  const progress = ((activeIndex + 1) / total) * 100;

  return (
    <div className="relative z-10 self-start pt-2 xl:sticky xl:top-28 xl:pt-6">
      <p className="text-xs font-semibold uppercase tracking-[0.26em] text-cyan-400">
        My Work
      </p>

      <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl xl:text-6xl">
        Selected
        <span className="block bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
          Products
        </span>
      </h2>

      <div className="mt-5 h-px w-14 bg-blue-500" />

      <p className="mt-6 max-w-md text-sm leading-6 text-slate-400 sm:text-base sm:leading-7 xl:max-w-[270px]">
        A collection of products I have designed and engineered to solve
        real-world problems and create meaningful impact.
      </p>

      <div className="mt-8">
        <div className="flex items-end gap-3">
          <span className="text-4xl font-semibold text-white">
            {String(activeIndex + 1).padStart(2, "0")}
          </span>

          <span className="pb-1 text-sm text-slate-500">
            / {String(total).padStart(2, "0")}
          </span>
        </div>

        <div className="mt-4 h-px w-full max-w-[180px] bg-white/10">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-500 to-cyan-400"
            animate={{
              width: `${progress}%`
            }}
            transition={{
              duration: 0.3,
              ease: "easeOut"
            }}
          />
        </div>

        <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-slate-600">
          Drag or swipe to explore
        </p>
      </div>
    </div>
  );
}
