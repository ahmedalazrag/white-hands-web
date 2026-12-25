"use client";

import React from "react";
import { Calendar, CheckCircle2 } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { getInstitutionalMilestones } from "@/lib/repository";
import { t } from "@/lib/i18n";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SectionMarker } from "@/components/shared/EditorialComponents";

export function InstitutionalTimeline() {
  const { locale } = useLocale();
  const milestones = getInstitutionalMilestones();

  return (
    <section className="border-b border-[#094267]/12 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Asymmetric Sticky Intro Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <SectionMarker
              number="02"
              label={
                locale === "ar"
                  ? "المسيرة المؤسسية الموثقة (2018 – 2026)"
                  : "Verified Institutional History (2018–2026)"
              }
            />
            <h2 className="mt-4 font-[family-name:var(--font-readex)] text-2xl font-bold text-[#052942] sm:text-3xl">
              {locale === "ar"
                ? "ثماني سنوات من الحضور الميداني المتواصل في القضارف"
                : "Eight Years of Continuous Field Presence in Gedaref"}
            </h2>
            <p className="font-editorial mt-4 text-lg leading-relaxed text-[#334155]">
              {locale === "ar"
                ? "من مبادرة تكافل مجتمعي محلية في 2018 إلى منظمة وطنية مسجلة تقود استجابة إنسانية وتنموية موثقة بشراكات دولية ومجتمعية."
                : "From a grassroots community solidarity initiative in 2018 to a registered national NGO leading verified emergency and resilience programs."}
            </p>

            <div className="mt-6 rounded-xl border border-[#094267]/12 bg-[#faf9f6] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#094267]">
                <Calendar className="h-4 w-4 text-[#de8a10]" strokeWidth={1.75} />
                <span dir="ltr" className="tabular-nums">
                  2018 — 2026
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#64748b]">
                {locale === "ar"
                  ? "كافة المحطات الزمنية الواردة موثقة في الملف التعريفي الرسمي وسجلات مفوضية العون الإنساني."
                  : "Every milestone is documented in our official Institutional Profile and HAC state registries."}
              </p>
            </div>
          </div>

          {/* Chronological Milestones Column */}
          <div className="lg:col-span-8">
            <ol className="relative space-y-6 border-s border-[#094267]/20 ps-6 sm:ps-8">
              {milestones.map((item, index) => (
                <Reveal key={item.id} delay={index * 0.06} className="relative">
                  {/* Architectural Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute -start-[31px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#094267] bg-white sm:-start-[39px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#de8a10]" />
                  </span>

                  <div className="rounded-2xl border border-[#094267]/12 bg-[#faf9f6] p-6 transition-colors hover:border-[#094267]/30 hover:bg-white sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        dir="ltr"
                        className="tabular-nums inline-flex items-center rounded-md bg-[#052942] px-3 py-1 font-[family-name:var(--font-readex)] text-xs font-bold text-[#fef5e7]"
                      >
                        {t(item.year, locale)}
                      </span>
                      <span className="font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267]">
                        {t(item.phase, locale)}
                      </span>
                    </div>

                    <h3 className="mt-4 font-[family-name:var(--font-readex)] text-lg font-bold text-[#052942]">
                      {t(item.title, locale)}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
                      {t(item.description, locale)}
                    </p>

                    {item.highlight && (
                      <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#094267]/12 bg-white px-3 py-1.5 text-xs font-semibold text-[#094267]">
                        <CheckCircle2
                          className="h-3.5 w-3.5 shrink-0 text-[#de8a10]"
                          strokeWidth={1.75}
                        />
                        <span>{t(item.highlight, locale)}</span>
                      </div>
                    )}
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
