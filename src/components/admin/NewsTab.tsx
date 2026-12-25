"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Calendar, Eye, EyeOff, Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useToast } from "@/context/ToastContext";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { revalidatePublicSite, slugify } from "@/components/admin/admin-utils";

interface DbNewsRow {
  id: string;
  slug: string;
  date: string;
  category_ar: string;
  category_en: string;
  title_ar: string;
  title_en: string;
  excerpt_ar: string;
  excerpt_en: string;
  body_ar: string;
  body_en: string;
  cover_image_url: string | null;
  is_published: boolean;
}

const EMPTY_NEWS: Omit<DbNewsRow, "id"> = {
  slug: "",
  date: new Date().toISOString().slice(0, 10),
  category_ar: "بيان رسمي موثق",
  category_en: "Verified Press Dispatch",
  title_ar: "",
  title_en: "",
  excerpt_ar: "",
  excerpt_en: "",
  body_ar: "",
  body_en: "",
  cover_image_url: null,
  is_published: true,
};

export function NewsTab() {
  const { showToast } = useToast();
  const [articles, setArticles] = useState<DbNewsRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<(Omit<DbNewsRow, "id"> & { id?: string }) | null>(null);
  const [saving, setSaving] = useState(false);

  const loadNews = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    if (!supabase) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("news")
      .select("*")
      .order("date", { ascending: false })
      .order("created_at", { ascending: false });

    if (error) {
      showToast("تعذر تحميل الأخبار", { description: error.message });
    } else if (data) {
      setArticles(data as DbNewsRow[]);
    }
    setLoading(false);
  }, [showToast]);

  useEffect(() => {
    loadNews();
  }, [loadNews]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const supabase = createClient();
    if (!supabase) return;

    setSaving(true);
    try {
      const slug = editing.slug.trim() || slugify(editing.title_en || editing.title_ar, "news");
      const payload = {
        slug,
        date: editing.date || new Date().toISOString().slice(0, 10),
        category_ar: editing.category_ar.trim(),
        category_en: editing.category_en.trim(),
        title_ar: editing.title_ar.trim(),
        title_en: editing.title_en.trim() || editing.title_ar.trim(),
        excerpt_ar: editing.excerpt_ar.trim(),
        excerpt_en: editing.excerpt_en.trim(),
        body_ar: editing.body_ar.trim(),
        body_en: editing.body_en.trim(),
        cover_image_url: editing.cover_image_url || null,
        is_published: editing.is_published,
      };

      const { error } = editing.id
        ? await supabase.from("news").update(payload).eq("id", editing.id)
        : await supabase.from("news").insert(payload);

      if (error) {
        showToast("تعذر حفظ الخبر", { description: error.message });
        return;
      }

      await revalidatePublicSite(["/", "/news", `/news/${slug}`]);
      showToast(editing.id ? "تم تحديث البيان الإخباري" : "تم نشر الخبر الجديد بنجاح");
      setEditing(null);
      await loadNews();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (article: DbNewsRow) => {
    if (!window.confirm(`حذف الخبر "${article.title_ar}" نهائياً؟`)) return;
    const supabase = createClient();
    if (!supabase) return;

    const { error } = await supabase.from("news").delete().eq("id", article.id);
    if (error) {
      showToast("تعذر حذف الخبر", { description: error.message });
      return;
    }
    await revalidatePublicSite(["/", "/news"]);
    showToast("تم حذف الخبر بنجاح");
    await loadNews();
  };

  const togglePublish = async (article: DbNewsRow) => {
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase
      .from("news")
      .update({ is_published: !article.is_published })
      .eq("id", article.id);
    if (!error) {
      await revalidatePublicSite(["/", "/news"]);
      setArticles((prev) =>
        prev.map((a) => (a.id === article.id ? { ...a, is_published: !a.is_published } : a))
      );
      showToast(article.is_published ? "تم إخفاء الخبر" : "تم نشر الخبر للجمهور");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-[family-name:var(--font-readex)] text-xl font-bold text-[#052942]">
            الأخبار والبيانات الرسمية ({articles.length})
          </h2>
          <p className="mt-1 text-xs text-[#64748b]">
            إصدار ونشر البيانات الإعلامية والقصص الميدانية باللغتين العربية والإنجليزية.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setEditing({ ...EMPTY_NEWS })}
          className="inline-flex items-center gap-2 rounded-lg bg-[#094267] px-4 py-2.5 font-[family-name:var(--font-readex)] text-xs font-semibold text-white hover:bg-[#052942]"
        >
          <Plus className="h-4 w-4 text-[#de8a10]" />
          <span>خبر / بيان جديد</span>
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16 text-sm text-[#64748b]">
          <Loader2 className="me-2 h-5 w-5 animate-spin text-[#de8a10]" />
          <span>جاري تحميل الأخبار...</span>
        </div>
      ) : (
        <div className="space-y-3.5">
          {articles.map((article) => (
            <div
              key={article.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-[#e2e8f0] bg-white p-5 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-4">
                {article.cover_image_url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={article.cover_image_url}
                    alt={article.title_ar}
                    className="h-16 w-24 shrink-0 rounded-lg border border-[#e2e8f0] object-cover"
                  />
                )}
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#64748b]">
                    <span className="rounded bg-[#eef5f9] px-2 py-0.5 font-bold text-[#094267]">
                      {article.category_ar}
                    </span>
                    <span className="inline-flex items-center gap-1" dir="ltr">
                      <Calendar className="h-3 w-3 text-[#de8a10]" />
                      {article.date}
                    </span>
                    {!article.is_published && (
                      <span className="rounded bg-slate-200 px-2 py-0.5 font-bold text-slate-700">
                        مسودة
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 font-[family-name:var(--font-readex)] text-sm font-bold text-[#052942]">
                    {article.title_ar}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-xs text-[#64748b]">{article.excerpt_ar}</p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => togglePublish(article)}
                  className="rounded-lg border border-[#e2e8f0] p-2 hover:bg-[#f8fafc]"
                  title={article.is_published ? "إخفاء" : "نشر"}
                >
                  {article.is_published ? (
                    <Eye className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <EyeOff className="h-4 w-4 text-slate-400" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setEditing({ ...article })}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-1.5 text-xs font-semibold text-[#094267] hover:bg-[#eef5f9]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>تعديل</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(article)}
                  className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-700 hover:bg-red-100"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#052942]/70 p-4 backdrop-blur-sm sm:py-8">
          <div className="w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#e2e8f0] bg-[#f8fafc] px-6 py-4">
              <h3 className="font-[family-name:var(--font-readex)] text-base font-bold text-[#052942]">
                {editing.id ? "تعديل الخبر / البيان" : "إنشاء خبر / بيان جديد"}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg p-1.5 text-[#64748b] hover:bg-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-5 p-6">
              <ImageUploader
                folder="news"
                value={editing.cover_image_url}
                onChange={(url) =>
                  setEditing((prev) => (prev ? { ...prev, cover_image_url: url || null } : null))
                }
                label="صورة الغلاف (اختياري)"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-bold text-[#052942]">التاريخ *</label>
                  <input
                    type="date"
                    required
                    dir="ltr"
                    value={editing.date}
                    onChange={(e) => setEditing({ ...editing, date: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#052942]">التصنيف (عربي)</label>
                  <input
                    type="text"
                    value={editing.category_ar}
                    onChange={(e) => setEditing({ ...editing, category_ar: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#052942]">Category (EN)</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={editing.category_en}
                    onChange={(e) => setEditing({ ...editing, category_en: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#052942]">العنوان (عربي) *</label>
                  <input
                    type="text"
                    required
                    value={editing.title_ar}
                    onChange={(e) => setEditing({ ...editing, title_ar: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#052942]">Title (EN) *</label>
                  <input
                    type="text"
                    required
                    dir="ltr"
                    value={editing.title_en}
                    onChange={(e) => setEditing({ ...editing, title_en: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#052942]">مقتطف موجز (عربي)</label>
                  <textarea
                    rows={2}
                    value={editing.excerpt_ar}
                    onChange={(e) => setEditing({ ...editing, excerpt_ar: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#052942]">Excerpt (EN)</label>
                  <textarea
                    rows={2}
                    dir="ltr"
                    value={editing.excerpt_en}
                    onChange={(e) => setEditing({ ...editing, excerpt_en: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#052942]">
                    نص الخبر الكامل (عربي — افصل الفقرات بسطر فارغ)
                  </label>
                  <textarea
                    rows={6}
                    required
                    value={editing.body_ar}
                    onChange={(e) => setEditing({ ...editing, body_ar: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#052942]">
                    Full Body (EN — separate paragraphs with a blank line)
                  </label>
                  <textarea
                    rows={6}
                    dir="ltr"
                    value={editing.body_en}
                    onChange={(e) => setEditing({ ...editing, body_en: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#e2e8f0] pt-4">
                <label className="inline-flex items-center gap-2 text-xs font-bold text-[#052942]">
                  <input
                    type="checkbox"
                    checked={editing.is_published}
                    onChange={(e) => setEditing({ ...editing, is_published: e.target.checked })}
                    className="h-4 w-4 accent-[#094267]"
                  />
                  <span>نشر البيان للجمهور فوراً</span>
                </label>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditing(null)}
                    className="rounded-lg border border-[#e2e8f0] px-4 py-2 text-xs font-semibold text-[#334155]"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#094267] px-5 py-2 font-[family-name:var(--font-readex)] text-xs font-semibold text-white hover:bg-[#052942] disabled:opacity-60"
                  >
                    {saving && <Loader2 className="h-4 w-4 animate-spin text-[#de8a10]" />}
                    <span>حفظ البيان</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
