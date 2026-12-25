"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { getProgramSectors } from "@/lib/repository";
import { t } from "@/lib/i18n";
import type { ProgramSector } from "@/types/institutional";
import {
  PageHero,
  SectionMarker,
  SectorIcon,
} from "@/components/shared/EditorialComponents";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function ProgramsPageClient({
  sectors: initialSectors,
}: {
  sectors?: ProgramSector[];
} = {}) {
  const { locale, isRtl } = useLocale();
  const sectors = initialSectors ?? getProgramSectors();
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="bg-white">
      <PageHero
        tone="navy"
        eyebrow={locale === "ar" ? "القطاعات البرامجية الأربعة" : "Four Core Program Sectors"}
        title={
          locale === "ar"
            ? "برامج إنسانية وتنموية متكاملة لخدمة مجتمع القضارف"
            : "Integrated Humanitarian & Development Programs Across Gedaref"
        }
        description={
          locale === "ar"
            ? "تجمع برامج جمعية أيادي بيضاء الخيرية بين الاستجابة العاجلة لموجات النزوح والمشاريع التنموية والوقائية التي تبني صمود الأسر والطلاب والنساء المعيلات."
            : "White Hands Charity Association balances rapid crisis relief for displaced households with preventive healthcare, education continuity, and women-led livelihood programs."
        }
      />

      {/* Asymmetric Sticky Editorial Dossiers for All 4 Sectors */}
      <section className="divide-y divide-[#094267]/12">
        {sectors.map((sector, index) => {
          const isWarm = index % 2 === 0;
          return (
            <div
              key={sector.id}
              className={isWarm ? "bg-[#faf9f6] py-16 lg:py-22" : "bg-white py-16 lg:py-22"}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
                  {/* Sticky Sector Narrative Column */}
                  <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
                    <SectionMarker
                      number={sector.code}
                      label={
                        locale === "ar"
                          ? `القطاع ${sector.code} من 04`
                          : `Sector ${sector.code} of 04`
                      }
                    />

                    <div className="mt-5 flex items-center gap-3.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#052942] text-[#de8a10]">
                        <SectorIcon sector={sector.id} className="h-6 w-6" />
                      </div>
                      <span className="tabular-nums rounded-full border border-[#094267]/15 bg-white px-3 py-1 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267]">
                        {locale === "ar"
                          ? sector.projectCount === 1
                            ? "مشروع ميداني موثق"
                            : sector.projectCount === 2
                              ? "مشروعان ميدانيان موثقان"
                              : `${sector.projectCount} مشاريع ميدانية موثقة`
                          : `${sector.projectCount} ${
                              sector.projectCount === 1
                                ? "Documented Project"
                                : "Documented Projects"
                            }`}
                      </span>
                    </div>

                    <h2 className="mt-5 font-[family-name:var(--font-readex)] text-2xl font-bold text-[#052942] sm:text-3xl">
                      {t(sector.title, locale)}
                    </h2>

                    <p className="font-editorial mt-4 text-lg leading-relaxed text-[#334155]">
                      {t(sector.summary, locale)}
                    </p>

                    <div className="mt-7">
                      <Link
                        href={`/projects?sector=${sector.id}`}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#094267] px-5 py-2.5 font-[family-name:var(--font-readex)] text-xs font-semibold text-white transition-colors hover:bg-[#052942]"
                      >
                        <span>
                          {locale === "ar"
                            ? "استعراض مشاريع القطاع"
                            : "Explore Sector Projects"}
                        </span>
                        <DirectionalArrow className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </Link>
                    </div>
                  </div>

                  {/* Interventions Dossier Column */}
                  <div className="lg:col-span-7">
                    <Reveal className="rounded-2xl border border-[#094267]/14 bg-white p-7 sm:p-9">
                      <p className="font-[family-name:var(--font-readex)] text-xs font-semibold text-[#de8a10]">
                        {locale === "ar"
                          ? "التدخلات الميدانية الأساسية"
                          : "Core Field Interventions"}
                      </p>
                      <ul className="mt-6 divide-y divide-[#094267]/10">
                        {sector.interventions[locale].map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3.5 py-4 first:pt-0 last:pb-0"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-5 w-5 shrink-0 text-[#094267]"
                              strokeWidth={1.75}
                            />
                            <span className="text-[15.5px] leading-relaxed text-[#0f172a]">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </Reveal>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Cross-cutting Social Protection Callout — Tactile Deep Navy Editorial Band */}
      <section className="editorial-grain bg-[#052942] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#de8a10]">
                <ShieldAlert className="h-6 w-6" strokeWidth={1.75} />
              </div>
              <div className="max-w-3xl">
                <p className="font-[family-name:var(--font-readex)] text-xs font-semibold text-[#de8a10]">
                  {locale === "ar"
                    ? "محور مشترك عبر القطاعات الأربعة"
                    : "Cross-Cutting Institutional Standard"}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-readex)] text-xl font-bold text-white sm:text-2xl">
                  {locale === "ar"
                    ? "البُعد الاجتماعي وحماية الفئات الضعيفة"
                    : "Social Protection & Safeguarding of Vulnerable Groups"}
                </h3>
                <p className="font-editorial mt-3 text-lg leading-relaxed text-slate-200">
                  {locale === "ar"
                    ? "تراعي الجمعية في كافة تدخلاتها احتياجات النساء والأطفال عبر حقائب الكرامة، وبرامج الدعم النفسي والترفيهي للأطفال المنومين بالمستشفى وفي معسكرات النزوح، ومشاريع التمكين الاقتصادي للمرأة المعيلة."
                    : "Across all four sectors, White Hands prioritizes women and children through Dignity Kits, psychosocial recreation for hospitalized and displaced children, and livelihood financing for female-headed households."}
                </p>
              </div>
            </div>

            <Link
              href="/support"
              className="cta-pulse inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#de8a10] px-6 py-3.5 font-[family-name:var(--font-readex)] text-xs font-semibold text-white transition-colors hover:bg-[#c47608]"
            >
              <span>{locale === "ar" ? "ادعم برامجنا" : "Support Our Programs"}</span>
              <DirectionalArrow className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
