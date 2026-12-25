"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLocale } from "@/context/LocaleContext";
import { ORGANIZATION_META } from "@/data/institutional-data";
import { t } from "@/lib/i18n";

const PRELOADER_SESSION_KEY = "wh_brand_preloader_seen";
const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function BrandPreloader() {
  const prefersReducedMotion = useReducedMotion();
  const { locale } = useLocale();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    try {
      const alreadySeen = window.sessionStorage.getItem(PRELOADER_SESSION_KEY);
      if (alreadySeen) return;
      window.sessionStorage.setItem(PRELOADER_SESSION_KEY, "1");
      setVisible(true);
      const timer = window.setTimeout(() => {
        setVisible(false);
      }, 560);
      return () => window.clearTimeout(timer);
    } catch {
      return;
    }
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="brand-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#052942] px-6 text-white"
          aria-hidden="true"
        >
          <div className="preloader-pulse flex h-24 w-24 items-center justify-center rounded-full bg-white p-1.5 shadow-2xl ring-4 ring-white/15">
            <Image
              src={ORGANIZATION_META.logoUrl}
              alt={t(ORGANIZATION_META.name, locale)}
              width={88}
              height={88}
              priority
              className="h-full w-full rounded-full object-contain"
            />
          </div>
          <p className="mt-5 font-[family-name:var(--font-readex)] text-base font-semibold text-white/95">
            {t(ORGANIZATION_META.name, locale)}
          </p>
          <div className="mt-3 h-0.5 w-16 overflow-hidden rounded-full bg-white/15">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ duration: 0.55, ease: "easeInOut" }}
              className="h-full w-full bg-[#de8a10]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.44, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * MaskedTextReveal:
 * Glides hero and page titles upward from an overflow-hidden baseline mask
 * with safe vertical padding so Arabic descenders & diacritics are never clipped.
 */
export function MaskedTextReveal({
  children,
  className = "",
  delay = 0.04,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden pb-1.5 -mb-1.5 ${className}`}>
      <motion.div
        initial={{ y: "100%", opacity: 0.001 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ duration: 0.68, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export interface SlidingTabOption<T extends string = string> {
  id: T;
  label: string;
  dotClassName?: string;
}

/**
 * SlidingFilterTabs:
 * Smooth Framer Motion `layoutId` sliding active pill for Sector & Status filter bars.
 */
export function SlidingFilterTabs<T extends string>({
  options,
  value,
  onChange,
  layoutId,
  tone = "navy",
  className = "",
  fullWidth = false,
}: {
  options: Array<SlidingTabOption<T>>;
  value: T;
  onChange: (value: T) => void;
  layoutId: string;
  tone?: "navy" | "orange";
  className?: string;
  fullWidth?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const activeBg = tone === "orange" ? "bg-[#de8a10]" : "bg-[#094267]";
  const hoverBorder =
    tone === "orange"
      ? "hover:border-[#de8a10]/40 hover:text-[#c47608]"
      : "hover:border-[#094267]/35 hover:text-[#094267]";

  return (
    <div
      className={`flex flex-wrap items-center gap-1.5 ${
        fullWidth ? "grid" : ""
      } ${className}`}
      role="tablist"
    >
      {options.map((option) => {
        const active = value === option.id;
        return (
          <button
            key={option.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option.id)}
            className={`relative inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-1.5 font-[family-name:var(--font-readex)] text-xs font-semibold transition-colors ${
              active
                ? "text-white"
                : `border border-[#e2e8f0] bg-white text-[#334155] ${hoverBorder}`
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 420, damping: 34, mass: 0.8 }
                }
                className={`absolute inset-0 rounded-lg ${activeBg} shadow-xs`}
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              {option.dotClassName && (
                <span
                  className={`h-2 w-2 rounded-full ${
                    active ? "bg-white" : option.dotClassName
                  }`}
                />
              )}
              <span>{option.label}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * EditorialImageReveal:
 * Field images smoothly settle from scale 1.05 with subtle opacity reveal on viewport entry.
 */
export function EditorialImageReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={`overflow-hidden ${className}`}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ scale: 1.05, opacity: 0.72 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * ReadingProgressBar:
 * Ultra-thin 2px Brand Orange (#de8a10) top reading progress hairline for detail pages.
 */
export function ReadingProgressBar() {
  const { isRtl } = useLocale();
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
    >
      <motion.div
        style={{ scaleX: prefersReducedMotion ? scrollYProgress : scaleX }}
        className={`h-full w-full bg-[#de8a10] ${
          isRtl ? "origin-right" : "origin-left"
        }`}
      />
    </div>
  );
}

export function AnimatedCounter({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState<number>(value);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!inView || prefersReducedMotion || hasAnimatedRef.current) {
      return;
    }
    hasAnimatedRef.current = true;
    const duration = value >= 1000 ? 1100 : 750;
    const startTime = performance.now();

    let rafId = 0;
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * value);
      setDisplay(current);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    setDisplay(0);
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, prefersReducedMotion, value]);

  const formatted = new Intl.NumberFormat("en-US").format(display);

  return (
    <span ref={ref} dir="ltr" className="tabular-nums inline-block">
      {formatted}
      {suffix}
    </span>
  );
}
