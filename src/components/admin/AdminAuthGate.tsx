"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, ArrowRight, Loader2, Lock, Mail, ShieldCheck } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

export function AdminAuthGate({ onSignedIn }: { onSignedIn: () => void }) {
  const configured = isSupabaseConfigured();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const supabase = createClient();
    if (!supabase) {
      setError("لم يتم ربط بيئة Supabase في ملف .env.local بعد.");
      return;
    }

    setLoading(true);
    try {
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError) {
        setError("بيانات الدخول غير صحيحة. يرجى التحقق من البريد الإلكتروني وكلمة المرور.");
        return;
      }

      onSignedIn();
    } catch {
      setError("تعذر الاتصال بخدمة المصادقة. يرجى التحقق من الاتصال بالإنترنت.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      dir="rtl"
      className="flex min-h-screen flex-col items-center justify-center bg-[#052942] px-4 py-12"
    >
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl">
        {/* Brand Header */}
        <div className="border-b border-[#e2e8f0] bg-[#f8fafc] px-7 py-6 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl border border-[#e2e8f0] bg-white p-1.5 shadow-sm">
            <Image
              src="/logo.png"
              alt="شعار جمعية أيادي بيضاء الخيرية"
              width={48}
              height={48}
              className="h-full w-full object-contain"
            />
          </div>
          <h1 className="mt-4 font-[family-name:var(--font-readex)] text-xl font-bold text-[#052942]">
            لوحة الإدارة التنفيذية
          </h1>
          <p className="mt-1 text-xs text-[#64748b]">
            جمعية أيادي بيضاء الخيرية — ولاية القضارف
          </p>
        </div>

        <div className="p-7">
          {!configured ? (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
              <div className="flex items-center gap-2 font-[family-name:var(--font-readex)] font-bold text-amber-900">
                <AlertTriangle className="h-4 w-4 shrink-0 text-[#de8a10]" />
                <span>إعداد Supabase مطلوب لتفعيل لوحة الإدارة</span>
              </div>
              <p className="mt-2">
                أضف قيم <code dir="ltr" className="rounded bg-white px-1 py-0.5">NEXT_PUBLIC_SUPABASE_URL</code> و{" "}
                <code dir="ltr" className="rounded bg-white px-1 py-0.5">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> في ملف{" "}
                <code dir="ltr" className="rounded bg-white px-1 py-0.5">.env.local</code> ثم أعد تشغيل الخادم، وأنشئ حساب المدير من لوحة Supabase Auth.
              </p>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label
                  htmlFor="admin-email"
                  className="block font-[family-name:var(--font-readex)] text-xs font-bold text-[#052942]"
                >
                  البريد الإلكتروني للمشرف
                </label>
                <div className="relative mt-1.5">
                  <Mail className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748b]" />
                  <input
                    id="admin-email"
                    type="email"
                    required
                    dir="ltr"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@whitehands.org"
                    className="w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] py-2.5 pe-3.5 ps-10 text-sm text-[#0f172a] focus:border-[#094267] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block font-[family-name:var(--font-readex)] text-xs font-bold text-[#052942]"
                >
                  كلمة المرور
                </label>
                <div className="relative mt-1.5">
                  <Lock className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748b]" />
                  <input
                    id="admin-password"
                    type="password"
                    required
                    dir="ltr"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] py-2.5 pe-3.5 ps-10 text-sm text-[#0f172a] focus:border-[#094267] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#094267] px-5 py-3 font-[family-name:var(--font-readex)] text-sm font-semibold text-white transition-colors hover:bg-[#052942] disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-[#de8a10]" />
                    <span>جاري التحقق من الجلسة...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="h-4 w-4 text-[#de8a10]" />
                    <span>تسجيل الدخول إلى لوحة الإدارة</span>
                  </>
                )}
              </button>
            </form>
          )}

          <div className="mt-6 flex items-center justify-between border-t border-[#e2e8f0] pt-4 text-xs text-[#64748b]">
            <span>الوصول مقتصر على الإدارة المعتمدة</span>
            <Link
              href="/"
              className="inline-flex items-center gap-1 font-[family-name:var(--font-readex)] font-semibold text-[#094267] hover:text-[#de8a10]"
            >
              <span>العودة للموقع</span>
              <ArrowRight className="h-3.5 w-3.5 rotate-180" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
