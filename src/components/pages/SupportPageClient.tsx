"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Download,
  Landmark,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { useToast } from "@/context/ToastContext";
import {
  getBankAccounts,
  getCooperationTracks,
  getOrganizationMeta,
} from "@/lib/repository";
import { t, UI_COPY } from "@/lib/i18n";
import type { BankAccount } from "@/types/institutional";
import { PageHero, SectionMarker } from "@/components/shared/EditorialComponents";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function SupportPageClient({
  banks: initialBanks,
  profilePdfUrl: initialPdfUrl,
}: {
  banks?: BankAccount[];
  profilePdfUrl?: string;
} = {}) {
  const { locale, isRtl } = useLocale();
  const { showToast } = useToast();
  const org = getOrganizationMeta();
  const banks = initialBanks ?? getBankAccounts();
  const profilePdfUrl = initialPdfUrl ?? org.profilePdfUrl;
  const tracks = getCooperationTracks();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  const handleCopyAccount = async (id: string, accountNumber: string, bankName: string) => {
    try {
      await navigator.clipboard.writeText(accountNumber);
    } catch {
      // Fallback ignored; toast still confirms value
    }
    setCopiedId(id);
    showToast(t(UI_COPY.common.accountCopied, locale), {
      description: `${bankName} — ${accountNumber}`,
    });
    window.setTimeout(() => {
      setCopiedId((current) => (current === id ? null : current));
    }, 2600);
  };

  return (
    <div className="bg-white">
      <PageHero
        tone="navy"
        eyebrow={locale === "ar" ? "المساهمة المباشرة والشراكة المؤسسية" : "Direct Support & Institutional Funding"}
        title={
          locale === "ar"
            ? "ادعم استمرارية الإغاثة والبرامج التنموية في القضارف"
            : "Support Verified Humanitarian & Development Work in Gedaref"
        }
        description={
          locale === "ar"
            ? "تُدار جميع المساهمات عبر الإدارة المالية والمشتريات المباشرة من الموردين المعتمدين لتعظيم أثر كل مساهمة وإيصالها لمستحقيها بشفافية كاملة."
            : "Every contribution is governed by our Finance & Direct Procurement Department, minimizing overhead and directing resources transparently to verified households."
        }
        aside={
          <div className="rounded-xl border border-white/15 bg-white/5 p-5 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-[#de8a10]">
              <ShieldCheck className="h-5 w-5" strokeWidth={1.75} />
              <span className="font-[family-name:var(--font-readex)] text-xs font-semibold">
                {locale === "ar" ? "ضوابط الصرف الموثقة" : "Audited Financial Controls"}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-200">
              {locale === "ar"
                ? "استجلاب عروض أسعار متعددة، توثيق الفواتير، وتقارير إنجاز ختامية للشركاء."
                : "Competitive vendor quotations, documented invoices, and narrative-financial reporting."}
            </p>
          </div>
        }
      />

      {/* 01: Verified Sudanese Bank Accounts */}
      <section className="border-b border-[#094267]/12 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <SectionMarker
              number="01"
              label={
                locale === "ar"
                  ? "الحسابات المصرفية الرسمية المعتمدة"
                  : "Verified Sudanese Bank Accounts"
              }
            />
            <h2 className="mt-3 font-[family-name:var(--font-readex)] text-2xl font-bold text-[#052942] sm:text-3xl">
              {locale === "ar"
                ? "التحويل المصرفي المباشر داخل السودان"
                : "Direct Bank Transfers Across Official Accounts"}
            </h2>
            <p className="mt-2.5 text-sm text-[#64748b]">
              {locale === "ar"
                ? "انسخ رقم الحساب بنقرة واحدة، ثم أرسل إشعار التحويل عبر واتساب الجمعية لتأكيد الاستلام وتوجيه التبرع للمشروع المستهدف."
                : "Copy any verified account number in one click, then share your transfer receipt via our official WhatsApp desk for confirmation and allocation."}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {banks.map((bank, index) => {
              const isCopied = copiedId === bank.id;
              return (
                <Reveal
                  key={bank.id}
                  delay={index * 0.06}
                  className="flex flex-col justify-between rounded-2xl border border-[#094267]/14 bg-white p-6 shadow-sm transition-colors hover:border-[#094267]/35"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eef5f9] text-[#094267]">
                        <Landmark className="h-5 w-5" strokeWidth={1.75} />
                      </div>
                      <span className="rounded-md bg-[#fef5e7] px-2.5 py-1 font-[family-name:var(--font-readex)] text-xs font-bold text-[#c47608]">
                        {t(bank.channelBadge, locale)}
                      </span>
                    </div>

                    <h3 className="mt-5 font-[family-name:var(--font-readex)] text-lg font-bold text-[#052942]">
                      {t(bank.bankName, locale)}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#64748b]">
                      {t(bank.accountType, locale)}
                    </p>

                    {/* Account Number Box */}
                    <div className="mt-5 rounded-xl border border-[#094267]/12 bg-[#faf9f6] p-4">
                      <span className="block text-[11px] font-semibold text-[#64748b]">
                        {t(UI_COPY.common.accountNumber, locale)}
                      </span>
                      <div className="mt-1.5 flex items-center justify-between gap-2">
                        <span
                          dir="ltr"
                          className="tabular-nums font-[family-name:var(--font-readex)] text-2xl font-bold text-[#052942]"
                        >
                          {bank.accountNumber}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyAccount(
                              bank.id,
                              bank.accountNumber,
                              t(bank.bankName, locale)
                            )
                          }
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 font-[family-name:var(--font-readex)] text-xs font-semibold transition-colors ${
                            isCopied
                              ? "bg-emerald-600 text-white"
                              : "bg-[#094267] text-white hover:bg-[#052942]"
                          }`}
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5" strokeWidth={2} />
                              <span>{locale === "ar" ? "تم النسخ" : "Copied"}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                              <span>{locale === "ar" ? "نسخ" : "Copy"}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Account Holder Names */}
                    <div className="mt-4 space-y-1.5 text-xs">
                      <span className="block font-semibold text-[#64748b]">
                        {t(UI_COPY.common.accountHolder, locale)}
                      </span>
                      <p className="font-[family-name:var(--font-readex)] text-sm font-bold text-[#0f172a]">
                        {bank.holderName.ar}
                      </p>
                      <p dir="ltr" className="font-mono text-xs font-medium text-[#334155]">
                        {bank.holderName.en}
                      </p>
                      {(bank.iban || bank.swift) && (
                        <div className="mt-2 space-y-1 border-t border-[#094267]/10 pt-2 text-[11px] text-[#64748b]">
                          {bank.iban && (
                            <p dir="ltr" className="tabular-nums font-mono">
                              IBAN: {bank.iban}
                            </p>
                          )}
                          {bank.swift && (
                            <p dir="ltr" className="tabular-nums font-mono">
                              SWIFT: {bank.swift}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="mt-5 border-t border-[#094267]/10 pt-4 text-xs leading-relaxed text-[#64748b]">
                    {t(bank.note, locale)}
                  </p>
                </Reveal>
              );
            })}
          </div>

          {/* Receipt Confirmation Strip — Tactile Deep Navy */}
          <div className="editorial-grain mt-8 flex flex-col items-start justify-between gap-4 overflow-hidden rounded-2xl border border-[#094267]/20 bg-[#052942] p-6 text-white sm:flex-row sm:items-center sm:p-7">
            <div>
              <h3 className="font-[family-name:var(--font-readex)] text-base font-bold text-white">
                {locale === "ar"
                  ? "تأكيد إشعار التحويل وتوجيه التبرع"
                  : "Confirm Your Transfer Receipt & Allocation"}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-200">
                {locale === "ar"
                  ? "أرسل صورة إشعار التحويل البنكي مع اسم المشروع المستهدف عبر واتساب الجمعية الرسمي "
                  : "Share your transfer receipt along with your intended program sector via our official WhatsApp desk "}
                <span dir="ltr" className="tabular-nums font-semibold text-[#fef5e7]">
                  (+249 993 376 090)
                </span>
                .
              </p>
            </div>
            <a
              href="https://wa.me/249993376090"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#de8a10] px-5 py-3 font-[family-name:var(--font-readex)] text-xs font-semibold text-white transition-colors hover:bg-[#c47608]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
              <span>{t(UI_COPY.common.sendReceiptWhatsapp, locale)}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 02: Institutional Cooperation & In-Kind Support Tracks — Warm Paper */}
      <section className="bg-[#faf9f6] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <SectionMarker
                number="02"
                label={
                  locale === "ar"
                    ? "الدعم المؤسسي والعيني"
                    : "Institutional & In-Kind Support"
                }
              />
              <h2 className="mt-3 font-[family-name:var(--font-readex)] text-2xl font-bold text-[#052942]">
                {locale === "ar"
                  ? "أربعة مسارات للتعاون مع المنظمات والقطاع الخاص"
                  : "Four Cooperation Tracks for Donors & Private Sector"}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={profilePdfUrl}
                download
                className="inline-flex items-center gap-2 rounded-lg border border-[#094267]/15 bg-white px-4 py-2.5 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#052942] transition-colors hover:border-[#094267]/35"
              >
                <Download className="h-4 w-4 text-[#de8a10]" strokeWidth={1.75} />
                <span>{t(UI_COPY.common.downloadPdfShort, locale)}</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#de8a10] px-4 py-2.5 font-[family-name:var(--font-readex)] text-xs font-semibold text-white transition-colors hover:bg-[#c47608]"
              >
                <span>
                  {locale === "ar"
                    ? "تنسيق شراكة أو دعم عيني"
                    : "Coordinate Institutional Support"}
                </span>
                <DirectionalArrow className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {tracks.map((track) => (
              <div
                key={track.id}
                className="rounded-2xl border border-[#094267]/12 bg-white p-6"
              >
                <span
                  dir="ltr"
                  className="tabular-nums font-[family-name:var(--font-readex)] text-xs font-bold text-[#de8a10]"
                >
                  {track.index}
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-readex)] text-base font-bold text-[#052942]">
                  {t(track.title, locale)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#334155]">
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
