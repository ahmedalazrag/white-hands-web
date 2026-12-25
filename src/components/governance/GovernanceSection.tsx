"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Download,
  FileText,
  Layers,
  ShieldCheck,
  UserRound,
  Users,
} from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { t, UI_COPY } from "@/lib/i18n";
import type {
  GovernanceBundle,
  GovernanceTier,
  GovernanceUnit,
  Locale,
} from "@/types/institutional";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SectionMarker } from "@/components/shared/EditorialComponents";

const TIER_LABELS: Record<GovernanceTier, { ar: string; en: string }> = {
  executive: { ar: "قيادة عليا", en: "Executive Tier" },
  department: { ar: "إدارة تنفيذية", en: "Executive Department" },
  unit: { ar: "وحدة متخصصة", en: "Specialized Unit" },
};

function UnitHeadBadge({
  unit,
  locale,
  dark = false,
}: {
  unit: GovernanceUnit;
  locale: Locale;
  dark?: boolean;
}) {
  const name = unit.headName ? t(unit.headName, locale).trim() : "";
  const title = unit.headTitle ? t(unit.headTitle, locale).trim() : "";
  if (!name && !title) return null;

  return (
    <div
      className={`mt-4 flex items-center gap-3 rounded-xl border px-3.5 py-2.5 ${
        dark
          ? "border-white/15 bg-white/5 text-white"
          : "border-[#094267]/12 bg-[#faf9f6] text-[#052942]"
      }`}
    >
      <div
        className={`relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border ${
          dark
            ? "border-white/20 bg-white/10 text-[#de8a10]"
            : "border-[#094267]/15 bg-[#eef5f9] text-[#094267]"
        }`}
      >
        {unit.headPhotoUrl ? (
          <Image
            src={unit.headPhotoUrl}
            alt={name || t(unit.title, locale)}
            fill
            sizes="36px"
            className="object-cover"
          />
        ) : (
          <UserRound className="h-4 w-4" strokeWidth={1.75} />
        )}
      </div>
      <div className="min-w-0">
        {name && (
          <p
            className={`truncate font-[family-name:var(--font-readex)] text-xs font-bold ${
              dark ? "text-white" : "text-[#052942]"
            }`}
          >
            {name}
          </p>
        )}
        {title && (
          <p
            className={`truncate text-[11px] ${
              dark ? "text-slate-300" : "text-[#64748b]"
            }`}
          >
            {title}
          </p>
        )}
      </div>
    </div>
  );
}

