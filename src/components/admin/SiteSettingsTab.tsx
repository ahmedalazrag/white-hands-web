"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Loader2, Plus, RefreshCw, Save, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useToast } from "@/context/ToastContext";
import { getDefaultSiteSettings } from "@/lib/repository";
import type { ImpactMetric } from "@/types/institutional";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { revalidatePublicSite } from "@/components/admin/admin-utils";

interface SettingsFormState {
  hero_badge_ar: string;
  hero_badge_en: string;
  hero_title_ar: string;
  hero_title_en: string;
  hero_subtitle_ar: string;
  hero_subtitle_en: string;
  hero_caption_ar: string;
  hero_caption_en: string;
  hero_image_url: string;
  intro_eyebrow_ar: string;
  intro_eyebrow_en: string;
  intro_title_ar: string;
  intro_title_en: string;
  intro_lead_ar: string;
  intro_lead_en: string;
  intro_body_ar: string;
  intro_body_en: string;
  vision_ar: string;
  vision_en: string;
  mission_ar: string;
  mission_en: string;
  profile_pdf_url: string;
  stats: ImpactMetric[];
}

function buildDefaults(): SettingsFormState {
  const d = getDefaultSiteSettings();
  return {
    hero_badge_ar: d.hero.locationBadge.ar,
    hero_badge_en: d.hero.locationBadge.en,
    hero_title_ar: d.hero.title.ar,
    hero_title_en: d.hero.title.en,
    hero_subtitle_ar: d.hero.subtitle.ar,
    hero_subtitle_en: d.hero.subtitle.en,
    hero_caption_ar: d.hero.photoCaption.ar,
    hero_caption_en: d.hero.photoCaption.en,
    hero_image_url: d.hero.imageUrl,
    intro_eyebrow_ar: d.intro.eyebrow.ar,
    intro_eyebrow_en: d.intro.eyebrow.en,
    intro_title_ar: d.intro.title.ar,
    intro_title_en: d.intro.title.en,
    intro_lead_ar: d.intro.lead.ar,
    intro_lead_en: d.intro.lead.en,
    intro_body_ar: d.intro.body.ar,
    intro_body_en: d.intro.body.en,
    vision_ar: d.intro.vision.ar,
    vision_en: d.intro.vision.en,
    mission_ar: d.intro.mission.ar,
    mission_en: d.intro.mission.en,
    profile_pdf_url: d.profilePdfUrl,
    stats: d.stats,
  };
}

