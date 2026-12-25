"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  BookOpenText,
  Building2,
  Download,
  FolderKanban,
  Globe,
  Handshake,
  HeartHandshake,
  Home,
  Image as ImageIcon,
  Layers,
  Mail,
  MoreHorizontal,
  Users,
  X,
} from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { ORGANIZATION_META } from "@/data/institutional-data";
import { t, UI_COPY } from "@/lib/i18n";

const PRIMARY_TABS = [
  { href: "/", labelKey: "home" as const, icon: Home },
  { href: "/projects", labelKey: "projects" as const, icon: FolderKanban },
  { href: "/impact", labelKey: "impact" as const, icon: BarChart3 },
  { href: "/support", labelKey: "support" as const, icon: HeartHandshake, accent: true },
];

const MORE_LINKS = [
  { href: "/about", labelKey: "about" as const, icon: Building2 },
  { href: "/partners", labelKey: "partners" as const, icon: Handshake },
  { href: "/programs", labelKey: "programs" as const, icon: Layers },
  { href: "/news", labelKey: "news" as const, icon: BookOpenText },
  { href: "/gallery", labelKey: "gallery" as const, icon: ImageIcon },
  { href: "/contact", labelKey: "contact" as const, icon: Mail },
  { href: "/volunteer", labelKey: "volunteer" as const, icon: Users },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const { locale, toggleLocale } = useLocale();
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    setSheetOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (sheetOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [sheetOpen]);

  const isMoreActive = MORE_LINKS.some((item) => pathname.startsWith(item.href));

  return (
    <>
      {/* Fixed Mobile Bottom Tab Bar (<= 1024px) */}
      <nav
        aria-label={locale === "ar" ? "شريط التنقل السفلي" : "Mobile bottom navigation"}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#e2e8f0] bg-white/95 backdrop-blur-md lg:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="mx-auto grid h-16 max-w-lg grid-cols-5 items-center px-1">
          {PRIMARY_TABS.map((tab) => {
            const Icon = tab.icon;
            const active =
              tab.href === "/" ? pathname === "/" : pathname.startsWith(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`flex flex-col items-center justify-center gap-1 rounded-lg py-1.5 transition-colors ${
                  tab.accent
                    ? active
                      ? "text-[#c47608]"
                      : "text-[#de8a10]"
                    : active
                      ? "text-[#094267]"
                      : "text-[#64748b]"
                }`}
              >
                <span
                  className={`flex h-7 w-11 items-center justify-center rounded-full transition-colors ${
                    tab.accent
                      ? "bg-[#fef5e7]"
                      : active
                        ? "bg-[#eef5f9]"
                        : "bg-transparent"
                  }`}
                >
                  <Icon className="h-[19px] w-[19px]" strokeWidth={1.75} />
                </span>
                <span className="font-[family-name:var(--font-readex)] text-[10.5px] font-semibold leading-none">
                  {t(UI_COPY.nav[tab.labelKey], locale)}
                </span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            aria-expanded={sheetOpen}
            className={`flex flex-col items-center justify-center gap-1 rounded-lg py-1.5 transition-colors ${
              isMoreActive || sheetOpen ? "text-[#094267]" : "text-[#64748b]"
            }`}
          >
            <span
              className={`flex h-7 w-11 items-center justify-center rounded-full transition-colors ${
                isMoreActive || sheetOpen ? "bg-[#eef5f9]" : "bg-transparent"
              }`}
            >
              <MoreHorizontal className="h-[19px] w-[19px]" strokeWidth={1.75} />
            </span>
            <span className="font-[family-name:var(--font-readex)] text-[10.5px] font-semibold leading-none">
              {t(UI_COPY.nav.more, locale)}
            </span>
          </button>
        </div>
      </nav>

      {/* Swipeable "More" Bottom Sheet */}
      <AnimatePresence>
        {sheetOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSheetOpen(false)}
              className="absolute inset-0 bg-[#052942]/55 backdrop-blur-[2px]"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={t(UI_COPY.nav.more, locale)}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.35 }}
              onDragEnd={(_, info) => {
                if (info.offset.y > 90 || info.velocity.y > 400) {
                  setSheetOpen(false);
                }
              }}
              className="absolute inset-x-0 bottom-0 max-h-[84vh] overflow-y-auto rounded-t-2xl border-t border-[#e2e8f0] bg-white px-5 pb-8 pt-3 shadow-2xl"
            >
              {/* Drag Handle */}
              <div className="mx-auto mb-4 h-1.5 w-11 rounded-full bg-[#cbd5e1]" />

              <div className="mb-4 flex items-center justify-between border-b border-[#e2e8f0] pb-3">
                <div>
                  <p className="font-[family-name:var(--font-readex)] text-base font-bold text-[#052942]">
                    {t(ORGANIZATION_META.name, locale)}
                  </p>
                  <p className="text-xs text-[#64748b]">
                    {t(ORGANIZATION_META.registrationShort, locale)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  aria-label={t(UI_COPY.nav.closeMenu, locale)}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#e2e8f0] text-[#334155]"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {MORE_LINKS.map((item) => {
                  const Icon = item.icon;
                  const active = pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setSheetOpen(false)}
                      className={`flex items-center gap-3 rounded-xl border px-4 py-3 font-[family-name:var(--font-readex)] text-sm font-semibold transition-colors ${
                        active
                          ? "border-[#094267]/20 bg-[#eef5f9] text-[#094267]"
                          : "border-[#e2e8f0] bg-white text-[#0f172a] hover:bg-[#f8fafc]"
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          active ? "text-[#094267]" : "text-[#64748b]"
                        }`}
                        strokeWidth={1.75}
                      />
                      <span>{t(UI_COPY.nav[item.labelKey], locale)}</span>
                    </Link>
                  );
                })}
              </div>

              {/* Quick Actions in Sheet */}
              <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-[#e2e8f0] pt-4 sm:grid-cols-2">
                <a
                  href={ORGANIZATION_META.profilePdfUrl}
                  download
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#094267]/20 bg-[#eef5f9] px-4 py-3 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267]"
                >
                  <Download className="h-4 w-4" strokeWidth={1.75} />
                  <span>{t(UI_COPY.common.downloadProfile, locale)}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    toggleLocale();
                    setSheetOpen(false);
                  }}
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-4 py-3 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#052942]"
                >
                  <Globe className="h-4 w-4 text-[#094267]" strokeWidth={1.75} />
                  <span>{t(UI_COPY.nav.switchLangLabel, locale)}</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
