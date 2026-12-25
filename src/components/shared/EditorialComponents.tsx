"use client";

import React from "react";
import Image from "next/image";
import {
  BriefcaseBusiness,
  Check,
  Clock,
  GraduationCap,
  HeartHandshake,
  Link2,
  MapPin,
  MessageCircle,
  Printer,
  Stethoscope,
} from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { useToast } from "@/context/ToastContext";
import { SECTOR_LABELS, STATUS_LABELS, t, UI_COPY } from "@/lib/i18n";
import type { Locale, ProjectRecord, ProjectStatus, SectorId } from "@/types/institutional";
import {
  EditorialImageReveal,
  MaskedTextReveal,
} from "@/components/motion/MotionPrimitives";

export function SectorIcon({
  sector,
  className = "h-5 w-5",
}: {
  sector: SectorId;
  className?: string;
}) {
  switch (sector) {
    case "relief":
      return <HeartHandshake className={className} strokeWidth={1.75} />;
    case "healthcare":
      return <Stethoscope className={className} strokeWidth={1.75} />;
    case "education":
      return <GraduationCap className={className} strokeWidth={1.75} />;
    case "empowerment":
      return <BriefcaseBusiness className={className} strokeWidth={1.75} />;
  }
}

export function SectionMarker({
  number,
  label,
  tone = "light",
}: {
  number: string;
  label: string;
  tone?: "light" | "dark";
}) {
  const isDark = tone === "dark";
  return (
    <div className="flex items-center gap-3">
      <span
        dir="ltr"
        className={`tabular-nums font-[family-name:var(--font-readex)] text-xs font-bold ${
          isDark ? "text-[#de8a10]" : "text-[#de8a10]"
        }`}
      >
        {number}
      </span>
      <span
        className={`h-px w-7 ${isDark ? "bg-white/25" : "bg-[#094267]/25"}`}
        aria-hidden="true"
      />
      <span
        className={`font-[family-name:var(--font-readex)] text-xs font-semibold ${
          isDark ? "text-slate-200" : "text-[#094267]"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const { locale } = useLocale();
  const isOngoing = status === "ongoing";

  if (isOngoing) {
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-50 px-3 py-1 font-[family-name:var(--font-readex)] text-xs font-semibold text-emerald-800">
        <span className="relative flex h-2 w-2">
          <span className="live-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-500" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
        </span>
        <span>{t(STATUS_LABELS.ongoing, locale)}</span>
      </span>
    );
  }

  if (status === "periodic") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#de8a10]/30 bg-[#fef5e7] px-3 py-1 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#c47608]">
        <span className="h-2 w-2 rounded-full bg-[#de8a10]" />
        <span>{t(STATUS_LABELS.periodic, locale)}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e2e8f0] bg-[#faf9f6] px-3 py-1 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#334155]">
      <Check className="h-3.5 w-3.5 text-[#094267]" strokeWidth={2} />
      <span>{t(STATUS_LABELS.completed, locale)}</span>
    </span>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  tone = "navy",
  aside,
  sectionNumber,
}: {
  eyebrow: string;
  title: string;
  description: string;
  tone?: "navy" | "paper";
  aside?: React.ReactNode;
  sectionNumber?: string;
}) {
  const isNavy = tone === "navy";

  return (
    <section
      className={`border-b ${
        isNavy
          ? "editorial-grain border-[#094267] bg-[#052942] text-white"
          : "border-[#094267]/12 bg-[#faf9f6] text-[#0f172a]"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className={aside ? "lg:col-span-8" : "max-w-3xl lg:col-span-9"}>
            <div className="flex items-center gap-2.5">
              {sectionNumber && (
                <span
                  dir="ltr"
                  className="tabular-nums font-[family-name:var(--font-readex)] text-xs font-bold text-[#de8a10]"
                >
                  {sectionNumber}
                </span>
              )}
              <span className="h-0.5 w-8 bg-[#de8a10]" />
              <span
                className={`font-[family-name:var(--font-readex)] text-xs font-semibold ${
                  isNavy ? "text-[#de8a10]" : "text-[#094267]"
                }`}
              >
                {eyebrow}
              </span>
            </div>
            <MaskedTextReveal className="mt-4">
              <h1
                className={`font-[family-name:var(--font-readex)] text-3xl font-bold sm:text-4xl lg:text-[42px] ${
                  isNavy ? "text-white" : "text-[#052942]"
                }`}
              >
                {title}
              </h1>
            </MaskedTextReveal>
            <p
              className={`font-editorial mt-4 max-w-2xl text-lg leading-relaxed sm:text-[19px] ${
                isNavy ? "text-slate-200" : "text-[#334155]"
              }`}
            >
              {description}
            </p>
          </div>
          {aside && <div className="lg:col-span-4 lg:flex lg:justify-end">{aside}</div>}
        </div>
      </div>
    </section>
  );
}

const SECTOR_PANEL_STYLE: Record<
  SectorId,
  { bg: string; border: string; accent: string; code: string }
> = {
  relief: {
    bg: "bg-[#052942]",
    border: "border-[#094267]",
    accent: "text-[#de8a10]",
    code: "SEC-01",
  },
  healthcare: {
    bg: "bg-[#094267]",
    border: "border-[#094267]",
    accent: "text-[#fef5e7]",
    code: "SEC-02",
  },
  education: {
    bg: "bg-[#0c3554]",
    border: "border-[#094267]",
    accent: "text-[#de8a10]",
    code: "SEC-03",
  },
  empowerment: {
    bg: "bg-[#07314f]",
    border: "border-[#094267]",
    accent: "text-[#fef5e7]",
    code: "SEC-04",
  },
};

export function ProjectCoverPanel({
  project,
  compact = false,
}: {
  project: ProjectRecord;
  compact?: boolean;
}) {
  const { locale } = useLocale();
  const palette = SECTOR_PANEL_STYLE[project.sector];

  if (project.image) {
    return (
      <EditorialImageReveal
        className={`relative ${compact ? "h-48" : "h-64 sm:h-72"} w-full bg-[#052942]`}
      >
        <div className="relative h-full w-full">
          <Image
            src={project.image}
            alt={t(project.title, locale)}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#052942]/85 via-[#052942]/25 to-transparent" />
          <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 text-white">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-[#052942]/80 px-2.5 py-1 font-[family-name:var(--font-readex)] text-xs font-semibold backdrop-blur-sm">
              <SectorIcon sector={project.sector} className="h-3.5 w-3.5 text-[#de8a10]" />
              <span>{t(SECTOR_LABELS[project.sector], locale)}</span>
            </span>
            <span
              dir="ltr"
              className="tabular-nums rounded-md bg-white/15 px-2.5 py-1 font-[family-name:var(--font-readex)] text-xs font-semibold backdrop-blur-sm"
            >
              {t(project.timeline, locale)}
            </span>
          </div>
        </div>
      </EditorialImageReveal>
    );
  }

  return (
    <div
      className={`editorial-grain relative flex flex-col justify-between overflow-hidden ${
        compact ? "h-48 p-5" : "h-60 p-6 sm:h-64"
      } w-full ${palette.bg} text-white`}
    >
      {/* Subtle architectural hairline framing */}
      <div className="pointer-events-none absolute inset-3 rounded-lg border border-white/10" />
      <div className="pointer-events-none absolute end-6 top-6 h-16 w-px bg-white/10" />

      <div className="relative flex items-center justify-between gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5">
          <SectorIcon sector={project.sector} className={`h-5 w-5 ${palette.accent}`} />
        </div>
        <span
          dir="ltr"
          className="tabular-nums rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-[family-name:var(--font-readex)] text-xs font-semibold text-white/95"
        >
          {t(project.timeline, locale)}
        </span>
      </div>

      <div className="relative space-y-2">
        <p className="font-[family-name:var(--font-readex)] text-xs font-semibold text-[#de8a10]">
          {t(SECTOR_LABELS[project.sector], locale)}
        </p>
        <div className="flex items-center gap-1.5 text-xs text-slate-300">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" strokeWidth={1.75} />
          <span className="line-clamp-1">{t(project.location, locale)}</span>
        </div>
      </div>
    </div>
  );
}

export function estimateReadingMinutes(texts: string[]): number {
  const words = texts
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 180));
}