export function SiteSettingsTab() {
  const { showToast } = useToast();
  const [form, setForm] = useState<SettingsFormState>(buildDefaults);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadSettings = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    if (!supabase) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("site_settings")
      .select("*")
      .eq("id", "main")
      .maybeSingle();

    if (!error && data) {
      const def = buildDefaults();
      setForm({
        hero_badge_ar: data.hero_badge_ar ?? def.hero_badge_ar,
        hero_badge_en: data.hero_badge_en ?? def.hero_badge_en,
        hero_title_ar: data.hero_title_ar ?? def.hero_title_ar,
        hero_title_en: data.hero_title_en ?? def.hero_title_en,
        hero_subtitle_ar: data.hero_subtitle_ar ?? def.hero_subtitle_ar,
        hero_subtitle_en: data.hero_subtitle_en ?? def.hero_subtitle_en,
        hero_caption_ar: data.hero_caption_ar ?? def.hero_caption_ar,
        hero_caption_en: data.hero_caption_en ?? def.hero_caption_en,
        hero_image_url: data.hero_image_url ?? def.hero_image_url,
        intro_eyebrow_ar: data.intro_eyebrow_ar ?? def.intro_eyebrow_ar,
        intro_eyebrow_en: data.intro_eyebrow_en ?? def.intro_eyebrow_en,
        intro_title_ar: data.intro_title_ar ?? def.intro_title_ar,
        intro_title_en: data.intro_title_en ?? def.intro_title_en,
        intro_lead_ar: data.intro_lead_ar ?? def.intro_lead_ar,
        intro_lead_en: data.intro_lead_en ?? def.intro_lead_en,
        intro_body_ar: data.intro_body_ar ?? def.intro_body_ar,
        intro_body_en: data.intro_body_en ?? def.intro_body_en,
        vision_ar: data.vision_ar ?? def.vision_ar,
        vision_en: data.vision_en ?? def.vision_en,
        mission_ar: data.mission_ar ?? def.mission_ar,
        mission_en: data.mission_en ?? def.mission_en,
        profile_pdf_url: data.profile_pdf_url ?? def.profile_pdf_url,
        stats:
          Array.isArray(data.stats) && data.stats.length > 0
            ? (data.stats as ImpactMetric[])
            : def.stats,
      });
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  const handleStatChange = (
    index: number,
    updater: (stat: ImpactMetric) => ImpactMetric
  ) => {
    setForm((prev) => ({
      ...prev,
      stats: prev.stats.map((s, idx) => (idx === index ? updater(s) : s)),
    }));
  };

  const addStat = () => {
    setForm((prev) => ({
      ...prev,
      stats: [
        ...prev.stats,
        {
          id: `stat-${Date.now()}`,
          value: "0",
          numericValue: 0,
          suffix: "+",
          label: { ar: "مؤشر جديد", en: "New Metric" },
          detail: { ar: "", en: "" },
        },
      ],
    }));
  };

  const removeStat = (index: number) => {
    setForm((prev) => ({
      ...prev,
      stats: prev.stats.filter((_, idx) => idx !== index),
    }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) return;

    setSaving(true);
    try {
      const normalizedStats = form.stats.map((s) => ({
        ...s,
        numericValue: Number(s.numericValue) || 0,
        value: `${Number(s.numericValue || 0).toLocaleString("en-US")}${s.suffix || ""}`,
      }));

      const { error } = await supabase.from("site_settings").upsert({
        id: "main",
        ...form,
        stats: normalizedStats,
      });

      if (error) {
        showToast("تعذر حفظ الإعدادات", { description: error.message });
        return;
      }

      await revalidatePublicSite(["/", "/about", "/impact", "/support"]);
      showToast("تم حفظ الواجهة والإحصائيات وتحديث الموقع العام فوراً");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-sm text-[#64748b]">
        <Loader2 className="me-2 h-5 w-5 animate-spin text-[#de8a10]" />
        <span>جاري تحميل إعدادات الواجهة...</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-[family-name:var(--font-readex)] text-xl font-bold text-[#052942]">
            الواجهة الرئيسية والإحصائيات الموثقة
          </h2>
          <p className="mt-1 text-xs text-[#64748b]">
            تحديث نصوص وصورة الواجهة الرئيسية، التعريف المؤسسي، وأرقام الأثر المعروضة للزوار.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadSettings}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#334155] hover:border-[#094267]/40"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>تحديث</span>
          </button>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg bg-[#094267] px-5 py-2.5 font-[family-name:var(--font-readex)] text-xs font-semibold text-white hover:bg-[#052942] disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin text-[#de8a10]" />
            ) : (
              <Save className="h-4 w-4 text-[#de8a10]" />
            )}
            <span>حفظ ونشر التعديلات</span>
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="rounded-2xl border border-[#e2e8f0] bg-white p-6">
        <h3 className="font-[family-name:var(--font-readex)] text-base font-bold text-[#052942]">
          القسم الرئيسي (Hero) وصورة الواجهة
        </h3>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ImageUploader
              folder="hero"
              value={form.hero_image_url}
              onChange={(url) =>
                setForm((prev) => ({ ...prev, hero_image_url: url || "/media/hero.jpg" }))
              }
              label="صورة الواجهة الرئيسية"
              aspectHint="نسبة مقترحة 4:5 أو 16:9"
            />
            <div className="mt-4">
              <label className="block font-[family-name:var(--font-readex)] text-xs font-bold text-[#052942]">
                رابط الملف التعريفي المؤسسي (PDF)
              </label>
              <input
                type="text"
                dir="ltr"
                value={form.profile_pdf_url}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, profile_pdf_url: e.target.value }))
                }
                className="mt-1.5 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs text-[#0f172a] focus:border-[#094267] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-[#052942]">شارة الموقع (عربي)</label>
                <input
                  type="text"
                  value={form.hero_badge_ar}
                  onChange={(e) => setForm({ ...form, hero_badge_ar: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm focus:border-[#094267] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#052942]">Location Badge (EN)</label>
                <input
                  type="text"
                  dir="ltr"
                  value={form.hero_badge_en}
                  onChange={(e) => setForm({ ...form, hero_badge_en: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm focus:border-[#094267] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-[#052942]">العنوان الرئيسي (عربي)</label>
                <input
                  type="text"
                  value={form.hero_title_ar}
                  onChange={(e) => setForm({ ...form, hero_title_ar: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm focus:border-[#094267] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#052942]">Hero Title (EN)</label>
                <input
                  type="text"
                  dir="ltr"
                  value={form.hero_title_en}
                  onChange={(e) => setForm({ ...form, hero_title_en: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm focus:border-[#094267] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-[#052942]">الوصف التعريفي (عربي)</label>
                <textarea
                  rows={3}
                  value={form.hero_subtitle_ar}
                  onChange={(e) => setForm({ ...form, hero_subtitle_ar: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm focus:border-[#094267] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#052942]">Hero Subtitle (EN)</label>
                <textarea
                  rows={3}
                  dir="ltr"
                  value={form.hero_subtitle_en}
                  onChange={(e) => setForm({ ...form, hero_subtitle_en: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm focus:border-[#094267] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-[#052942]">تعليق الصورة الميدانية (عربي)</label>
                <input
                  type="text"
                  value={form.hero_caption_ar}
                  onChange={(e) => setForm({ ...form, hero_caption_ar: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs focus:border-[#094267] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#052942]">Photo Caption (EN)</label>
                <input
                  type="text"
                  dir="ltr"
                  value={form.hero_caption_en}
                  onChange={(e) => setForm({ ...form, hero_caption_en: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs focus:border-[#094267] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Intro, Vision & Mission */}
      <div className="rounded-2xl border border-[#e2e8f0] bg-white p-6">
        <h3 className="font-[family-name:var(--font-readex)] text-base font-bold text-[#052942]">
          الهوية المؤسسية والرؤية والرسالة
        </h3>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-[#052942]">عنوان المقدمة (عربي)</label>
            <input
              type="text"
              value={form.intro_title_ar}
              onChange={(e) => setForm({ ...form, intro_title_ar: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm focus:border-[#094267] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#052942]">Intro Title (EN)</label>
            <input
              type="text"
              dir="ltr"
              value={form.intro_title_en}
              onChange={(e) => setForm({ ...form, intro_title_en: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm focus:border-[#094267] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#052942]">الفقرة الافتتاحية (عربي)</label>
            <textarea
              rows={3}
              value={form.intro_lead_ar}
              onChange={(e) => setForm({ ...form, intro_lead_ar: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm focus:border-[#094267] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#052942]">Intro Lead (EN)</label>
            <textarea
              rows={3}
              dir="ltr"
              value={form.intro_lead_en}
              onChange={(e) => setForm({ ...form, intro_lead_en: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm focus:border-[#094267] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#052942]">الرؤية (عربي)</label>
            <textarea
              rows={2}
              value={form.vision_ar}
              onChange={(e) => setForm({ ...form, vision_ar: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm focus:border-[#094267] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#052942]">Vision (EN)</label>
            <textarea
              rows={2}
              dir="ltr"
              value={form.vision_en}
              onChange={(e) => setForm({ ...form, vision_en: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm focus:border-[#094267] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#052942]">الرسالة (عربي)</label>
            <textarea
              rows={2}
              value={form.mission_ar}
              onChange={(e) => setForm({ ...form, mission_ar: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm focus:border-[#094267] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#052942]">Mission (EN)</label>
            <textarea
              rows={2}
              dir="ltr"
              value={form.mission_en}
              onChange={(e) => setForm({ ...form, mission_en: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm focus:border-[#094267] focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Impact Stats */}
      <div className="rounded-2xl border border-[#e2e8f0] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-[family-name:var(--font-readex)] text-base font-bold text-[#052942]">
              الإحصائيات ومؤشرات الأثر الموثقة
            </h3>
            <p className="text-xs text-[#64748b]">
              تظهر في شريط الأثر أسفل الواجهة الرئيسية وفي صفحة الأثر والتقارير.
            </p>
          </div>
          <button
            type="button"
            onClick={addStat}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#094267]/25 bg-[#eef5f9] px-3 py-1.5 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267] hover:bg-[#094267] hover:text-white"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>إضافة مؤشر</span>
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {form.stats.map((stat, idx) => (
            <div
              key={stat.id || idx}
              className="space-y-3 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-[family-name:var(--font-readex)] text-xs font-bold text-[#094267]">
                  مؤشر #{idx + 1}
                </span>
                {form.stats.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeStat(idx)}
                    className="rounded p-1 text-red-600 hover:bg-red-50"
                    title="حذف المؤشر"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#334155]">القيمة الرقمية</label>
                  <input
                    type="number"
                    dir="ltr"
                    value={stat.numericValue}
                    onChange={(e) =>
                      handleStatChange(idx, (s) => ({
                        ...s,
                        numericValue: Number(e.target.value) || 0,
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-white px-2.5 py-1.5 text-sm font-bold text-[#052942]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#334155]">اللاحقة (+ أو %)</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={stat.suffix}
                    onChange={(e) =>
                      handleStatChange(idx, (s) => ({ ...s, suffix: e.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-white px-2.5 py-1.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="التسمية (عربي)"
                  value={stat.label.ar}
                  onChange={(e) =>
                    handleStatChange(idx, (s) => ({
                      ...s,
                      label: { ...s.label, ar: e.target.value },
                    }))
                  }
                  className="rounded-lg border border-[#e2e8f0] bg-white px-2.5 py-1.5 text-xs"
                />
                <input
                  type="text"
                  dir="ltr"
                  placeholder="Label (EN)"
                  value={stat.label.en}
                  onChange={(e) =>
                    handleStatChange(idx, (s) => ({
                      ...s,
                      label: { ...s.label, en: e.target.value },
                    }))
                  }
                  className="rounded-lg border border-[#e2e8f0] bg-white px-2.5 py-1.5 text-xs"
                />
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="تفصيل مختصر (عربي)"
                  value={stat.detail.ar}
                  onChange={(e) =>
                    handleStatChange(idx, (s) => ({
                      ...s,
                      detail: { ...s.detail, ar: e.target.value },
                    }))
                  }
                  className="rounded-lg border border-[#e2e8f0] bg-white px-2.5 py-1.5 text-xs"
                />
                <input
                  type="text"
                  dir="ltr"
                  placeholder="Short detail (EN)"
                  value={stat.detail.en}
                  onChange={(e) =>
                    handleStatChange(idx, (s) => ({
                      ...s,
                      detail: { ...s.detail, en: e.target.value },
                    }))
                  }
                  className="rounded-lg border border-[#e2e8f0] bg-white px-2.5 py-1.5 text-xs"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
