"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Filter, MapPin, Users } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { getProjects } from "@/lib/repository";
import { SECTOR_LABELS, STATUS_LABELS, t, UI_COPY } from "@/lib/i18n";
import type { ProjectRecord, ProjectStatus, SectorId } from "@/types/institutional";
import {
  PageHero,
  ProjectCoverPanel,
  StatusBadge,
} from "@/components/shared/EditorialComponents";
import {
  Reveal,
  SlidingFilterTabs,
  type SlidingTabOption,
} from "@/components/motion/MotionPrimitives";

const SECTORS: Array<SectorId | "all"> = [
  "all",
  "relief",
  "healthcare",
  "education",
  "empowerment",
];

const STATUSES: Array<ProjectStatus | "all"> = ["all", "ongoing", "completed", "periodic"];

export function ProjectsPageClient({
  projects: initialProjects,
}: {
  projects?: ProjectRecord[];
} = {}) {
  const { locale, isRtl } = useLocale();
  const searchParams = useSearchParams();
  const initialSectorParam = searchParams.get("sector");
  const validSector: SectorId | "all" =
    initialSectorParam === "relief" ||
    initialSectorParam === "healthcare" ||
    initialSectorParam === "education" ||
    initialSectorParam === "empowerment"
      ? initialSectorParam
      : "all";

  const [selectedSector, setSelectedSector] = useState<SectorId | "all">(validSector);
  const [selectedStatus, setSelectedStatus] = useState<ProjectStatus | "all">("all");

  useEffect(() => {
    setSelectedSector(validSector);
  }, [validSector]);

  const allProjects = useMemo(() => initialProjects ?? getProjects(), [initialProjects]);
  const filteredProjects = useMemo(
    () =>
      allProjects.filter((project) => {
        if (selectedSector !== "all" && project.sector !== selectedSector) return false;
        if (selectedStatus !== "all" && project.status !== selectedStatus) return false;
        return true;
      }),
    [allProjects, selectedSector, selectedStatus]
  );

  const sectorOptions: Array<SlidingTabOption<SectorId | "all">> = useMemo(
    () =>
      SECTORS.map((sec) => ({
        id: sec,
        label:
          sec === "all"
            ? t(UI_COPY.common.allSectors, locale)
            : t(SECTOR_LABELS[sec], locale),
      })),
    [locale]
  );

  const statusOptions: Array<SlidingTabOption<ProjectStatus | "all">> = useMemo(
    () =>
      STATUSES.map((st) => ({
        id: st,
        label:
          st === "all"
            ? t(UI_COPY.common.allStatuses, locale)
            : t(STATUS_LABELS[st], locale),
        dotClassName: st === "ongoing" ? "bg-emerald-500" : undefined,
      })),
    [locale]
  );

  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="bg-white">
      <PageHero
        tone="navy"
        eyebrow={locale === "ar" ? "سجل المشاريع الميدانية الموثقة" : "Verified Field Projects Registry"}
        title={
          locale === "ar"
            ? `${allProjects.length} مشروعاً وبرنامجاً ميدانياً في ولاية القضارف`
            : `${allProjects.length} Documented Projects & Field Programs Across Gedaref`
        }
        description={
          locale === "ar"
            ? "استعرض سجل تدخلات الجمعية بين عامي 2018 و2026 موزعة على قطاعات الإغاثة والأمن الغذائي، التوعية الصحية، التعليم، والتمكين الاقتصادي."
            : "Explore our verified humanitarian and development interventions from 2018 to 2026 across Relief & Food Security, Healthcare Awareness, Education, and Economic Empowerment."
        }
        aside={
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-center">
              <div
                dir="ltr"
                className="tabular-nums font-[family-name:var(--font-readex)] text-2xl font-bold text-[#de8a10]"
              >
                {allProjects.filter((p) => p.status === "ongoing").length}
              </div>
              <div className="mt-0.5 text-[11px] font-medium text-slate-200">
                {t(STATUS_LABELS.ongoing, locale)}
              </div>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-center">
              <div
                dir="ltr"
                className="tabular-nums font-[family-name:var(--font-readex)] text-2xl font-bold text-white"
              >
                {allProjects.filter((p) => p.status === "completed").length}
              </div>
              <div className="mt-0.5 text-[11px] font-medium text-slate-200">
                {t(STATUS_LABELS.completed, locale)}
              </div>
            </div>
          </div>
        }
      />

      {/* Sticky Sliding Filter Bar */}
      <section className="sticky top-16 z-30 border-b border-[#094267]/12 bg-[#faf9f6]/95 backdrop-blur-md lg:top-[76px]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="me-1 inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748b]">
              <Filter className="h-3.5 w-3.5 text-[#de8a10]" strokeWidth={1.75} />
              <span>{t(UI_COPY.common.sectorLabel, locale)}:</span>
            </span>
            <SlidingFilterTabs
              options={sectorOptions}
              value={selectedSector}
              onChange={setSelectedSector}
              layoutId="projects-sector-tabs"
              tone="navy"
            />
          </div>

          <SlidingFilterTabs
            options={statusOptions}
            value={selectedStatus}
            onChange={setSelectedStatus}
            layoutId="projects-status-tabs"
            tone="orange"
          />
        </div>
      </section>

      {/* Projects Grid */}
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center justify-between border-b border-[#094267]/10 pb-4 text-xs font-semibold text-[#64748b]">
            <span className="tabular-nums">
              {locale === "ar"
                ? `عرض ${filteredProjects.length} من أصل ${allProjects.length} مشروعاً موثقاً`
                : `Showing ${filteredProjects.length} of ${allProjects.length} verified projects`}
            </span>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="rounded-2xl border border-[#094267]/12 bg-[#faf9f6] p-12 text-center">
              <p className="font-[family-name:var(--font-readex)] text-base font-bold text-[#052942]">
                {locale === "ar"
                  ? "لا توجد مشاريع مطابقة للتصفية المحددة"
                  : "No projects match the selected filters"}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedSector("all");
                  setSelectedStatus("all");
                }}
                className="mt-4 rounded-lg bg-[#094267] px-4 py-2 font-[family-name:var(--font-readex)] text-xs font-semibold text-white"
              >
                {locale === "ar" ? "إعادة عرض جميع المشاريع" : "Reset filters"}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredProjects.map((project, idx) => (
                <Reveal key={project.id} delay={Math.min(idx * 0.04, 0.2)}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#094267]/14 bg-white transition-all hover:border-[#094267]/35 hover:shadow-[0_12px_30px_rgba(5,41,66,0.08)]"
                  >
                    <ProjectCoverPanel project={project} compact />

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <StatusBadge status={project.status} />
                          <span className="text-xs font-medium text-[#64748b]">
                            {t(project.partner, locale)}
                          </span>
                        </div>

                        <h2 className="mt-4 font-[family-name:var(--font-readex)] text-lg font-bold text-[#052942] transition-colors group-hover:text-[#094267]">
                          {t(project.title, locale)}
                        </h2>

                        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#334155]">
                          {t(project.summary, locale)}
                        </p>
                      </div>

                      <div className="mt-6 space-y-3 border-t border-[#094267]/10 pt-4">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#64748b]">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-[#094267]" strokeWidth={1.75} />
                            <span>{t(project.location, locale)}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Users className="h-3.5 w-3.5 text-[#de8a10]" strokeWidth={1.75} />
                            <span className="line-clamp-1">{t(project.targetGroup, locale)}</span>
                          </span>
                        </div>

                        <div className="flex items-center justify-between pt-1 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267]">
                          <span>{t(UI_COPY.common.viewProject, locale)}</span>
                          <DirectionalArrow
                            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                            strokeWidth={1.75}
                          />
                        </div>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
