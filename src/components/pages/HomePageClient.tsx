"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  Download,
  FileText,
  HeartHandshake,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import {
  getFeaturedProjects,
  getGovernanceData,
  getHeroContent,
  getImpactStats,
  getIntroContent,
  getNewsArticles,
  getOrganizationMeta,
  getPartners,
  getProgramSectors,
} from "@/lib/repository";
import type {
  NewsArticle,
  PartnerRecord,
  ProgramSector,
  ProjectRecord,
  SiteSettingsBundle,
} from "@/types/institutional";
import { formatDate, SECTOR_LABELS, t, UI_COPY } from "@/lib/i18n";
import {
  AnimatedCounter,
  EditorialImageReveal,
  MaskedTextReveal,
  Reveal,
} from "@/components/motion/MotionPrimitives";
import {
  ProjectCoverPanel,
  SectionMarker,
  SectorIcon,
  StatusBadge,
} from "@/components/shared/EditorialComponents";

export function HomePageClient({
  siteSettings,
  sectors: initialSectors,
  featuredProjects: initialFeaturedProjects,
  partners: initialPartners,
  news: initialNews,
}: {
  siteSettings?: SiteSettingsBundle;
  sectors?: ProgramSector[];
  featuredProjects?: ProjectRecord[];
  partners?: PartnerRecord[];
  news?: NewsArticle[];
} = {}) {
  const { locale, isRtl } = useLocale();
  const org = getOrganizationMeta();
  const hero = siteSettings?.hero ?? getHeroContent();
  const intro = siteSettings?.intro ?? getIntroContent();
  const stats = siteSettings?.stats ?? getImpactStats();
  const profilePdfUrl = siteSettings?.profilePdfUrl ?? org.profilePdfUrl;
  const heroImageUrl = hero.imageUrl || org.heroImageUrl;
  const { pillars } = getGovernanceData();
  const sectors = initialSectors ?? getProgramSectors();
  const featuredProjects = initialFeaturedProjects ?? getFeaturedProjects();
  const partners = initialPartners ?? getPartners();
  const news = initialNews ?? getNewsArticles();

  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;
  const leadProject = featuredProjects[0];
  const secondaryProjects = featuredProjects.slice(1, 5);

  return (
    <div className="bg-white">
      {/* 1. EDITORIAL HERO WITH REAL FIELD PHOTOGRAPH, KEN BURNS & TACTILE GRAIN */}
      <section className="editorial-grain relative overflow-hidden bg-[#052942] text-white">
        {/* Atmospheric background layer of hero.jpg with refined dark-navy editorial scrim */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <Image
            src={heroImageUrl}
            alt=""
            fill
            priority
            sizes="100vw"
            className="hero-ken-burns object-cover object-center opacity-25 lg:opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#052942]/90 via-[#052942]/82 to-[#052942]" />
          <div
            className={`absolute inset-0 ${
              isRtl
                ? "bg-gradient-to-l from-[#052942] via-[#052942]/85 to-[#052942]/55"
                : "bg-gradient-to-r from-[#052942] via-[#052942]/85 to-[#052942]/55"
            }`}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-22">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Headline Column */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5 text-[#de8a10]" strokeWidth={1.75} />
                <span>{t(hero.locationBadge, locale)}</span>
              </div>

              <MaskedTextReveal className="mt-6">
                <h1 className="font-[family-name:var(--font-readex)] text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[46px]">
                  {t(hero.title, locale)}
                </h1>
              </MaskedTextReveal>

              <p className="font-editorial mt-5 max-w-2xl text-lg leading-relaxed text-slate-200 sm:text-[19px]">
                {t(hero.subtitle, locale)}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/support"
                  className="cta-pulse inline-flex items-center gap-2.5 rounded-lg bg-[#de8a10] px-6 py-3.5 font-[family-name:var(--font-readex)] text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#c47608]"
                >
                  <HeartHandshake className="h-4 w-4" strokeWidth={1.75} />
                  <span>{t(UI_COPY.common.supportWork, locale)}</span>
                </Link>

                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-3.5 font-[family-name:var(--font-readex)] text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/10"
                >
                  <span>{t(UI_COPY.common.viewAllProjects, locale)}</span>
                  <DirectionalArrow className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </div>

              {/* Institutional Accreditation Strip */}
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-xs text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#de8a10]" strokeWidth={1.75} />
                  <span>{t(org.registration, locale)}</span>
                </span>
              </div>
            </div>

            {/* Framed Portrait Editorial Photograph Column */}
            <div className="lg:col-span-5">
              <EditorialImageReveal className="relative mx-auto max-w-md rounded-2xl border border-white/15 bg-[#094267] shadow-2xl lg:max-w-none">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={heroImageUrl}
                    alt={t(hero.photoCaption, locale)}
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 40vw"
                    className="hero-ken-burns object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#052942]/92 via-transparent to-[#052942]/15" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div className="mb-2 flex items-center gap-2">
                      <span className="h-0.5 w-6 bg-[#de8a10]" />
                      <span className="font-[family-name:var(--font-readex)] text-[11px] font-semibold text-[#fef5e7]">
                        {locale === "ar"
                          ? "توثيق ميداني — ولاية القضارف"
                          : "Field Documentation — Gedaref State"}
                      </span>
                    </div>
                    <p className="font-editorial text-sm leading-relaxed text-slate-200">
                      {t(hero.photoCaption, locale)}
                    </p>
                  </div>
                </div>
              </EditorialImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VERIFIED IMPACT LEDGER (2018-2026) — WARM EDITORIAL PAPER */}
      <section className="border-b border-[#094267]/12 bg-[#faf9f6]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 divide-y divide-[#094267]/12 lg:grid-cols-4 lg:divide-x lg:divide-y-0 rtl:lg:divide-x-reverse">
            {stats.map((metric, idx) => (
              <Reveal
                key={metric.id}
                delay={idx * 0.06}
                className="flex flex-col justify-between px-4 py-7 sm:px-6 lg:py-9"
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

      {/* 3. ASYMMETRIC STICKY MISSION, VISION & OPERATIONAL PILLARS */}
      <section className="border-b border-[#094267]/12 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Editorial Narrative Sticky Column */}
            <Reveal className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <SectionMarker number="01" label={t(intro.eyebrow, locale)} />

              <h2 className="mt-4 font-[family-name:var(--font-readex)] text-2xl font-bold text-[#052942] sm:text-3xl">
                {t(intro.title, locale)}
              </h2>

              <p className="font-editorial mt-5 text-lg leading-relaxed text-[#0f172a]">
                {t(intro.lead, locale)}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#64748b]">
                {t(intro.body, locale)}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#094267] bg-[#094267] px-5 py-2.5 font-[family-name:var(--font-readex)] text-xs font-semibold text-white transition-colors hover:bg-[#052942]"
                >
                  <span>{t(UI_COPY.nav.about, locale)}</span>
                  <DirectionalArrow className="h-4 w-4" strokeWidth={1.75} />
                </Link>
                <a
                  href={profilePdfUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-lg border border-[#094267]/15 bg-[#faf9f6] px-4 py-2.5 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#052942] transition-colors hover:border-[#094267]/35 hover:bg-[#eef5f9]"
                >
                  <Download className="h-4 w-4 text-[#de8a10]" strokeWidth={1.75} />
                  <span>{t(UI_COPY.common.downloadPdfShort, locale)}</span>
                </a>
              </div>
            </Reveal>

            {/* Structured Vision / Mission + Pillars Column */}
            <div className="space-y-6 lg:col-span-7">
              <Reveal className="grid grid-cols-1 divide-y divide-[#094267]/12 rounded-2xl border border-[#094267]/14 bg-[#faf9f6] sm:grid-cols-2 sm:divide-x sm:divide-y-0 rtl:sm:divide-x-reverse">
                <div className="p-6 sm:p-7">
                  <p className="font-[family-name:var(--font-readex)] text-xs font-semibold text-[#de8a10]">
                    {locale === "ar" ? "الرؤية المؤسسية" : "Institutional Vision"}
                  </p>
                  <p className="font-editorial mt-3 text-lg leading-relaxed text-[#052942]">
                    {t(intro.vision, locale)}
                  </p>
                </div>
                <div className="p-6 sm:p-7">
                  <p className="font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267]">
                    {locale === "ar" ? "الرسالة" : "Institutional Mission"}
                  </p>
                  <p className="font-editorial mt-3 text-lg leading-relaxed text-[#052942]">
                    {t(intro.mission, locale)}
                  </p>
                </div>
              </Reveal>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {pillars.map((pillar, index) => (
                  <Reveal
                    key={pillar.id}
                    delay={index * 0.05}
                    className="rounded-xl border border-[#094267]/12 bg-white p-5 transition-colors hover:border-[#094267]/30"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-[family-name:var(--font-readex)] text-sm font-bold text-[#052942]">
                        {t(pillar.title, locale)}
                      </h3>
                      <span
                        dir="ltr"
                        className="tabular-nums font-[family-name:var(--font-readex)] text-xs font-semibold text-[#de8a10]"
                      >
                        {pillar.index}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#64748b]">
                      {t(pillar.description, locale)}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FOUR CORE PROGRAM SECTORS — WARM PAPER SURFACE */}
      <section className="border-b border-[#094267]/12 bg-[#faf9f6] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#094267]/12 pb-8 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <SectionMarker
                number="02"
                label={locale === "ar" ? "قطاعات العمل الميداني" : "Core Program Sectors"}
              />
              <h2 className="mt-3 font-[family-name:var(--font-readex)] text-2xl font-bold text-[#052942] sm:text-3xl">
                {locale === "ar"
                  ? "أربعة قطاعات متكاملة للاستجابة والتنمية"
                  : "Four Integrated Sectors for Relief and Resilience"}
              </h2>
            </div>

            <Link
              href="/programs"
              className="inline-flex items-center gap-2 font-[family-name:var(--font-readex)] text-sm font-semibold text-[#094267] transition-colors hover:text-[#de8a10]"
            >
              <span>{locale === "ar" ? "تفاصيل البرامج الأربعة" : "Explore all four sectors"}</span>
              <DirectionalArrow className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {sectors.map((sector, index) => (
              <Reveal
                key={sector.id}
                delay={index * 0.05}
                className="group flex flex-col justify-between rounded-2xl border border-[#094267]/12 bg-white p-6 transition-all hover:border-[#094267]/35 hover:shadow-[0_10px_30px_rgba(5,41,66,0.06)] sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef5f9] text-[#094267] transition-colors group-hover:bg-[#094267] group-hover:text-white">
                        <SectorIcon sector={sector.id} className="h-5 w-5" />
                      </div>
                      <span
                        dir="ltr"
                        className="tabular-nums font-[family-name:var(--font-readex)] text-xs font-bold text-[#de8a10]"
                      >
                        {sector.code}
                      </span>
                    </div>

                    <span className="tabular-nums rounded-full border border-[#094267]/12 bg-[#faf9f6] px-3 py-1 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#334155]">
                      {locale === "ar"
                        ? sector.projectCount === 1
                          ? "مشروع واحد موثق"
                          : sector.projectCount === 2
                            ? "مشروعان موثقان"
                            : `${sector.projectCount} مشاريع موثقة`
                        : `${sector.projectCount} ${
                            sector.projectCount === 1 ? "Verified Project" : "Verified Projects"
                          }`}
                    </span>
                  </div>

                  <h3 className="mt-5 font-[family-name:var(--font-readex)] text-lg font-bold text-[#052942]">
                    {t(sector.title, locale)}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#64748b]">
                    {t(sector.summary, locale)}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#094267]/10 pt-4">
                  <Link
                    href={`/projects?sector=${sector.id}`}
                    className="inline-flex items-center gap-2 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267] transition-colors group-hover:text-[#de8a10]"
                  >
                    <span>
                      {locale === "ar"
                        ? `مشاريع ${t(sector.shortTitle, locale)}`
                        : `View ${t(sector.shortTitle, locale)} projects`}
                    </span>
                    <DirectionalArrow className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED FIELD PROJECTS (ASYMMETRIC EDITORIAL FEATURE + INDEX) */}
      <section className="border-b border-[#094267]/12 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#094267]/12 pb-8 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <SectionMarker
                number="03"
                label={locale === "ar" ? "سجل التدخلات الميدانية" : "Verified Field Portfolio"}
              />
              <h2 className="mt-3 font-[family-name:var(--font-readex)] text-2xl font-bold text-[#052942] sm:text-3xl">
                {locale === "ar"
                  ? "مشاريع موثقة بين الاستجابة الطارئة والاستدامة"
                  : "Documented Projects Across Emergency Relief and Continuity"}
              </h2>
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-[family-name:var(--font-readex)] text-sm font-semibold text-[#094267] transition-colors hover:text-[#de8a10]"
            >
              <span>{t(UI_COPY.common.viewAllProjects, locale)}</span>
              <DirectionalArrow className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          {/* Asymmetric Layout: Large Lead Feature + Stacked Editorial Index */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {leadProject && (
              <Reveal className="lg:col-span-6">
                <Link
                  href={`/projects/${leadProject.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#094267]/14 bg-white transition-all hover:border-[#094267]/35 hover:shadow-[0_12px_32px_rgba(5,41,66,0.08)]"
                >
                  <ProjectCoverPanel project={leadProject} />
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <StatusBadge status={leadProject.status} />
                        <span className="text-xs font-medium text-[#64748b]">
                          {t(leadProject.partner, locale)}
                        </span>
                      </div>
                      <h3 className="mt-4 font-[family-name:var(--font-readex)] text-xl font-bold text-[#052942] transition-colors group-hover:text-[#094267]">
                        {t(leadProject.title, locale)}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                        {t(leadProject.summary, locale)}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-[#094267]/10 pt-4 text-xs font-semibold text-[#094267]">
                      <span>{t(UI_COPY.common.viewProject, locale)}</span>
                      <DirectionalArrow
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                        strokeWidth={1.75}
                      />
                    </div>
                  </div>
                </Link>
              </Reveal>
            )}

            <div className="flex flex-col divide-y divide-[#094267]/12 overflow-hidden rounded-2xl border border-[#094267]/14 bg-[#faf9f6] lg:col-span-6">
              {secondaryProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="group flex flex-1 flex-col justify-center p-5 transition-colors hover:bg-white sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#094267]">
                      <SectorIcon sector={project.sector} className="h-4 w-4 text-[#de8a10]" />
                      <span>{t(SECTOR_LABELS[project.sector], locale)}</span>
                      <span className="text-[#cbd5e1]">/</span>
                      <span dir="ltr" className="tabular-nums text-[#64748b]">
                        {t(project.timeline, locale)}
                      </span>
                    </div>
                    <StatusBadge status={project.status} />
                  </div>

                  <h3 className="mt-2.5 font-[family-name:var(--font-readex)] text-base font-bold text-[#052942] transition-colors group-hover:text-[#094267]">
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
      </section>

      {/* 6. INSTITUTIONAL PARTNERS & 2027 PROFILE DOWNLOAD BAND */}
      <section className="border-b border-[#094267]/12 bg-[#faf9f6] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* 6 Partners Strip */}
            <div className="lg:col-span-7">
              <SectionMarker
                number="04"
                label={
                  locale === "ar"
                    ? "الشراكات والتنسيق المؤسسي"
                    : "Partners & Institutional Coordination"
                }
              />
              <h2 className="mt-3 font-[family-name:var(--font-readex)] text-2xl font-bold text-[#052942]">
                {locale === "ar"
                  ? "سجل شراكات موثق محلياً ودولياً"
                  : "Verified Local, International & State Partners"}
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {partners.map((partner) => (
                  <div
                    key={partner.id}
                    className="flex items-start gap-3 rounded-xl border border-[#094267]/12 bg-white p-4 transition-colors hover:border-[#094267]/30"
                  >
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#eef5f9] text-[#094267]">
                      {partner.logoUrl ? (
                        <Image
                          src={partner.logoUrl}
                          alt={t(partner.name, locale)}
                          width={36}
                          height={36}
                          className="h-full w-full object-contain p-1"
                        />
                      ) : (
                        <Building2 className="h-4 w-4" strokeWidth={1.75} />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="font-[family-name:var(--font-readex)] text-sm font-bold text-[#052942]">
                        {t(partner.name, locale)}
                      </p>
                      <p className="mt-0.5 text-xs text-[#64748b]">
                        {t(partner.type, locale)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5">
                <Link
                  href="/partners"
                  className="inline-flex items-center gap-2 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267] transition-colors hover:text-[#de8a10]"
                >
                  <span>{t(UI_COPY.common.viewAllPartners, locale)}</span>
                  <DirectionalArrow className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </div>
            </div>

            {/* Institutional Profile 2027 Download Feature Card */}
            <Reveal className="lg:col-span-5">
              <div className="editorial-grain overflow-hidden rounded-2xl border border-[#094267]/20 bg-[#052942] p-7 text-white shadow-lg sm:p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#de8a10]">
                  <FileText className="h-6 w-6" strokeWidth={1.75} />
                </div>

                <p className="mt-5 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#de8a10]">
                  {locale === "ar"
                    ? "الوثيقة المؤسسية الرسمية — إصدار 2027"
                    : "Official Institutional Dossier — 2027 Edition"}
                </p>

                <h3 className="mt-2 font-[family-name:var(--font-readex)] text-xl font-bold text-white">
                  {locale === "ar"
                    ? "الملف التعريفي المؤسسي لجمعية أيادي بيضاء"
                    : "White Hands Institutional Profile 2027"}
                </h3>

                <p className="font-editorial mt-3 text-base leading-relaxed text-slate-200">
                  {locale === "ar"
                    ? "يتضمن الوضع القانوني، محفظة الـ 14 مشروعاً الميداني، الهيكل الإداري، آليات المساءلة وصون الكرامة، ومسارات الشراكة الرسمية في ولاية القضارف."
                    : "Covers our legal accreditation, full 14-project portfolio, administrative governance, safeguarding controls, and formal partnership pathways in Gedaref State."}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={profilePdfUrl}
                    download
                    className="inline-flex items-center gap-2 rounded-lg bg-[#de8a10] px-5 py-3 font-[family-name:var(--font-readex)] text-xs font-semibold text-white transition-colors hover:bg-[#c47608]"
                  >
                    <Download className="h-4 w-4" strokeWidth={1.75} />
                    <span>{t(UI_COPY.common.downloadProfile, locale)}</span>
                  </a>
                  <Link
                    href="/impact"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-3 font-[family-name:var(--font-readex)] text-xs font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    <span>{t(UI_COPY.nav.impact, locale)}</span>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. OFFICIAL PRESS DISPATCHES */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionMarker
                number="05"
                label={locale === "ar" ? "المركز الإعلامي" : "Official Media Desk"}
              />
              <h2 className="mt-3 font-[family-name:var(--font-readex)] text-2xl font-bold text-[#052942] sm:text-3xl">
                {locale === "ar"
                  ? "أحدث البيانات والتحديثات الرسمية"
                  : "Latest Verified Dispatches"}
              </h2>
            </div>

            <Link
              href="/news"
              className="inline-flex items-center gap-2 font-[family-name:var(--font-readex)] text-sm font-semibold text-[#094267] transition-colors hover:text-[#de8a10]"
            >
              <span>{t(UI_COPY.common.viewAllNews, locale)}</span>
              <DirectionalArrow className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="mt-10 divide-y divide-[#094267]/12 border-y border-[#094267]/12">
            {news.map((article) => (
              <Link
                key={article.id}
                href={`/news/${article.slug}`}
                className="group grid grid-cols-1 gap-4 py-7 transition-colors hover:bg-[#faf9f6] sm:px-4 md:grid-cols-12 md:items-center"
              >
                <div className="flex items-center gap-2 text-xs text-[#64748b] md:col-span-3">
                  <Calendar className="h-4 w-4 shrink-0 text-[#de8a10]" strokeWidth={1.75} />
                  <time dateTime={article.date} className="tabular-nums font-medium">
                    {formatDate(article.date, locale)}
                  </time>
                </div>

                <div className="md:col-span-7">
                  <span className="inline-block rounded-md bg-[#eef5f9] px-2.5 py-0.5 font-[family-name:var(--font-readex)] text-[11px] font-semibold text-[#094267]">
                    {t(article.category, locale)}
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-readex)] text-lg font-bold text-[#052942] transition-colors group-hover:text-[#094267]">
                    {t(article.title, locale)}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm text-[#64748b]">
                    {t(article.excerpt, locale)}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267] md:col-span-2 md:justify-end">
                  <span>{t(UI_COPY.common.readMore, locale)}</span>
                  <DirectionalArrow
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
