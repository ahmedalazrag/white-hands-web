"use client";

import React from "react";
import { ShieldCheck } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import {
  getDefaultGovernanceBundle,
  getGovernanceData,
  getIntroContent,
  getOrganizationMeta,
} from "@/lib/repository";
import { t } from "@/lib/i18n";
import type { GovernanceBundle, IntroContent } from "@/types/institutional";
import { PageHero, SectionMarker } from "@/components/shared/EditorialComponents";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { InstitutionalTimeline } from "@/components/about/InstitutionalTimeline";
import { GovernanceSection } from "@/components/governance/GovernanceSection";

export function AboutPageClient({
  intro: initialIntro,
  profilePdfUrl: initialPdfUrl,
  governance: initialGovernance,
}: {
  intro?: IntroContent;
  profilePdfUrl?: string;
  governance?: GovernanceBundle;
} = {}) {
  const { locale } = useLocale();
  const org = getOrganizationMeta();
  const intro = initialIntro ?? getIntroContent();
  const profilePdfUrl = initialPdfUrl ?? org.profilePdfUrl;
  const governance = initialGovernance ?? getDefaultGovernanceBundle();
  const { pillars, principles } = getGovernanceData();

  return (
    <div className="bg-white">
      <PageHero
        tone="navy"
        eyebrow={locale === "ar" ? "من نحن والحوكمة" : "About & Institutional Governance"}
        title={
          locale === "ar"
            ? "منظمة طوعية وطنية تعمل بالشفافية والمساءلة منذ 2018"
            : "A Registered National Humanitarian NGO Grounded in Accountability Since 2018"
        }
        description={t(intro.lead, locale)}
        aside={
          <div className="rounded-xl border border-white/15 bg-white/5 p-5 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-[#de8a10]">
              <ShieldCheck className="h-5 w-5" strokeWidth={1.75} />
              <span className="font-[family-name:var(--font-readex)] text-xs font-semibold">
                {locale === "ar" ? "التسجيل القانوني الرسمي" : "Legal Registration"}
              </span>
            </div>
            <p className="mt-2.5 text-sm font-semibold text-white">
              {t(org.registrationShort, locale)}
            </p>
            <p className="mt-1 text-xs text-slate-300">{t(org.location, locale)}</p>
          </div>
        }
      />

      {/* SECTION 01: FOUNDING NARRATIVE, VISION/MISSION & OPERATIONAL PILLARS */}
      <section className="border-b border-[#094267]/12 bg-[#faf9f6] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 lg:sticky lg:top-28 lg:self-start">
              <SectionMarker
                number="01"
                label={
                  locale === "ar"
                    ? "الهوية والوضع القانوني"
                    : "Background & Legal Mandate"
                }
              />
              <h2 className="mt-4 font-[family-name:var(--font-readex)] text-2xl font-bold text-[#052942] sm:text-3xl">
                {locale === "ar"
                  ? "نبذة عن الجمعية والوضع القانوني"
                  : "Institutional Roots & Legal Standing"}
              </h2>
              <p className="font-editorial mt-5 text-lg leading-relaxed text-[#0f172a]">
                {t(intro.lead, locale)}
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-[#334155]">
                {t(intro.body, locale)}
              </p>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <Reveal className="rounded-2xl border border-[#094267]/14 bg-white p-6 sm:p-7">
                <p className="font-[family-name:var(--font-readex)] text-xs font-semibold text-[#de8a10]">
                  {locale === "ar" ? "الرؤية المؤسسية" : "Institutional Vision"}
                </p>
                <p className="font-editorial mt-3 text-xl leading-relaxed text-[#052942]">
                  {t(intro.vision, locale)}
                </p>
              </Reveal>

              <Reveal
                delay={0.06}
                className="rounded-2xl border border-[#094267]/20 bg-[#eef5f9]/75 p-6 sm:p-7"
              >
                <p className="font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267]">
                  {locale === "ar" ? "الرسالة" : "Institutional Mission"}
                </p>
                <p className="font-editorial mt-3 text-xl leading-relaxed text-[#052942]">
                  {t(intro.mission, locale)}
                </p>
              </Reveal>
            </div>
          </div>

          {/* 4 Operational Pillars */}
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((item, idx) => (
              <Reveal
                key={item.id}
                delay={idx * 0.05}
                className="rounded-xl border border-[#094267]/12 bg-white p-5 transition-colors hover:border-[#094267]/30"
              >
                <span
                  dir="ltr"
                  className="tabular-nums font-[family-name:var(--font-readex)] text-xs font-bold text-[#de8a10]"
                >
                  {item.index}
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-readex)] text-sm font-bold text-[#052942]">
                  {t(item.title, locale)}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#64748b]">
                  {t(item.description, locale)}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 02: 2018-2026 CHRONOLOGICAL INSTITUTIONAL TIMELINE */}
      <InstitutionalTimeline />

      {/* SECTION 03: FOUR CORE HUMANITARIAN PRINCIPLES (ASYMMETRIC STICKY) */}
      <section className="border-b border-[#094267]/12 bg-white py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <SectionMarker
                number="03"
                label={
                  locale === "ar"
                    ? "القيم والمبادئ الحاكمة"
                    : "Governing Principles"
                }
              />
              <h2 className="mt-4 font-[family-name:var(--font-readex)] text-2xl font-bold text-[#052942] sm:text-3xl">
                {locale === "ar"
                  ? "المبادئ الأربعة الحاكمة للعمل الإنساني"
                  : "Four Core Humanitarian Principles"}
              </h2>
              <p className="font-editorial mt-4 text-lg leading-relaxed text-[#334155]">
                {locale === "ar"
                  ? "بوصلة أخلاقية وميدانية تضبط كافة مراحل التقييم والتوزيع والتوثيق في ولاية القضارف."
                  : "An ethical and operational compass guiding assessment, distribution, and documentation across Gedaref State."}
              </p>
            </div>

            <div className="divide-y divide-[#094267]/12 overflow-hidden rounded-2xl border border-[#094267]/14 bg-[#faf9f6] lg:col-span-8">
              {principles.map((principle, idx) => (
                <Reveal
                  key={principle.id}
                  delay={idx * 0.05}
                  className="grid grid-cols-1 gap-3 p-6 transition-colors hover:bg-white sm:grid-cols-12 sm:items-start sm:p-7"
                >
                  <div className="sm:col-span-1">
                    <span
                      dir="ltr"
                      className="tabular-nums font-[family-name:var(--font-readex)] text-sm font-bold text-[#de8a10]"
                    >
                      {principle.index}
                    </span>
                  </div>
                  <div className="sm:col-span-4">
                    <h3 className="font-[family-name:var(--font-readex)] text-base font-bold text-[#052942]">
                      {t(principle.title, locale)}
                    </h3>
                  </div>
                  <div className="sm:col-span-7">
                    <p className="text-sm leading-relaxed text-[#334155]">
                      {t(principle.description, locale)}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 & 05: DYNAMIC ORGANIZATIONAL STRUCTURE + ACCOUNTABILITY FRAMEWORK */}
      <GovernanceSection governance={governance} profilePdfUrl={profilePdfUrl} />
    </div>
  );
}
