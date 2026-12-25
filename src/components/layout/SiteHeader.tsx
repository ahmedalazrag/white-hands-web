"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Globe, HeartHandshake } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { ORGANIZATION_META } from "@/data/institutional-data";
import { t, UI_COPY } from "@/lib/i18n";

interface DropdownItem {
  href: string;
  labelKey: keyof typeof UI_COPY.nav;
  descAr: string;
  descEn: string;
}

interface NavGroup {
  id: string;
  labelKey: keyof typeof UI_COPY.nav;
  href?: string;
  items?: DropdownItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: "home",
    labelKey: "home",
    href: "/",
  },
  {
    id: "about",
    labelKey: "aboutGroup",
    items: [
      {
        href: "/about",
        labelKey: "about",
        descAr: "التأسيس، التسجيل الرسمي، الهيكل الإداري والمساءلة",
        descEn: "Founding, HAC registration, structure & accountability",
      },
      {
        href: "/partners",
        labelKey: "partners",
        descAr: "سجل الشراكات والتنسيق المؤسسي (6 جهات موثقة)",
        descEn: "Verified partners & institutional coordination (6 records)",
      },
    ],
  },
  {
    id: "work",
    labelKey: "workGroup",
    items: [
      {
        href: "/programs",
        labelKey: "programs",
        descAr: "القطاعات الإنسانية والتنموية الأربعة",
        descEn: "Our four core humanitarian & development sectors",
      },
      {
        href: "/projects",
        labelKey: "projects",
        descAr: "سجل 14 مشروعاً وبرنامجاً ميدانياً موثقاً",
        descEn: "Registry of 14 verified field projects & programs",
      },
    ],
  },
  {
    id: "impact",
    labelKey: "impact",
    href: "/impact",
  },
  {
    id: "media",
    labelKey: "mediaGroup",
    items: [
      {
        href: "/news",
        labelKey: "news",
        descAr: "البيانات الرسمية والتحديثات الميدانية الموثقة",
        descEn: "Official press dispatches & field updates",
      },
      {
        href: "/gallery",
        labelKey: "gallery",
        descAr: "توثيق ميداني ملتزم بصون كرامة المستفيدين",
        descEn: "Safeguarding-compliant field photo archive",
      },
    ],
  },
  {
    id: "contact",
    labelKey: "contactGroup",
    items: [
      {
        href: "/contact",
        labelKey: "contact",
        descAr: "القنوات الرسمية، الشراكات وآلية الملاحظات",
        descEn: "Official channels, partnerships & feedback desk",
      },
      {
        href: "/volunteer",
        labelKey: "volunteer",
        descAr: "مسارات التطوع الأربعة واستمارة الانضمام",
        descEn: "Four volunteer tracks & application form",
      },
    ],
  },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, toggleLocale } = useLocale();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const isGroupActive = (group: NavGroup) => {
    if (group.href) {
      return group.href === "/" ? pathname === "/" : pathname.startsWith(group.href);
    }
    return group.items?.some((item) => pathname.startsWith(item.href)) ?? false;
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
        scrolled
          ? "border-[#e2e8f0] bg-white/95 backdrop-blur-md shadow-[0_1px_12px_rgba(5,41,66,0.06)]"
          : "border-[#e2e8f0]/80 bg-white"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-[76px] lg:px-8">
        {/* Brand Identity */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5 focus-visible:rounded-lg"
        >
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#e2e8f0] bg-white p-0.5 lg:h-11 lg:w-11">
            <Image
              src={ORGANIZATION_META.logoUrl}
              alt={t(ORGANIZATION_META.name, locale)}
              width={44}
              height={44}
              priority
              className="h-full w-full rounded-full object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-[family-name:var(--font-readex)] text-sm font-bold leading-tight text-[#052942] whitespace-nowrap sm:text-[15px]">
              {t(ORGANIZATION_META.name, locale)}
            </span>
            <span className="hidden text-[11px] font-medium text-[#64748b] whitespace-nowrap sm:block">
              {locale === "ar" ? "ولاية القضارف — منذ 2018" : "Gedaref State — Since 2018"}
            </span>
          </div>
        </Link>

        {/* Single-Row Desktop Navigation */}
        <nav
          aria-label={locale === "ar" ? "التنقل الرئيسي" : "Main navigation"}
          className="hidden items-center gap-0.5 lg:flex"
        >
          {NAV_GROUPS.map((group) => {
            const active = isGroupActive(group);
            if (group.href) {
              return (
                <Link
                  key={group.id}
                  href={group.href}
                  className={`whitespace-nowrap rounded-lg px-3 py-2 font-[family-name:var(--font-readex)] text-[13.5px] font-semibold transition-colors ${
                    active
                      ? "bg-[#eef5f9] text-[#094267]"
                      : "text-[#334155] hover:bg-[#f8fafc] hover:text-[#094267]"
                  }`}
                >
                  {t(UI_COPY.nav[group.labelKey], locale)}
                </Link>
              );
            }

            const isOpen = openMenu === group.id;
            return (
              <div
                key={group.id}
                className="relative"
                onMouseEnter={() => setOpenMenu(group.id)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenMenu(isOpen ? null : group.id)}
                  className={`flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 font-[family-name:var(--font-readex)] text-[13.5px] font-semibold transition-colors ${
                    active || isOpen
                      ? "bg-[#eef5f9] text-[#094267]"
                      : "text-[#334155] hover:bg-[#f8fafc] hover:text-[#094267]"
                  }`}
                >
                  <span>{t(UI_COPY.nav[group.labelKey], locale)}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#094267]" : "text-[#64748b]"
                    }`}
                    strokeWidth={1.75}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && group.items && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute start-0 top-full z-50 w-72 pt-2"
                    >
                      <div className="overflow-hidden rounded-xl border border-[#e2e8f0] bg-white p-1.5 shadow-[0_14px_34px_rgba(5,41,66,0.12)]">
                        {group.items.map((item) => {
                          const itemActive = pathname.startsWith(item.href);
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setOpenMenu(null)}
                              className={`block rounded-lg px-3.5 py-2.5 transition-colors ${
                                itemActive
                                  ? "bg-[#eef5f9] text-[#094267]"
                                  : "text-[#0f172a] hover:bg-[#f8fafc]"
                              }`}
                            >
                              <div className="font-[family-name:var(--font-readex)] text-[13.5px] font-semibold text-[#052942]">
                                {t(UI_COPY.nav[item.labelKey], locale)}
                              </div>
                              <div className="mt-0.5 text-xs leading-relaxed text-[#64748b]">
                                {locale === "ar" ? item.descAr : item.descEn}
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* End Actions: Language Toggle + Single Pulsing Support CTA (Desktop) */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={t(UI_COPY.nav.switchLangLabel, locale)}
            className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267] transition-colors hover:border-[#094267]/30 hover:bg-[#eef5f9]"
          >
            <Globe className="h-3.5 w-3.5 text-[#094267]" strokeWidth={1.75} />
            <span>{t(UI_COPY.nav.switchLang, locale)}</span>
          </button>

          <Link
            href="/support"
            className="cta-pulse hidden h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-[#de8a10] px-4 font-[family-name:var(--font-readex)] text-[13.5px] font-semibold text-white shadow-sm transition-colors hover:bg-[#c47608] lg:inline-flex"
          >
            <HeartHandshake className="h-4 w-4" strokeWidth={1.75} />
            <span>{t(UI_COPY.nav.support, locale)}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
