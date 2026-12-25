"use client";

import React from "react";
import Link from "next/link";
import { Home } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { t, UI_COPY } from "@/lib/i18n";

export default function NotFound() {
  const { locale } = useLocale();

  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-[#f8fafc] px-4 py-20">
      <div className="max-w-md text-center">
        <p dir="ltr" className="tabular-nums font-[family-name:var(--font-readex)] text-5xl font-bold text-[#de8a10]">
          404
        </p>
        <h1 className="mt-4 font-[family-name:var(--font-readex)] text-2xl font-bold text-[#052942]">
          {locale === "ar" ? "الصفحة المطلوبة غير متوفرة" : "Page Not Found"}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#64748b]">
          {locale === "ar"
            ? "لم نتمكن من العثور على الصفحة التي تبحث عنها. يمكنك العودة إلى الصفحة الرئيسية لاستعراض برامج ومشاريع الجمعية."
            : "We could not find the requested page. Return to the home page to explore our programs and field projects."}
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#094267] px-5 py-3 font-[family-name:var(--font-readex)] text-sm font-semibold text-white transition-colors hover:bg-[#052942]"
        >
          <Home className="h-4 w-4" strokeWidth={1.75} />
          <span>{t(UI_COPY.nav.home, locale)}</span>
        </Link>
      </div>
    </section>
  );
}
