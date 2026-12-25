"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Camera, MapPin, ShieldCheck, X } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { getGalleryItems } from "@/lib/repository";
import { SECTOR_LABELS, t, UI_COPY } from "@/lib/i18n";
import type { GalleryItem, SectorId } from "@/types/institutional";
import { PageHero } from "@/components/shared/EditorialComponents";
import {
  EditorialImageReveal,
  SlidingFilterTabs,
  type SlidingTabOption,
} from "@/components/motion/MotionPrimitives";

const GALLERY_FILTERS: Array<SectorId | "all"> = [
  "all",
  "relief",
  "healthcare",
  "education",
  "empowerment",
];

export function GalleryPageClient({
  items: initialItems,
}: {
  items?: GalleryItem[];
} = {}) {
  const { locale } = useLocale();
  const items = useMemo(() => initialItems ?? getGalleryItems(), [initialItems]);
  const [selectedSector, setSelectedSector] = useState<SectorId | "all">("all");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filtered = useMemo(
    () =>
      items.filter(
        (item) => selectedSector === "all" || item.sector === selectedSector
      ),
    [items, selectedSector]
  );

  const filterOptions: Array<SlidingTabOption<SectorId | "all">> = useMemo(
    () =>
      GALLERY_FILTERS.map((filter) => ({
        id: filter,
        label:
          filter === "all"
            ? t(UI_COPY.common.allSectors, locale)
            : t(SECTOR_LABELS[filter], locale),
      })),
    [locale]
  );

  return (
    <div className="bg-white">
      <PageHero
        tone="paper"
        eyebrow={locale === "ar" ? "الأرشيف المرئي الميداني" : "Verified Field Photo Archive"}
        title={
          locale === "ar"
            ? "معرض الصور والتوثيق الميداني المسؤول"
            : "Field Documentation & Safeguarding-First Photo Gallery"
        }
        description={
          locale === "ar"
            ? "توثيق بصري لأنشطة الفرق التطوعية والمشاريع الميدانية في ولاية القضارف، وفق سياسة صارمة تحفظ خصوصية وكرامة المستفيدين."
            : "Visual documentation of volunteer teams and field operations across Gedaref State, curated in strict accordance with our beneficiary dignity and privacy policy."
        }
      />

      {/* Category Sliding Tabs */}
      <section className="sticky top-16 z-30 border-b border-[#094267]/12 bg-[#faf9f6]/95 backdrop-blur-md lg:top-[76px]">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <SlidingFilterTabs
            options={filterOptions}
            value={selectedSector}
            onChange={setSelectedSector}
            layoutId="gallery-sector-tabs"
            tone="navy"
          />
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Published Verified Photography */}
            <div className="lg:col-span-7">
              {filtered.length > 0 ? (
                <div className="grid grid-cols-1 gap-6">
                  {filtered.map((item) => (
                    <figure
                      key={item.id}
                      className="overflow-hidden rounded-2xl border border-[#094267]/14 bg-white"
                    >
                      <button
                        type="button"
                        onClick={() => setLightboxItem(item)}
                        className="group relative block aspect-[4/3] w-full overflow-hidden bg-[#052942] text-start sm:aspect-[16/11]"
                      >
                        <EditorialImageReveal className="h-full w-full">
                          <div className="relative h-full w-full">
                            <Image
                              src={item.src}
                              alt={t(item.title, locale)}
                              fill
                              sizes="(max-width: 1024px) 100vw, 55vw"
                              className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#052942]/70 via-transparent to-transparent" />
                          </div>
                        </EditorialImageReveal>
                        <span className="absolute bottom-4 start-4 z-10 inline-flex items-center gap-1.5 rounded-md bg-[#052942]/85 px-3 py-1.5 font-[family-name:var(--font-readex)] text-xs font-semibold text-white backdrop-blur-sm">
                          <Camera className="h-3.5 w-3.5 text-[#de8a10]" strokeWidth={1.75} />
                          <span>
                            {locale === "ar"
                              ? "عرض الصورة بالحجم الكامل"
                              : "View Full Photograph"}
                          </span>
                        </span>
                      </button>
                      <figcaption className="p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748b]">
                          <span className="inline-flex items-center gap-1.5 font-medium text-[#094267]">
                            <MapPin className="h-3.5 w-3.5 text-[#de8a10]" strokeWidth={1.75} />
                            <span>{t(item.location, locale)}</span>
                          </span>
                          <span dir="ltr" className="tabular-nums font-semibold">
                            {item.year}
                          </span>
                        </div>
                        <h2 className="mt-2.5 font-[family-name:var(--font-readex)] text-lg font-bold text-[#052942]">
                          {t(item.title, locale)}
                        </h2>
                        <p className="font-editorial mt-2 text-base leading-relaxed text-[#334155]">
                          {t(item.caption, locale)}
                        </p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-[#094267]/12 bg-[#faf9f6] p-10 text-center">
                  <p className="font-[family-name:var(--font-readex)] text-base font-bold text-[#052942]">
                    {locale === "ar"
                      ? "جاري استكمال أرشفة التوثيق المرئي لهذا القطاع"
                      : "Visual archival for this sector is currently being curated"}
                  </p>
                  <p className="mt-2 text-sm text-[#64748b]">
                    {locale === "ar"
                      ? "تخضع كافة الصور الميدانية لمراجعة ضوابط صون الكرامة والخصوصية قبل نشرها في الأرشيف العلني."
                      : "All field photographs undergo beneficiary dignity and privacy review prior to public archival."}
                  </p>
                </div>
              )}
            </div>

            {/* Institutional Archiving & Safeguarding Policy Note */}
            <aside className="space-y-6 lg:col-span-5 lg:sticky lg:top-36 lg:self-start">
              <div className="rounded-2xl border border-[#094267]/16 bg-[#faf9f6] p-6 sm:p-7">
                <div className="flex items-center gap-2 text-[#094267]">
                  <ShieldCheck className="h-5 w-5 text-[#de8a10]" strokeWidth={1.75} />
                  <span className="font-[family-name:var(--font-readex)] text-xs font-bold">
                    {locale === "ar" ? "ضوابط التوثيق البصري" : "Visual Documentation Standards"}
                  </span>
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-readex)] text-lg font-bold text-[#052942]">
                  {locale === "ar"
                    ? "توثيق يصون كرامة الإنسان أولاً"
                    : "Human-Dignity-First Field Photography"}
                </h3>
                <blockquote className="font-editorial mt-3 border-s-2 border-[#de8a10] ps-4 text-base leading-relaxed text-[#052942] italic">
                  {locale === "ar"
                    ? "«تُراجع إدارة الإعلام والعلاقات العامة كل مادة مصورة قبل نشرها لضمان عدم إظهار وجوه المستفيدين أثناء استلام المساعدات.»"
                    : "“Every photograph is reviewed by our Media & Public Relations Department prior to publication to protect beneficiary identities during aid distributions.”"}
                </blockquote>
                <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                  {locale === "ar"
                    ? "يجري حالياً استكمال أرشفة الصور الميدانية المعتمدة لقطاعات الإغاثة، الصحة، التعليم، والتمكين الاقتصادي."
                    : "Additional vetted field archives across our four sectors are being continuously compiled and published."}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="https://www.facebook.com/MuzamilALhaj55"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-lg bg-[#094267] px-4 py-2.5 font-[family-name:var(--font-readex)] text-xs font-semibold text-white transition-colors hover:bg-[#052942]"
                  >
                    {locale === "ar" ? "متابعة التغطية على فيسبوك" : "Follow Field Updates on Facebook"}
                  </a>
                  <Link
                    href="/projects"
                    className="inline-flex items-center justify-center rounded-lg border border-[#094267]/25 bg-white px-4 py-2.5 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267] transition-colors hover:bg-[#eef5f9]"
                  >
                    {locale === "ar" ? "استعراض المشاريع الـ 14" : "Explore All 14 Projects"}
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#052942]/90 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#052942] text-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label={t(UI_COPY.nav.closeMenu, locale)}
                className="absolute end-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#052942]/80 text-white transition-colors hover:bg-[#de8a10]"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
              <div className="relative h-[62vh] w-full bg-black/30">
                <Image
                  src={lightboxItem.src}
                  alt={t(lightboxItem.title, locale)}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
              <div className="p-5">
                <p className="font-[family-name:var(--font-readex)] text-base font-bold text-white">
                  {t(lightboxItem.title, locale)}
                </p>
                <p className="font-editorial mt-1.5 text-sm leading-relaxed text-slate-300">
                  {t(lightboxItem.caption, locale)}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
