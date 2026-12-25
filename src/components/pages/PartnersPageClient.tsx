"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Building2, Handshake, Landmark } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { getCooperationTracks, getPartners } from "@/lib/repository";
import { t } from "@/lib/i18n";
import type { PartnerRecord } from "@/types/institutional";
import { PageHero, SectionMarker } from "@/components/shared/EditorialComponents";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function PartnersPageClient({
  partners: initialPartners,
}: {
  partners?: PartnerRecord[];
} = {}) {
  const { locale, isRtl } = useLocale();
  const partners = initialPartners ?? getPartners();
  const tracks = getCooperationTracks();
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  const govPartner = partners.find((p) => p.isGovernment);
  const operationalPartners = partners.filter((p) => !p.isGovernment);

  return (
    <div className="bg-white">
      <PageHero
        tone="paper"
        eyebrow={locale === "ar" ? "سجل الشراكات والتنسيق المؤسسي" : "Partnerships & Coordination Registry"}
        title={
          locale === "ar"
            ? "شراكات ميدانية وتنسيق مؤسسي يضاعف الأثر"
            : "Verified Field Partnerships & Institutional Coordination"
        }
        description={
          locale === "ar"
            ? "نفّذت جمعية أيادي بيضاء الخيرية مشاريع إغاثية ومجتمعية مشتركة مع منظمات دولية ووطنية ومبادرات شبابية، إلى جانب التنسيق المباشر مع الجهات الرسمية وحكومة ولاية القضارف."
            : "White Hands Charity Association executes joint relief and community projects with international and national organizations and youth coalitions, alongside formal coordination with Gedaref State authorities."
        }
        aside={
          <div className="rounded-xl border border-[#094267]/14 bg-white px-5 py-4 shadow-sm">
            <div
              dir="ltr"
              className="tabular-nums font-[family-name:var(--font-readex)] text-3xl font-bold text-[#052942]"
            >
              {partners.length}
            </div>
            <p className="mt-1 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267]">
              {locale === "ar"
                ? "شركاء وجهات تنسيق رسمية موثقة"
                : "Verified Partners & State Records"}
            </p>
          </div>
        }
      />

      {/* 01: Official Government Coordination Callout */}
      {govPartner && (
        <section className="border-b border-[#094267]/12 bg-white py-12 lg:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionMarker
              number="01"
              label={locale === "ar" ? "التنسيق الرسمي مع الولاية" : "Official State Coordination"}
            />
            <div className="mt-5 grid grid-cols-1 items-center gap-6 rounded-2xl border border-[#094267]/16 bg-[#faf9f6] p-6 sm:p-8 lg:grid-cols-12">
              <div className="flex items-start gap-4 lg:col-span-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#052942] text-[#de8a10]">
                  <Landmark className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <div>
                  <span className="inline-block rounded-md bg-[#eef5f9] px-2.5 py-0.5 font-[family-name:var(--font-readex)] text-[11px] font-semibold text-[#094267]">
                    {t(govPartner.type, locale)}
                  </span>
                  <h2 className="mt-2 font-[family-name:var(--font-readex)] text-xl font-bold text-[#052942]">
                    {t(govPartner.name, locale)}
                  </h2>
                  <p dir="ltr" className="tabular-nums mt-1 text-xs font-semibold text-[#64748b]">
                    {govPartner.year}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#094267]/12 pt-4 lg:col-span-7 lg:border-s lg:border-t-0 lg:ps-8 lg:pt-0">
                <p className="font-[family-name:var(--font-readex)] text-xs font-semibold text-[#de8a10]">
                  {locale === "ar" ? "نطاق التنسيق والمشاركة الرسمية" : "Scope of Official Coordination"}
                </p>
                <p className="font-editorial mt-2 text-lg font-medium text-[#052942]">
                  {t(govPartner.scope, locale)}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#64748b]">
                  {t(govPartner.description, locale)}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 02: Implementing & Humanitarian Partners */}
      <section className="border-b border-[#094267]/12 bg-[#faf9f6] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <SectionMarker
              number="02"
              label={locale === "ar" ? "شركاء التنفيذ الميداني" : "Implementing Partners"}
            />
            <h2 className="mt-3 font-[family-name:var(--font-readex)] text-2xl font-bold text-[#052942] sm:text-3xl">
              {locale === "ar"
                ? "المنظمات الشريكة والمبادرات الإنسانية"
                : "Implementing NGOs & Humanitarian Initiatives"}
            </h2>
            <p className="mt-2 text-sm text-[#64748b]">
              {locale === "ar"
                ? "شراكات ميدانية فعلية في تنفيذ برامج الإغاثة الطارئة وتوفير المياه وحقائب الكرامة."
                : "Verified field partnerships executing emergency relief, safe water access, and Dignity Kit distributions."}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {operationalPartners.map((partner, index) => (
              <Reveal
                key={partner.id}
                delay={index * 0.05}
                className="flex flex-col justify-between rounded-2xl border border-[#094267]/14 bg-white p-6 transition-colors hover:border-[#094267]/35"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#eef5f9] text-[#094267]">
                        {partner.logoUrl ? (
                          <Image
                            src={partner.logoUrl}
                            alt={t(partner.name, locale)}
                            width={44}
                            height={44}
                            className="h-full w-full object-contain p-1"
                          />
                        ) : (
                          <Building2 className="h-5 w-5" strokeWidth={1.75} />
                        )}
                      </div>
                      <div>
                        <h3 className="font-[family-name:var(--font-readex)] text-base font-bold text-[#052942]">
                          {t(partner.name, locale)}
                        </h3>
                        <p className="text-xs font-medium text-[#094267]">
                          {t(partner.type, locale)}
                        </p>
                      </div>
                    </div>

                    <span
                      dir="ltr"
                      className="tabular-nums rounded-md border border-[#094267]/12 bg-[#faf9f6] px-2.5 py-1 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#334155]"
                    >
                      {partner.year}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#334155]">
                    {t(partner.description, locale)}
                  </p>
                </div>

                <div className="mt-5 rounded-xl border border-[#094267]/10 bg-[#faf9f6] p-3.5 text-xs">
                  <span className="font-[family-name:var(--font-readex)] font-semibold text-[#de8a10]">
                    {locale === "ar" ? "نطاق التعاون الموثق: " : "Documented Scope: "}
                  </span>
                  <span className="text-[#334155]">{t(partner.scope, locale)}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03: Cooperation Pathways CTA */}
      <section className="bg-white py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionMarker
                number="03"
                label={locale === "ar" ? "مسارات الشراكة الجديدة" : "Open Cooperation Pathways"}
              />
              <h2 className="mt-3 font-[family-name:var(--font-readex)] text-2xl font-bold text-[#052942]">
                {locale === "ar"
                  ? "مجالات الشراكة والتعاون المفتوحة"
                  : "Open Institutional Cooperation Pathways"}
              </h2>
              <p className="mt-2 text-sm text-[#64748b]">
                {locale === "ar"
                  ? "نرحب بالتعاون مع المنظمات الوطنية والدولية والقطاع الخاص والجهات المانحة."
                  : "We welcome partnerships with national and international NGOs, private sector firms, and donors."}
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#094267] px-5 py-3 font-[family-name:var(--font-readex)] text-xs font-semibold text-white transition-colors hover:bg-[#052942]"
            >
              <Handshake className="h-4 w-4 text-[#de8a10]" strokeWidth={1.75} />
              <span>{locale === "ar" ? "تقديم طلب شراكة" : "Propose a Partnership"}</span>
              <DirectionalArrow className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tracks.map((track) => (
              <div
                key={track.id}
                className="rounded-xl border border-[#094267]/12 bg-[#faf9f6] p-5"
              >
                <span
                  dir="ltr"
                  className="tabular-nums font-[family-name:var(--font-readex)] text-xs font-bold text-[#de8a10]"
                >
                  {track.index}
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-readex)] text-sm font-bold text-[#052942]">
                  {t(track.title, locale)}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#64748b]">
                  {t(track.description, locale)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
