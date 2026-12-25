"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  HeartHandshake,
  MapPin,
  Users,
} from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { SECTOR_LABELS, t, UI_COPY } from "@/lib/i18n";
import type { ProjectRecord } from "@/types/institutional";
import {
  ProjectCoverPanel,
  ReadingTimeBadge,
  SectorIcon,
  ShareButtons,
  StatusBadge,
} from "@/components/shared/EditorialComponents";
import {
  MaskedTextReveal,
  ReadingProgressBar,
} from "@/components/motion/MotionPrimitives";

export function ProjectDetailClient({
  project,
  previous,
  next,
}: {
  project: ProjectRecord;
  previous: ProjectRecord | null;
  next: ProjectRecord | null;
}) {
  const { locale, isRtl } = useLocale();
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const PrevArrow = isRtl ? ArrowRight : ArrowLeft;
  const NextArrow = isRtl ? ArrowLeft : ArrowRight;

  const readingTexts = [
    t(project.title, locale),
    t(project.summary, locale),
    ...(project.objectives[locale] ?? []),
    t(project.targetGroup, locale),
  ];

  return (
    <article className="bg-white">
      <ReadingProgressBar />

      {/* Top Breadcrumb & Warm Editorial Header */}
      <header className="border-b border-[#094267]/12 bg-[#faf9f6]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <Link
            href="/projects"
            className="no-print inline-flex items-center gap-2 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267] transition-colors hover:text-[#de8a10]"
          >
            <BackArrow className="h-4 w-4" strokeWidth={1.75} />
            <span>{t(UI_COPY.common.backToProjects, locale)}</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <StatusBadge status={project.status} />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#094267]/15 bg-[#eef5f9] px-3 py-1 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267]">
              <SectorIcon sector={project.sector} className="h-3.5 w-3.5 text-[#de8a10]" />
              <span>{t(SECTOR_LABELS[project.sector], locale)}</span>
            </span>
            <span
              dir="ltr"
              className="tabular-nums rounded-full border border-[#094267]/12 bg-white px-3 py-1 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#334155]"
            >
              {t(project.timeline, locale)}
            </span>
            <ReadingTimeBadge texts={readingTexts} locale={locale} />
          </div>

          <MaskedTextReveal className="mt-5 max-w-4xl">
            <h1 className="font-[family-name:var(--font-readex)] text-2xl font-bold text-[#052942] sm:text-4xl">
              {t(project.title, locale)}
            </h1>
          </MaskedTextReveal>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#094267]/12 pt-5">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#334155]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#de8a10]" strokeWidth={1.75} />
                <span>{t(project.location, locale)}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="h-4 w-4 text-[#094267]" strokeWidth={1.75} />
                <span>{t(project.partner, locale)}</span>
              </span>
            </div>

            <ShareButtons
              title={t(project.title, locale)}
              path={`/projects/${project.slug}`}
              showPrint
            />
          </div>
        </div>
      </header>

      {/* Main Content + Structured Metadata Sheet */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Narrative & Objectives Column */}
            <div className="space-y-8 lg:col-span-8">
              <div className="overflow-hidden rounded-2xl border border-[#094267]/14">
                <ProjectCoverPanel project={project} />
              </div>

              <div className="border-s-2 border-[#de8a10] ps-5">
                <p className="font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267]">
                  {locale === "ar"
                    ? "ملخص المشروع والتدخل الميداني"
                    : "Project Lead & Field Intervention"}
                </p>
                <p className="font-editorial mt-3 text-lg leading-relaxed text-[#052942] sm:text-xl">
                  {t(project.summary, locale)}
                </p>
              </div>

              <div className="rounded-2xl border border-[#094267]/14 bg-[#faf9f6] p-6 sm:p-8">
                <h2 className="font-[family-name:var(--font-readex)] text-lg font-bold text-[#052942]">
                  {t(UI_COPY.common.objectivesHeading, locale)}
                </h2>
                <ul className="mt-5 divide-y divide-[#094267]/10">
                  {project.objectives[locale].map((obj, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#094267]"
                        strokeWidth={1.75}
                      />
                      <span className="text-[15px] leading-relaxed text-[#0f172a]">{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Structured Institutional Metadata Dossier */}
            <aside className="space-y-6 lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-2xl border border-[#094267]/14 bg-white p-6">
                <h2 className="font-[family-name:var(--font-readex)] text-sm font-bold text-[#052942]">
                  {locale === "ar" ? "بطاقة البيانات الموثقة" : "Verified Project Sheet"}
                </h2>

                <dl className="mt-5 divide-y divide-[#094267]/10 text-sm">
                  <div className="py-3.5 first:pt-0">
                    <dt className="flex items-center gap-2 text-xs font-semibold text-[#64748b]">
                      <Users className="h-4 w-4 text-[#de8a10]" strokeWidth={1.75} />
                      <span>{t(UI_COPY.common.targetGroupLabel, locale)}</span>
                    </dt>
                    <dd className="mt-1.5 font-medium text-[#0f172a]">
                      {t(project.targetGroup, locale)}
                    </dd>
                  </div>

                  <div className="py-3.5">
                    <dt className="flex items-center gap-2 text-xs font-semibold text-[#64748b]">
                      <Building2 className="h-4 w-4 text-[#094267]" strokeWidth={1.75} />
                      <span>{t(UI_COPY.common.partnerLabel, locale)}</span>
                    </dt>
                    <dd className="mt-1.5 font-medium text-[#0f172a]">
                      {t(project.partner, locale)}
                    </dd>
                  </div>

                  <div className="py-3.5">
                    <dt className="flex items-center gap-2 text-xs font-semibold text-[#64748b]">
                      <MapPin className="h-4 w-4 text-[#094267]" strokeWidth={1.75} />
                      <span>{t(UI_COPY.common.locationLabel, locale)}</span>
                    </dt>
                    <dd className="mt-1.5 font-medium text-[#0f172a]">
                      {t(project.location, locale)}
                    </dd>
                  </div>

                  <div className="py-3.5 last:pb-0">
                    <dt className="flex items-center gap-2 text-xs font-semibold text-[#64748b]">
                      <Calendar className="h-4 w-4 text-[#de8a10]" strokeWidth={1.75} />
                      <span>{t(UI_COPY.common.timelineLabel, locale)}</span>
                    </dt>
                    <dd
                      dir="ltr"
                      className="tabular-nums mt-1.5 inline-block font-semibold text-[#052942]"
                    >
                      {t(project.timeline, locale)}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Support / Partnership CTA */}
              <div className="no-print editorial-grain overflow-hidden rounded-2xl bg-[#052942] p-6 text-white">
                <h3 className="font-[family-name:var(--font-readex)] text-base font-bold text-white">
                  {locale === "ar"
                    ? "هل ترغب في دعم أو تبنّي تدخل مماثل؟"
                    : "Interested in supporting or co-funding a similar intervention?"}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {locale === "ar"
                    ? "تستقبل الجمعية المساهمات المباشرة والشراكات التنفيذية بتقارير إنجاز موثقة."
                    : "We welcome direct contributions and implementing partnerships backed by audited close-out reports."}
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Link
                    href="/support"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#de8a10] px-4 py-2.5 font-[family-name:var(--font-readex)] text-xs font-semibold text-white transition-colors hover:bg-[#c47608]"
                  >
                    <HeartHandshake className="h-4 w-4" strokeWidth={1.75} />
                    <span>{t(UI_COPY.nav.support, locale)}</span>
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-lg border border-white/20 px-4 py-2.5 font-[family-name:var(--font-readex)] text-xs font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    {locale === "ar" ? "تواصل مع إدارة الشراكات" : "Contact Partnerships Desk"}
                  </Link>
                </div>
              </div>
            </aside>
          </div>

          {/* Previous / Next Project Navigation */}
          <nav
            aria-label={locale === "ar" ? "التنقل بين المشاريع" : "Project pagination"}
            className="no-print mt-14 grid grid-cols-1 gap-4 border-t border-[#094267]/12 pt-8 sm:grid-cols-2"
          >
            {previous ? (
              <Link
                href={`/projects/${previous.slug}`}
                className="group flex flex-col rounded-xl border border-[#094267]/12 bg-[#faf9f6] p-5 transition-colors hover:border-[#094267]/35 hover:bg-white"
              >
                <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#64748b] group-hover:text-[#094267]">
                  <PrevArrow className="h-4 w-4" strokeWidth={1.75} />
                  <span>{t(UI_COPY.common.previousProject, locale)}</span>
                </span>
                <span className="mt-2 font-[family-name:var(--font-readex)] text-sm font-bold text-[#052942]">
                  {t(previous.title, locale)}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {next && (
              <Link
                href={`/projects/${next.slug}`}
                className="group flex flex-col items-end rounded-xl border border-[#094267]/12 bg-[#faf9f6] p-5 text-end transition-colors hover:border-[#094267]/35 hover:bg-white"
              >
                <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#64748b] group-hover:text-[#094267]">
                  <span>{t(UI_COPY.common.nextProject, locale)}</span>
                  <NextArrow className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <span className="mt-2 font-[family-name:var(--font-readex)] text-sm font-bold text-[#052942]">
                  {t(next.title, locale)}
                </span>
              </Link>
            )}
          </nav>
        </div>
      </section>
    </article>
  );
}
