"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { User } from "@supabase/supabase-js";
import {
  Building2,
  ExternalLink,
  FolderKanban,
  Images,
  Inbox,
  Landmark,
  LayoutDashboard,
  Loader2,
  LogOut,
  Menu,
  Network,
  Newspaper,
  RefreshCw,
  X,
} from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { useToast } from "@/context/ToastContext";
import { AdminAuthGate } from "@/components/admin/AdminAuthGate";
import { SiteSettingsTab } from "@/components/admin/SiteSettingsTab";
import { GovernanceTab } from "@/components/admin/GovernanceTab";
import { ProjectsTab } from "@/components/admin/ProjectsTab";
import { NewsTab } from "@/components/admin/NewsTab";
import { GalleryTab } from "@/components/admin/GalleryTab";
import { PartnersTab } from "@/components/admin/PartnersTab";
import { ChannelsBanksTab } from "@/components/admin/ChannelsBanksTab";
import { SubmissionsCrmTab } from "@/components/admin/SubmissionsCrmTab";
import { revalidatePublicSite } from "@/components/admin/admin-utils";

type AdminTabId =
  | "submissions"
  | "settings"
  | "governance"
  | "projects"
  | "news"
  | "gallery"
  | "partners"
  | "channels_banks";

const TABS: Array<{
  id: AdminTabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "submissions", label: "صندوق الطلبات (CRM)", icon: Inbox },
  { id: "settings", label: "الواجهة والإحصائيات", icon: LayoutDashboard },
  { id: "governance", label: "الحوكمة والهيكل الإداري", icon: Network },
  { id: "projects", label: "المشاريع الميدانية", icon: FolderKanban },
  { id: "news", label: "الأخبار والقصص", icon: Newspaper },
  { id: "gallery", label: "معرض الصور", icon: Images },
  { id: "partners", label: "الشركاء", icon: Building2 },
  { id: "channels_banks", label: "قنوات التواصل والبنوك", icon: Landmark },
];

export function AdminDashboardClient() {
  const { showToast } = useToast();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTabId>("submissions");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [revalidating, setRevalidating] = useState(false);

  const checkSession = useCallback(async () => {
    if (!isSupabaseConfigured()) {
      setUser(null);
      setCheckingAuth(false);
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      setUser(null);
      setCheckingAuth(false);
      return;
    }

    const { data } = await supabase.auth.getUser();
    setUser(data.user ?? null);

    if (data.user) {
      const { count } = await supabase
        .from("submissions")
        .select("*", { count: "exact", head: true })
        .eq("status", "new");
      if (typeof count === "number") setUnreadCount(count);
    }

    setCheckingAuth(false);
  }, []);

  useEffect(() => {
    checkSession();

    const supabase = createClient();
    if (!supabase) return;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [checkSession]);

  const handleSignOut = async () => {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    showToast("تم تسجيل الخروج بنجاح");
  };

  const handleManualRevalidate = async () => {
    setRevalidating(true);
    const ok = await revalidatePublicSite();
    setRevalidating(false);
    if (ok) {
      showToast("تم تحديث ذاكرة الصفحات العامة فوراً");
    } else {
      showToast("تعذر تحديث الذاكرة المؤقتة");
    }
  };

  if (checkingAuth) {
    return (
      <div
        dir="rtl"
        className="flex min-h-screen flex-col items-center justify-center bg-[#052942] text-white"
      >
        <Loader2 className="h-8 w-8 animate-spin text-[#de8a10]" />
        <p className="mt-3 font-[family-name:var(--font-readex)] text-xs font-semibold text-slate-200">
          جاري التحقق من جلسة الإدارة...
        </p>
      </div>
    );
  }

  if (!user) {
    return <AdminAuthGate onSignedIn={checkSession} />;
  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#f8fafc] text-[#0f172a]">
      {/* Mobile Overlay */}
      {mobileNavOpen && (
        <div
          onClick={() => setMobileNavOpen(false)}
          className="fixed inset-0 z-40 bg-[#052942]/60 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Executive Sidebar */}
      <aside
        className={`fixed inset-y-0 start-0 z-50 flex w-72 flex-col bg-[#052942] text-white shadow-xl transition-transform duration-200 lg:translate-x-0 ${
          mobileNavOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Brand */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg bg-white p-1">
              <Image
                src="/logo.png"
                alt="شعار أيادي بيضاء"
                width={36}
                height={36}
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="font-[family-name:var(--font-readex)] text-sm font-bold text-white">
                إدارة أيادي بيضاء
              </p>
              <p className="text-[11px] text-slate-300">لوحة التحكم التنفيذية</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setMobileNavOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-start font-[family-name:var(--font-readex)] text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#094267] text-white shadow-sm ring-1 ring-white/15"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon
                    className={`h-4 w-4 ${active ? "text-[#de8a10]" : "text-slate-400"}`}
                  />
                  <span>{tab.label}</span>
                </span>
                {tab.id === "submissions" && unreadCount > 0 && (
                  <span className="tabular-nums rounded-full bg-[#de8a10] px-2 py-0.5 text-[10px] font-bold text-white">
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer Session Box */}
        <div className="border-t border-white/10 p-4">
          <div className="rounded-xl bg-white/5 px-3.5 py-2.5">
            <p className="text-[10px] font-semibold text-slate-400">الحساب النشط</p>
            <p dir="ltr" className="mt-0.5 truncate text-xs font-medium text-white">
              {user.email}
            </p>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 px-3 py-2 font-[family-name:var(--font-readex)] text-xs font-semibold text-slate-200 transition-colors hover:border-red-400/40 hover:bg-red-500/15 hover:text-white"
          >
            <LogOut className="h-4 w-4" />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="lg:ps-72">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-[#e2e8f0] bg-white/95 px-4 py-3.5 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="rounded-lg border border-[#e2e8f0] p-2 text-[#052942] lg:hidden"
              aria-label="فتح القائمة"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="font-[family-name:var(--font-readex)] text-sm font-bold text-[#052942]">
                {TABS.find((t) => t.id === activeTab)?.label}
              </p>
              <p className="hidden text-[11px] text-[#64748b] sm:block">
                جمعية أيادي بيضاء الخيرية — إدارة المحتوى والطلبات السحابية
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={revalidating}
              onClick={handleManualRevalidate}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267] transition-colors hover:border-[#094267]/35"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-[#de8a10] ${revalidating ? "animate-spin" : ""}`}
              />
              <span className="hidden sm:inline">تحديث الموقع العام</span>
            </button>

            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#094267] px-3.5 py-2 font-[family-name:var(--font-readex)] text-xs font-semibold text-white hover:bg-[#052942]"
            >
              <span>معاينة الموقع</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#de8a10]" />
            </Link>
          </div>
        </header>

        {/* Tab Workspace */}
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {activeTab === "submissions" && (
            <SubmissionsCrmTab onUnreadCountChange={setUnreadCount} />
          )}
          {activeTab === "settings" && <SiteSettingsTab />}
          {activeTab === "governance" && <GovernanceTab />}
          {activeTab === "projects" && <ProjectsTab />}
          {activeTab === "news" && <NewsTab />}
          {activeTab === "gallery" && <GalleryTab />}
          {activeTab === "partners" && <PartnersTab />}
          {activeTab === "channels_banks" && <ChannelsBanksTab />}
        </main>
      </div>
    </div>
  );
}