export function ReadingTimeBadge({
  texts,
  locale,
}: {
  texts: string[];
  locale: Locale;
}) {
  const minutes = estimateReadingMinutes(texts);
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#094267]/15 bg-white px-3 py-1 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#334155]">
      <Clock className="h-3.5 w-3.5 text-[#de8a10]" strokeWidth={1.75} />
      <span className="tabular-nums">
        {locale === "ar"
          ? minutes === 1
            ? "دقيقة قراءة"
            : minutes === 2
              ? "دقيقتان قراءة"
              : `${minutes} دقائق قراءة`
          : `${minutes} min read`}
      </span>
    </span>
  );
}

export function ShareButtons({
  title,
  path,
  showPrint = false,
}: {
  title: string;
  path: string;
  showPrint?: boolean;
}) {
  const { locale } = useLocale();
  const { showToast } = useToast();

  const buildFullUrl = () => {
    if (typeof window !== "undefined") {
      return `${window.location.origin}${path}`;
    }
    return `https://whitehands-sd.netlify.app${path}`;
  };

  const handleCopy = async () => {
    const url = buildFullUrl();
    try {
      await navigator.clipboard.writeText(url);
      showToast(t(UI_COPY.common.linkCopied, locale));
    } catch {
      showToast(t(UI_COPY.common.linkCopied, locale), { description: url });
    }
  };

  const handleWhatsapp = () => {
    const url = buildFullUrl();
    const message = `${title}\n${url}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="no-print flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={handleWhatsapp}
        className="inline-flex items-center gap-2 rounded-lg border border-[#094267]/20 bg-[#eef5f9] px-3.5 py-2 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267] transition-colors hover:bg-[#094267] hover:text-white"
      >
        <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
        <span>{t(UI_COPY.common.shareWhatsapp, locale)}</span>
      </button>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-2 rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#334155] transition-colors hover:border-[#094267]/30 hover:text-[#094267]"
      >
        <Link2 className="h-4 w-4" strokeWidth={1.75} />
        <span>{t(UI_COPY.common.copyLink, locale)}</span>
      </button>
      {showPrint && (
        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center gap-2 rounded-lg border border-[#e2e8f0] bg-[#faf9f6] px-3.5 py-2 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#052942] transition-colors hover:border-[#094267]/30 hover:bg-white"
        >
          <Printer className="h-4 w-4 text-[#de8a10]" strokeWidth={1.75} />
          <span>{locale === "ar" ? "طباعة" : "Print"}</span>
        </button>
      )}
    </div>
  );
}