function UnitCard({
  unit,
  locale,
  indexLabel,
  dark = false,
  compactMode = false,
}: {
  unit: GovernanceUnit;
  locale: Locale;
  indexLabel?: string;
  dark?: boolean;
  compactMode?: boolean;
}) {
  const responsibilities = unit.responsibilities[locale] ?? [];
  const TierIcon =
    unit.tier === "executive"
      ? ShieldCheck
      : unit.tier === "unit"
        ? Users
        : Building2;

  return (
    <div
      className={`flex h-full flex-col justify-between rounded-2xl border transition-colors ${
        dark
          ? "editorial-grain border-[#094267] bg-[#052942] p-6 text-white shadow-md sm:p-7"
          : "border-[#094267]/14 bg-white p-5 hover:border-[#094267]/35 sm:p-6"
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                dark
                  ? "border border-white/15 bg-white/10 text-[#de8a10]"
                  : unit.tier === "unit"
                    ? "bg-[#fef5e7] text-[#c47608]"
                    : "bg-[#eef5f9] text-[#094267]"
              }`}
            >
              <TierIcon className="h-4 w-4" strokeWidth={1.75} />
            </div>
            <span
              className={`rounded-md px-2.5 py-0.5 font-[family-name:var(--font-readex)] text-[11px] font-semibold ${
                dark
                  ? "bg-white/10 text-[#fef5e7]"
                  : unit.tier === "unit"
                    ? "bg-[#fef5e7] text-[#c47608]"
                    : "bg-[#eef5f9] text-[#094267]"
              }`}
            >
              {t(TIER_LABELS[unit.tier], locale)}
            </span>
          </div>

          {indexLabel && (
            <span
              dir="ltr"
              className="tabular-nums font-[family-name:var(--font-readex)] text-xs font-bold text-[#de8a10]"
            >
              {indexLabel}
            </span>
          )}
        </div>

        <h3
          className={`mt-4 font-[family-name:var(--font-readex)] font-bold ${
            dark ? "text-lg text-white sm:text-xl" : "text-base text-[#052942]"
          }`}
        >
          {t(unit.title, locale)}
        </h3>

        <p
          className={`mt-2 text-xs leading-relaxed sm:text-[13.5px] ${
            dark ? "text-slate-200" : "text-[#334155]"
          }`}
        >
          {t(unit.description, locale)}
        </p>

        {responsibilities.length > 0 && !compactMode && (
          <ul
            className={`mt-4 space-y-2 border-t pt-4 text-xs leading-relaxed ${
              dark
                ? "border-white/10 text-slate-200"
                : "border-[#094267]/10 text-[#334155]"
            }`}
          >
            {responsibilities.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span
                  className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                    dark ? "bg-[#de8a10]" : "bg-[#094267]/60"
                  }`}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <UnitHeadBadge unit={unit} locale={locale} dark={dark} />
    </div>
  );
}

function TreeOrgChart({
  units,
  locale,
}: {
  units: GovernanceUnit[];
  locale: Locale;
}) {
  const { roots, childrenByParent, orphans } = useMemo(() => {
    const idSet = new Set(units.map((u) => u.id));
    const map = new Map<string, GovernanceUnit[]>();
    const rootNodes: GovernanceUnit[] = [];

    for (const unit of units) {
      if (!unit.parentId || !idSet.has(unit.parentId) || unit.parentId === unit.id) {
        if (unit.tier === "executive" || !unit.parentId || !idSet.has(unit.parentId)) {
          rootNodes.push(unit);
        }
      } else {
        const list = map.get(unit.parentId) ?? [];
        list.push(unit);
        map.set(unit.parentId, list);
      }
    }

    if (rootNodes.length === 0 && units.length > 0) {
      rootNodes.push(units[0]);
    }

    const visited = new Set<string>();
    const walk = (id: string) => {
      if (visited.has(id)) return;
      visited.add(id);
      const kids = map.get(id) ?? [];
      for (const kid of kids) walk(kid.id);
    };
    for (const r of rootNodes) walk(r.id);

    const remaining = units.filter((u) => !visited.has(u.id));
    return { roots: rootNodes, childrenByParent: map, orphans: remaining };
  }, [units]);

  return (
    <div className="space-y-10">
      {roots.map((root) => {
        const tier2 = childrenByParent.get(root.id) ?? [];
        return (
          <div key={root.id} className="relative">
            {/* Tier 1: Executive Root Node */}
            <Reveal className="mx-auto max-w-2xl">
              <UnitCard unit={root} locale={locale} dark />
            </Reveal>

            {/* Tier 2 & Tier 3 Children */}
            {tier2.length > 0 && (
              <>
                {/* Desktop Architectural Connector Stem + Crossbar */}
                <div
                  aria-hidden="true"
                  className="hidden flex-col items-center lg:flex"
                >
                  <div className="h-8 w-px bg-[#094267]/25" />
                  {tier2.length > 1 && (
                    <div className="h-px w-[calc(100%-16%)] max-w-5xl bg-[#094267]/25" />
                  )}
                </div>

                {/* Desktop Grid of Departments + Nested Units */}
                <div
                  className={`hidden gap-6 lg:grid ${
                    tier2.length === 1
                      ? "mx-auto max-w-xl grid-cols-1"
                      : tier2.length === 2
                        ? "grid-cols-2"
                        : "grid-cols-3"
                  }`}
                >
                  {tier2.map((dept, idx) => {
                    const tier3 = childrenByParent.get(dept.id) ?? [];
                    return (
                      <div key={dept.id} className="flex flex-col">
                        <div
                          aria-hidden="true"
                          className="mx-auto h-6 w-px bg-[#094267]/25"
                        />
                        <Reveal delay={idx * 0.06} className="flex-1">
                          <UnitCard
                            unit={dept}
                            locale={locale}
                            indexLabel={String(idx + 2).padStart(2, "0")}
                          />
                        </Reveal>

                        {/* Tier 3: Sub-units under this Department */}
                        {tier3.length > 0 && (
                          <div className="flex flex-col">
                            {tier3.map((sub, subIdx) => (
                              <div key={sub.id} className="flex flex-col">
                                <div
                                  aria-hidden="true"
                                  className="mx-auto h-6 w-px bg-[#de8a10]/55"
                                />
                                <Reveal delay={0.1 + subIdx * 0.05}>
                                  <div className="rounded-2xl border border-[#de8a10]/30 bg-[#faf9f6] p-1">
                                    <UnitCard unit={sub} locale={locale} />
                                  </div>
                                </Reveal>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Mobile & Tablet Stacked Indented Hierarchy */}
                <div className="mt-5 space-y-4 border-s-2 border-[#094267]/20 ps-4 lg:hidden">
                  {tier2.map((dept, idx) => {
                    const tier3 = childrenByParent.get(dept.id) ?? [];
                    return (
                      <div key={dept.id} className="space-y-3">
                        <UnitCard
                          unit={dept}
                          locale={locale}
                          indexLabel={String(idx + 2).padStart(2, "0")}
                        />
                        {tier3.length > 0 && (
                          <div className="space-y-3 border-s-2 border-[#de8a10]/45 ps-4">
                            {tier3.map((sub) => (
                              <UnitCard key={sub.id} unit={sub} locale={locale} />
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        );
      })}

      {/* Any Detached / Additional Units */}
      {orphans.length > 0 && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {orphans.map((unit) => (
            <UnitCard key={unit.id} unit={unit} locale={locale} />
          ))}
        </div>
      )}
    </div>
  );
}

function GridOrgView({
  units,
  locale,
}: {
  units: GovernanceUnit[];
  locale: Locale;
}) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {units.map((unit, idx) => (
        <Reveal key={unit.id} delay={idx * 0.05}>
          <UnitCard
            unit={unit}
            locale={locale}
            indexLabel={String(idx + 1).padStart(2, "0")}
            dark={unit.tier === "executive"}
          />
        </Reveal>
      ))}
    </div>
  );
}

function CompactOrgAccordion({
  units,
  locale,
}: {
  units: GovernanceUnit[];
  locale: Locale;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(units[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#094267]/12 overflow-hidden rounded-2xl border border-[#094267]/14 bg-white">
      {units.map((unit, idx) => {
        const isOpen = openId === unit.id;
        const responsibilities = unit.responsibilities[locale] ?? [];
        const headName = unit.headName ? t(unit.headName, locale).trim() : "";

        return (
          <div key={unit.id} className="bg-white">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : unit.id)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start transition-colors hover:bg-[#faf9f6] sm:px-6 sm:py-5"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span
                  dir="ltr"
                  className="tabular-nums font-[family-name:var(--font-readex)] text-xs font-bold text-[#de8a10]"
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-[family-name:var(--font-readex)] text-sm font-bold text-[#052942] sm:text-base">
                      {t(unit.title, locale)}
                    </h3>
                    <span className="rounded-md bg-[#eef5f9] px-2 py-0.5 font-[family-name:var(--font-readex)] text-[10px] font-semibold text-[#094267]">
                      {t(TIER_LABELS[unit.tier], locale)}
                    </span>
                  </div>
                  {headName && (
                    <p className="mt-0.5 text-xs text-[#64748b]">{headName}</p>
                  )}
                </div>
              </div>

              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#094267] transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-[#de8a10]" : ""
                }`}
                strokeWidth={1.75}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-[#094267]/10 bg-[#faf9f6] px-5 py-5 sm:px-6">
                    <p className="text-sm leading-relaxed text-[#334155]">
                      {t(unit.description, locale)}
                    </p>
                    {responsibilities.length > 0 && (
                      <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {responsibilities.map((item, rIdx) => (
                          <li
                            key={rIdx}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[#334155]"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#094267]"
                              strokeWidth={1.75}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="max-w-sm">
                      <UnitHeadBadge unit={unit} locale={locale} />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function GovernanceSection({
  governance,
  profilePdfUrl,
}: {
  governance: GovernanceBundle;
  profilePdfUrl: string;
}) {
  const { locale, isRtl } = useLocale();
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;
  const activeUnits = governance.units.filter((u) => u.isActive !== false);

  return (
    <>
      {/* SECTION 04: DYNAMIC ORGANIZATIONAL & MANAGEMENT STRUCTURE */}
      <section className="border-b border-[#094267]/12 bg-[#faf9f6] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#094267]/12 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <SectionMarker
                number="04"
                label={
                  locale === "ar"
                    ? "الهيكل الإداري والتنفيذي"
                    : "Organizational & Management Structure"
                }
              />
              <h2 className="mt-4 font-[family-name:var(--font-readex)] text-2xl font-bold text-[#052942] sm:text-3xl">
                {locale === "ar"
                  ? "هيكل إداري مرن يوزع المسؤوليات بشفافية وانضباط"
                  : "Structured Governance with Clear Segregation of Duties"}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                {locale === "ar"
                  ? "تُدار أنشطة الجمعية عبر منظومة إدارية وتنفيذية تفصل بوضوح بين الإشراف الاستراتيجي وتقييم الاحتياجات والمشتريات والرقابة المالية، بما يضمن جودة المخرجات الميدانية."
                  : "Operations are governed by a clear institutional hierarchy separating executive oversight, field assessment, direct procurement, and volunteer mobilization."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-lg border border-[#094267]/15 bg-white px-3.5 py-2 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#052942]">
                <Layers className="h-4 w-4 text-[#de8a10]" strokeWidth={1.75} />
                <span className="tabular-nums">
                  {locale === "ar"
                    ? `${activeUnits.length} وحدات وإدارات معتمدة`
                    : `${activeUnits.length} Active Units & Departments`}
                </span>
              </span>
              {governance.charterUrl && (
                <a
                  href={governance.charterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#094267] px-4 py-2 font-[family-name:var(--font-readex)] text-xs font-semibold text-white transition-colors hover:bg-[#052942]"
                >
                  <FileText className="h-4 w-4 text-[#de8a10]" strokeWidth={1.75} />
                  <span>
                    {locale === "ar"
                      ? "تحميل لائحة الحوكمة والهيكل"
                      : "Download Governance Charter"}
                  </span>
                </a>
              )}
            </div>
          </div>

          <div className="mt-10">
            {governance.layout === "tree" && (
              <TreeOrgChart units={activeUnits} locale={locale} />
            )}
            {governance.layout === "grid" && (
              <GridOrgView units={activeUnits} locale={locale} />
            )}
            {governance.layout === "compact" && (
              <CompactOrgAccordion units={activeUnits} locale={locale} />
            )}
          </div>
        </div>
      </section>

      {/* SECTION 05: ACCOUNTABILITY & SAFEGUARDING MECHANISMS (TACTILE NAVY EDITORIAL BAND) */}
      <section className="editorial-grain bg-[#052942] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Asymmetric Sticky Left / Start Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <SectionMarker
                number="05"
                label={
                  locale === "ar"
                    ? "الرقابة والمساءلة وصون الكرامة"
                    : "Accountability & Safeguarding Framework"
                }
                tone="dark"
              />
              <h2 className="mt-4 font-[family-name:var(--font-readex)] text-2xl font-bold text-white sm:text-3xl">
                {locale === "ar"
                  ? "ضوابط التنفيذ الميداني والشفافية المالية"
                  : "Audited Field Verification & Safeguarding Controls"}
              </h2>

              <blockquote className="font-editorial mt-6 border-s-2 border-[#de8a10] ps-5 text-lg leading-relaxed text-slate-200 italic sm:text-xl">
                {locale === "ar"
                  ? "«نلتزم بصون كرامة الأسر المستفيدة في كل خطوة، ونعتمد الشفافية الكاملة في المشتريات والتقارير الختامية أمام الشركاء والمجتمع.»"
                  : "“We uphold the dignity of every household we serve, pairing Do-No-Harm field ethics with transparent procurement and audited close-out reporting.”"}
              </blockquote>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={profilePdfUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-lg bg-[#de8a10] px-5 py-3 font-[family-name:var(--font-readex)] text-xs font-semibold text-white transition-colors hover:bg-[#c47608]"
                >
                  <Download className="h-4 w-4" strokeWidth={1.75} />
                  <span>{t(UI_COPY.common.downloadProfile, locale)}</span>
                </a>
                {governance.charterUrl && (
                  <a
                    href={governance.charterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-3 font-[family-name:var(--font-readex)] text-xs font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    <FileText className="h-4 w-4 text-[#de8a10]" strokeWidth={1.75} />
                    <span>
                      {locale === "ar" ? "لائحة الحوكمة" : "Governance Charter"}
                    </span>
                  </a>
                )}
                <Link
                  href="/partners"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-3 font-[family-name:var(--font-readex)] text-xs font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <span>{t(UI_COPY.common.viewAllPartners, locale)}</span>
                  <DirectionalArrow className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </div>
            </div>

            {/* Accountability Mechanisms Dossier List */}
            <div className="divide-y divide-white/10 rounded-2xl border border-white/12 bg-white/[0.03] lg:col-span-7">
              {governance.accountability.map((mech, idx) => (
                <Reveal
                  key={mech.id}
                  delay={idx * 0.05}
                  className="p-6 sm:p-7"
                >
                  <div className="flex items-start gap-4">
                    <span
                      dir="ltr"
                      className="tabular-nums mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 font-[family-name:var(--font-readex)] text-xs font-bold text-[#de8a10]"
                    >
                      {mech.index || String(idx + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-[family-name:var(--font-readex)] text-base font-bold text-white">
                        {t(mech.title, locale)}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {t(mech.description, locale)}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
