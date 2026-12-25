"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Calendar, FileCheck2 } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { getNewsArticles } from "@/lib/repository";
import { formatDate, t, UI_COPY } from "@/lib/i18n";
import type { NewsArticle } from "@/types/institutional";
import {
  PageHero,
  ReadingTimeBadge,
} from "@/components/shared/EditorialComponents";
import {
  EditorialImageReveal,
  Reveal,
} from "@/components/motion/MotionPrimitives";

export function NewsPageClient({
  articles: initialArticles,
}: {
  articles?: NewsArticle[];
} = {}) {
  const { locale, isRtl } = useLocale();
  const articles = initialArticles ?? getNewsArticles();
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="bg-white">
      <PageHero
        tone="paper"
        eyebrow={locale === "ar" ? "المركز الإعلامي الرسمي" : "Official Media & Press Desk"}
        title={
          locale === "ar"
            ? "الأخبار والبيانات الرسمية الموثقة"
            : "Verified News & Institutional Dispatches"
        }
        description={
          locale === "ar"
            ? "البيانات الرسمية الصادرة عن إدارة الإعلام والعلاقات العامة بجمعية أيادي بيضاء الخيرية حول البرامج والحملات الميدانية بولاية القضارف."
            : "Official statements and field dispatches issued by the Media & Public Relations Department of White Hands Charity Association in Gedaref State."
        }
      />

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {articles.map((article, idx) => (
              <Reveal key={article.id} delay={idx * 0.05}>
                <Link
                  href={`/news/${article.slug}`}
                  className="group block overflow-hidden rounded-2xl border border-[#094267]/14 bg-white p-6 transition-all hover:border-[#094267]/35 hover:shadow-[0_12px_30px_rgba(5,41,66,0.07)] sm:p-8"
                >
                  {article.image && (
                    <EditorialImageReveal className="mb-5 aspect-[16/8] w-full rounded-xl bg-[#052942]">
                      <div className="relative h-full w-full">
                        <Image
                          src={article.image}
                          alt={t(article.title, locale)}
                          fill
                          sizes="(max-width: 1024px) 100vw, 800px"
                          className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      </div>
                    </EditorialImageReveal>
                  )}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-[#eef5f9] px-3 py-1 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267]">
                        <FileCheck2 className="h-3.5 w-3.5 text-[#de8a10]" strokeWidth={1.75} />
                        <span>{t(article.category, locale)}</span>
                      </span>
                      <ReadingTimeBadge
                        texts={[t(article.title, locale), t(article.excerpt, locale), ...article.body[locale]]}
                        locale={locale}
                      />
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-[#64748b]">
                      <Calendar className="h-3.5 w-3.5 text-[#de8a10]" strokeWidth={1.75} />
                      <time dateTime={article.date} className="tabular-nums font-medium">
                        {formatDate(article.date, locale)}
                      </time>
                    </div>
                  </div>

                  <h2 className="mt-4 font-[family-name:var(--font-readex)] text-xl font-bold text-[#052942] transition-colors group-hover:text-[#094267] sm:text-2xl">
                    {t(article.title, locale)}
                  </h2>

                  <p className="font-editorial mt-3 text-base leading-relaxed text-[#334155] sm:text-lg">
                    {t(article.excerpt, locale)}
                  </p>

                  <div className="mt-6 flex items-center gap-2 border-t border-[#094267]/10 pt-4 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267]">
                    <span>{t(UI_COPY.common.readMore, locale)}</span>
                    <DirectionalArrow
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                      strokeWidth={1.75}
                    />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
