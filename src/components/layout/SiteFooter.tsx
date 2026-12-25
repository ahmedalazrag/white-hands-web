"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Download, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { ORGANIZATION_META } from "@/data/institutional-data";
import { t, UI_COPY } from "@/lib/i18n";

export function SiteFooter() {
  const { locale } = useLocale();

  return (
    <footer className="editorial-grain border-t border-[#094267]/15 bg-[#052942] pb-24 text-slate-200 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand & Institutional Summary */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-white p-0.5 ring-2 ring-white/20">
                <Image
                  src={ORGANIZATION_META.logoUrl}
                  alt={t(ORGANIZATION_META.name, locale)}
                  width={48}
                  height={48}
                  className="h-full w-full rounded-full object-contain"
                />
              </div>
              <div>
                <h2 className="font-[family-name:var(--font-readex)] text-base font-bold text-white">
                  {t(ORGANIZATION_META.name, locale)}
                </h2>
                <p className="text-xs text-slate-300">
                  {t(ORGANIZATION_META.registrationShort, locale)}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-300">
              {t(UI_COPY.footer.description, locale)}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={ORGANIZATION_META.profilePdfUrl}
                download
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 font-[family-name:var(--font-readex)] text-xs font-semibold text-white transition-colors hover:border-[#de8a10] hover:bg-white/10"
              >
                <Download className="h-4 w-4 text-[#de8a10]" strokeWidth={1.75} />
                <span>{t(UI_COPY.common.downloadProfile, locale)}</span>
              </a>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="font-[family-name:var(--font-readex)] text-xs font-bold text-[#de8a10]">
                {t(UI_COPY.footer.colOrganization, locale)}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/about" className="text-slate-300 transition-colors hover:text-white">
                    {t(UI_COPY.nav.about, locale)}
                  </Link>
                </li>
                <li>
                  <Link href="/partners" className="text-slate-300 transition-colors hover:text-white">
                    {t(UI_COPY.nav.partners, locale)}
                  </Link>
                </li>
                <li>
                  <Link href="/impact" className="text-slate-300 transition-colors hover:text-white">
                    {t(UI_COPY.nav.impact, locale)}
                  </Link>
                </li>
                <li>
                  <Link href="/gallery" className="text-slate-300 transition-colors hover:text-white">
                    {t(UI_COPY.nav.gallery, locale)}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-[family-name:var(--font-readex)] text-xs font-bold text-[#de8a10]">
                {t(UI_COPY.footer.colWork, locale)}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/programs" className="text-slate-300 transition-colors hover:text-white">
                    {t(UI_COPY.nav.programs, locale)}
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="text-slate-300 transition-colors hover:text-white">
                    {t(UI_COPY.nav.projects, locale)}
                  </Link>
                </li>
                <li>
                  <Link href="/news" className="text-slate-300 transition-colors hover:text-white">
                    {t(UI_COPY.nav.news, locale)}
                  </Link>
                </li>
                <li>
                  <Link href="/volunteer" className="text-slate-300 transition-colors hover:text-white">
                    {t(UI_COPY.nav.volunteer, locale)}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-[family-name:var(--font-readex)] text-xs font-bold text-[#de8a10]">
                {t(UI_COPY.footer.colEngage, locale)}
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#de8a10]" strokeWidth={1.75} />
                  <span>{t(ORGANIZATION_META.location, locale)}</span>
                </li>
                <li>
                  <a
                    href="tel:+249126797775"
                    className="flex items-center gap-2.5 transition-colors hover:text-white"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#de8a10]" strokeWidth={1.75} />
                    <span dir="ltr" className="tabular-nums">
                      +249 126 797 775
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${ORGANIZATION_META.focalPoint.email}`}
                    className="flex items-center gap-2.5 break-all transition-colors hover:text-white"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#de8a10]" strokeWidth={1.75} />
                    <span dir="ltr" className="text-xs sm:text-sm">
                      {ORGANIZATION_META.focalPoint.email}
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Safeguarding & Copyright Bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-slate-300">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#de8a10]" strokeWidth={1.75} />
            <span>{t(UI_COPY.footer.safeguardingNote, locale)}</span>
          </div>
          <p>{t(UI_COPY.footer.rights, locale)}</p>
        </div>
      </div>
    </footer>
  );
}
