"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Download,
  ExternalLink,
  FileText,
  ShieldCheck,
} from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import {
  getImpactStats,
  getOrganizationMeta,
  getProjects,
} from "@/lib/repository";
import { t, UI_COPY } from "@/lib/i18n";
import type { ImpactMetric, ProjectRecord } from "@/types/institutional";
import { AnimatedCounter, Reveal } from "@/components/motion/MotionPrimitives";
import {
  PageHero,
  SectionMarker,
  StatusBadge,
} from "@/components/shared/EditorialComponents";

export function ImpactPageClient({
  stats: initialStats,
  ongoingProjects: initialOngoing,
  profilePdfUrl: initialPdfUrl,
}: {
  stats?: ImpactMetric[];
  ongoingProjects?: ProjectRecord[];
  profilePdfUrl?: string;
} = {}) {
  const { locale, isRtl } = useLocale();
  const org = getOrganizationMeta();
  const stats = initialStats ?? getImpactStats();
  const ongoingProjects = initialOngoing ?? getProjects({ status: "ongoing" });
  const profilePdfUrl = initialPdfUrl ?? org.profilePdfUrl;
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  const ledgerRows = [
    {
      label: { ar: "سنة التأسيس", en: "Year Founded" },
      value: {
        ar: "2018 — ولاية القضارف (أكثر من ثماني سنوات من العمل الميداني المتواصل)",
        en: "2018 — Gedaref State (Over 8 years of continuous field action)",
      },
    },
    {
      label: { ar: "التسجيل الرسمي", en: "Official Registration" },
      value: {
        ar: "مفوضية العون الإنساني بولاية القضارف — يناير 2021",
        en: "Humanitarian Aid Commission (HAC), Gedaref State — January 2021",
      },
    },
    {
      label: { ar: "إجمالي المستفيدين", en: "Cumulative Beneficiaries" },
      value: {
        ar: "أكثر من 35,000 مستفيد من الأسر النازحة والمتعففة والطلاب والنساء",
        en: "Over 35,000 beneficiaries across displaced families, students, and women",
      },
    },
    {
      label: { ar: "المشاريع المنفّذة", en: "Verified Projects Portfolio" },
      value: {
        ar: "14 مشروعاً وبرنامجاً ميدانياً موزعة على 4 قطاعات رئيسية (9 إغاثة، 2 صحة، 2 تعليم، 1 تمكين اقتصادي)",
        en: "14 verified field projects across 4 core sectors (9 Relief, 2 Healthcare, 2 Education, 1 Economic Empowerment)",
      },
    },
    {
      label: { ar: "البرامج السنوية الدائمة", en: "Permanent Annual Programs" },
      value: {
        ar: "الحقيبة الرمضانية، إفطارات الصائمين، ومشروع فرحة عيد الفطر (مستمرة منذ 2018)",
        en: "Ramadan Food Basket, Communal Iftars, and Eid al-Fitr Joy Project (ongoing since 2018)",
      },
    },
    {
      label: { ar: "الشراكات والتنسيق", en: "Partnerships & Coordination" },
      value: {
        ar: "5 شركاء تنفيذيين ومبادرات محلية ودولية، إضافة إلى التنسيق الرسمي مع حكومة ولاية القضارف",
        en: "5 local & international humanitarian partners, plus official coordination with Gedaref State Government",
      },
    },
  ];

  return (
    <div className="bg-white">
      <PageHero
        tone="navy"
        eyebrow={
          locale === "ar"
            ? "الأثر والتقارير الموثقة (2018 – 2026)"
            : "Verified Impact & Institutional Reporting (2018–2026)"
        }
        title={
          locale === "ar"
            ? "مؤشرات الأثر الميداني والملف التعريفي المؤسسي"
            : "Verified Field Indicators & Institutional Transparency"
        }
        description={
          locale === "ar"
            ? "أرقام موثقة تعكس ثماني سنوات من الاستجابة الميدانية المنتظمة، والمشاريع الموسمية المستمرة، والالتزام الصارم بضوابط الحوكمة وحماية كرامة المستفيدين."
            : "Verified figures reflecting eight years of field response, continuous annual programs, and strict adherence to governance and beneficiary safeguarding standards."
        }
      />

      {/* 4 Verified Impact Indicators — Warm Paper */}
      <section className="border-b border-[#094267]/12 bg-[#faf9f6]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 divide-y divide-[#094267]/12 lg:grid-cols-4 lg:divide-x lg:divide-y-0 rtl:lg:divide-x-reverse">
            {stats.map((metric, idx) => (
              <Reveal
                key={metric.id}
                delay={idx * 0.05}
                className="flex flex-col justify-between px-4 py-8 sm:px-6"
              >
                <div className="font-[family-name:var(--font-readex)] text-3xl font-bold text-[#052942] sm:text-4xl">
                  <AnimatedCounter value={metric.numericValue} suffix={metric.suffix} />
                </div>
                <div className="mt-2 font-[family-name:var(--font-readex)] text-sm font-semibold text-[#094267]">
                  {t(metric.label, locale)}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#64748b]">
                  {t(metric.detail, locale)}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Prominent Institutional Profile 2027 PDF Download Card */}
      <section className="border-b border-[#094267]/12 bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="editorial-grain grid grid-cols-1 items-center gap-8 overflow-hidden rounded-2xl border border-[#094267]/20 bg-[#052942] p-7 text-white shadow-lg sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-md bg-white/10 px-3 py-1 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#de8a10]">
                <FileText className="h-4 w-4" strokeWidth={1.75} />
                <span>
                  {locale === "ar"
                    ? "وثيقة مؤسسية رسمية — إصدار 2027 (PDF)"
                    : "Official Institutional Document — 2027 Edition (PDF)"}
                </span>
              </div>
              <h2 className="mt-4 font-[family-name:var(--font-readex)] text-2xl font-bold text-white sm:text-3xl">
                {locale === "ar"
                  ? "الملف التعريفي المؤسسي 2027 — جمعية أيادي بيضاء الخيرية"
                  : "Institutional Profile 2027 — White Hands Charity Association"}
              </h2>
              <p className="font-editorial mt-3 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                {locale === "ar"
                  ? "نسخة جاهزة للاعتماد والمراجعة للجهات المانحة والشركاء، تضم البيان القانوني، سجل المشاريع الـ 14 الموزعة على 4 قطاعات، سجل الشراكات، الهيكل الإداري، وإجراءات المساءلة."
                  : "A partner-ready institutional dossier covering our legal mandate, complete 14-project record across 4 sectors, partnership registry, organizational structure, and accountability mechanisms."}
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-4">
              <a
                href={profilePdfUrl}
                download
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#de8a10] px-5 py-3.5 font-[family-name:var(--font-readex)] text-sm font-semibold text-white transition-colors hover:bg-[#c47608]"
              >
                <Download className="h-4 w-4" strokeWidth={1.75} />
                <span>{t(UI_COPY.common.downloadProfile, locale)}</span>
              </a>
              <a
                href={profilePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-3 font-[family-name:var(--font-readex)] text-xs font-semibold text-white transition-colors hover:bg-white/10"
              >
                <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
                <span>{locale === "ar" ? "فتح الملف في نافذة جديدة" : "Open PDF in New Tab"}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Ledger & Ongoing Annual Programs (Asymmetric Sticky) */}
      <section className="border-b border-[#094267]/12 bg-[#faf9f6] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Verified 2018-2026 Ledger */}
            <div className="lg:col-span-7">
              <SectionMarker
                number="01"
                label={
                  locale === "ar"
                    ? "السجل التراكمي الموثق"
                    : "Cumulative Institutional Record"
                }
              />
              <h2 className="mt-3 font-[family-name:var(--font-readex)] text-2xl font-bold text-[#052942]">
                {locale === "ar"
                  ? "البيان المؤسسي الموثّق (2018 – 2026)"
                  : "Verified Institutional Summary (2018–2026)"}
              </h2>
              <div className="mt-6 overflow-hidden rounded-2xl border border-[#094267]/14 bg-white">
                <dl className="divide-y divide-[#094267]/10">
                  {ledgerRows.map((row, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-1 gap-2 px-5 py-4 sm:grid-cols-12 sm:items-center sm:px-6"
                    >
                      <dt className="font-[family-name:var(--font-readex)] text-xs font-bold text-[#094267] sm:col-span-4">
                        {t(row.label, locale)}
                      </dt>
                      <dd className="text-sm leading-relaxed text-[#334155] sm:col-span-8">
                        {t(row.value, locale)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Ongoing Annual Programs — Sticky Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <SectionMarker
                number="02"
                label={locale === "ar" ? "استدامة ميدانية" : "Annual Continuity"}
              />
              <h2 className="mt-3 font-[family-name:var(--font-readex)] text-2xl font-bold text-[#052942]">
                {locale === "ar"
                  ? "البرامج السنوية الدائمة منذ 2018"
                  : "Permanent Annual Programs Since 2018"}
              </h2>
              <p className="mt-2 text-sm text-[#64748b]">
                {locale === "ar"
                  ? "ثلاثة برامج موسمية مستمرة بلا انقطاع تخدم الأسر المتعففة والنازحين والأطفال."
                  : "Three uninterrupted seasonal programs serving vulnerable families, displaced households, and hospitalized children."}
              </p>

              <div className="mt-6 space-y-4">
                {ongoingProjects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/projects/${project.slug}`}
                    className="group block rounded-xl border border-[#094267]/14 bg-white p-5 transition-colors hover:border-[#094267]/35"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <StatusBadge status={project.status} />
                      <span dir="ltr" className="tabular-nums text-xs font-semibold text-[#64748b]">
                        {t(project.timeline, locale)}
                      </span>
                    </div>
                    <h3 className="mt-3 font-[family-name:var(--font-readex)] text-base font-bold text-[#052942] group-hover:text-[#094267]">
                      {t(project.title, locale)}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#64748b]">
                      {t(project.summary, locale)}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Beneficiary Dignity & Safeguarding Policy */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#094267]/16 bg-[#faf9f6] p-7 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-2.5 text-[#094267]">
                  <ShieldCheck className="h-5 w-5 text-[#de8a10]" strokeWidth={1.75} />
                  <span className="font-[family-name:var(--font-readex)] text-xs font-bold">
                    {locale === "ar"
                      ? "سياسة صون كرامة المستفيدين وحمايتهم"
                      : "Beneficiary Dignity & Safeguarding Policy"}
                  </span>
                </div>
                <h2 className="mt-3 font-[family-name:var(--font-readex)] text-2xl font-bold text-[#052942]">
                  {locale === "ar"
                    ? "عدم كشف وجوه المستفيدين أثناء التوزيع والتوثيق المسؤول"
                    : "Strict Non-Disclosure of Beneficiary Faces During Distributions"}
                </h2>
                <blockquote className="font-editorial mt-4 border-s-2 border-[#de8a10] ps-5 text-lg leading-relaxed text-[#052942] italic">
                  {locale === "ar"
                    ? "«تلتزم جمعية أيادي بيضاء الخيرية بضوابط صارمة في التوثيق الإعلامي تحظر نشر أي صور تمس كرامة المستفيدين أو تكشف وجوههم أثناء استلام المساعدات الغذائية أو الإغاثية.»"
                    : "“White Hands Charity Association enforces strict Do-No-Harm documentation standards prohibiting the publication of photographs that reveal beneficiary faces or compromise dignity during aid distributions.”"}
                </blockquote>
                <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                  {locale === "ar"
                    ? "يقتصر التوثيق العلني على إبراز جهود الفرق الميدانية والمخرجات التنظيمية، بينما تُسلم التقارير المالية والتفصيلية المعتمدة للشركاء عبر القنوات الرسمية."
                    : "Public media highlights field volunteer coordination and logistical outputs, while audited verification data is shared strictly with institutional partners."}
                </p>
              </div>
              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#094267] px-5 py-3 font-[family-name:var(--font-readex)] text-xs font-semibold text-white transition-colors hover:bg-[#052942]"
                >
                  <span>
                    {locale === "ar"
                      ? "استعراض الحوكمة والمساءلة"
                      : "Explore Governance & Accountability"}
                  </span>
                  <DirectionalArrow className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
