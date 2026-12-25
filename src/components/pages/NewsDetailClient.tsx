"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Calendar, FileCheck2, MapPin } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { formatDate, t, UI_COPY } from "@/lib/i18n";
import { ORGANIZATION_META } from "@/data/institutional-data";
import type { NewsArticle } from "@/types/institutional";
import {
  ReadingTimeBadge,
  ShareButtons,
} from "@/components/shared/EditorialComponents";
import {
  EditorialImageReveal,
  MaskedTextReveal,
  ReadingProgressBar,
} from "@/components/motion/MotionPrimitives";

export function NewsDetailClient({
  article,
  otherArticles,
}: {
  article: NewsArticle;
  otherArticles: NewsArticle[];
}) {
  const { locale, isRtl } = useLocale();
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  const readingTexts = [
    t(article.title, locale),
    t(article.excerpt, locale),
    ...article.body[locale],
  ];

  return (
    <article className="bg-white">
      <ReadingProgressBar />

      <header className="border-b border-[#094267]/12 bg-[#faf9f6]">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <Link
            href="/news"
            className="no-print inline-flex items-center gap-2 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267] transition-colors hover:text-[#de8a10]"
          >
            <BackArrow className="h-4 w-4" strokeWidth={1.75} />
            <span>{t(UI_COPY.common.backToNews, locale)}</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-[#eef5f9] px-3 py-1 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267]">
              <FileCheck2 className="h-3.5 w-3.5 text-[#de8a10]" strokeWidth={1.75} />
              <span>{t(article.category, locale)}</span>
            </span>
            <ReadingTimeBadge texts={readingTexts} locale={locale} />
            <span className="inline-flex items-center gap-1.5 text-xs text-[#64748b]">
              <Calendar className="h-3.5 w-3.5 text-[#de8a10]" strokeWidth={1.75} />
              <time dateTime={article.date} className="tabular-nums font-medium">
                {formatDate(article.date, locale)}
              </time>
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#64748b]">
              <MapPin className="h-3.5 w-3.5 text-[#094267]" strokeWidth={1.75} />
              <span>{t(ORGANIZATION_META.location, locale)}</span>
            </span>
          </div>

          <MaskedTextReveal className="mt-5">
            <h1 className="font-[family-name:var(--font-readex)] text-2xl font-bold text-[#052942] sm:text-4xl">
              {t(article.title, locale)}
            </h1>
          </MaskedTextReveal>

          {t(article.excerpt, locale) && (
            <p className="font-editorial mt-4 border-s-2 border-[#de8a10] ps-4 text-lg leading-relaxed text-[#334155] sm:text-xl">
              {t(article.excerpt, locale)}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#094267]/12 pt-5">
            <p className="text-xs font-medium text-[#64748b]">
              {locale === "ar"
                ? `صادر عن: إدارة الإعلام والعلاقات العامة — ${ORGANIZATION_META.name.ar}`
                : `Issued by: Media & Public Relations Department — ${ORGANIZATION_META.name.en}`}
            </p>
            <ShareButtons
              title={t(article.title, locale)}
              path={`/news/${article.slug}`}
              showPrint
            />
          </div>
        </div>
      </header>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {article.image && (
            <EditorialImageReveal className="mb-8 aspect-[16/9] w-full rounded-2xl border border-[#094267]/14 bg-[#052942]">
              <div className="relative h-full w-full">
                <Image
                  src={article.image}
                  alt={t(article.title, locale)}
                  fill
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="object-cover object-center"
                />
              </div>
            </EditorialImageReveal>
          )}
          <div className="space-y-6 text-base leading-[1.95] text-[#1e293b] sm:text-[17px]">
            {article.body[locale].map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? "font-editorial text-lg leading-relaxed text-[#052942] sm:text-[21px]"
                    : undefined
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#094267]/14 bg-[#faf9f6] p-5">
            <div>
              <p className="font-[family-name:var(--font-readex)] text-xs font-bold text-[#052942]">
                {locale === "ar"
                  ? "للاستفسارات الإعلامية والتواصل الرسمي"
                  : "Media Inquiries & Official Contact"}
              </p>
              <p className="mt-1 text-xs text-[#64748b]">
                {t(ORGANIZATION_META.focalPoint.name, locale)} —{" "}
                {t(ORGANIZATION_META.focalPoint.role, locale)}
              </p>
            </div>
            <ShareButtons
              title={t(article.title, locale)}
              path={`/news/${article.slug}`}
              showPrint
            />
          </div>

          {otherArticles.length > 0 && (
            <div className="no-print mt-14 border-t border-[#094267]/12 pt-10">
              <h2 className="font-[family-name:var(--font-readex)] text-lg font-bold text-[#052942]">
                {locale === "ar" ? "بيانات رسمية أخرى" : "More Official Dispatches"}
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {otherArticles.map((item) => (
                  <Link
                    key={item.id}
                    href={`/news/${item.slug}`}
                    className="group flex flex-col justify-between rounded-xl border border-[#094267]/12 bg-[#faf9f6] p-5 transition-colors hover:border-[#094267]/35 hover:bg-white"
                  >
                    <div>
                      <time
                        dateTime={item.date}
                        className="tabular-nums text-xs font-medium text-[#64748b]"
                      >
                        {formatDate(item.date, locale)}
                      </time>
                      <h3 className="mt-2 font-[family-name:var(--font-readex)] text-sm font-bold text-[#052942] group-hover:text-[#094267]">
                        {t(item.title, locale)}
                      </h3>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267]">
                      <span>{t(UI_COPY.common.readMore, locale)}</span>
                      <DirectionalArrow className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </article>
  );
}
