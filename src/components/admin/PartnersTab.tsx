"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Building2, Landmark, Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useToast } from "@/context/ToastContext";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { revalidatePublicSite } from "@/components/admin/admin-utils";

interface DbPartnerRow {
  id: string;
  name_ar: string;
  name_en: string;
  type_ar: string;
  type_en: string;
  scope_ar: string;
  scope_en: string;
  desc_ar: string;
  desc_en: string;
  year: string;
  logo_url: string | null;
  is_government: boolean;
  sort_order: number;
}

const EMPTY_PARTNER: Omit<DbPartnerRow, "id"> = {
  name_ar: "",
  name_en: "",
  type_ar: "شريك إنساني وتنموي",
  type_en: "Humanitarian Partner",
  scope_ar: "",
  scope_en: "",
  desc_ar: "",
  desc_en: "",
  year: String(new Date().getFullYear()),
  logo_url: null,
  is_government: false,
  sort_order: 7,
};

export function PartnersTab() {
  const { showToast } = useToast();
  const [partners, setPartners] = useState<DbPartnerRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<(Omit<DbPartnerRow, "id"> & { id?: string }) | null>(null);
  const [saving, setSaving] = useState(false);

  const loadPartners = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    if (!supabase) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("partners")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });

    if (error) {
      showToast("تعذر تحميل الشركاء", { description: error.message });
    } else if (data) {
      setPartners(data as DbPartnerRow[]);
    }
    setLoading(false);
  }, [showToast]);

  useEffect(() => {
    loadPartners();
  }, [loadPartners]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const supabase = createClient();
    if (!supabase) return;

    setSaving(true);
    try {
      const payload = {
        name_ar: editing.name_ar.trim(),
        name_en: editing.name_en.trim() || editing.name_ar.trim(),
        type_ar: editing.type_ar.trim(),
        type_en: editing.type_en.trim(),
        scope_ar: editing.scope_ar.trim(),
        scope_en: editing.scope_en.trim(),
        desc_ar: editing.desc_ar.trim(),
        desc_en: editing.desc_en.trim(),
        year: editing.year.trim(),
        logo_url: editing.logo_url || null,
        is_government: editing.is_government,
        sort_order: Number(editing.sort_order) || 0,
      };

      const { error } = editing.id
        ? await supabase.from("partners").update(payload).eq("id", editing.id)
        : await supabase.from("partners").insert(payload);

      if (error) {
        showToast("تعذر حفظ بيانات الشريك", { description: error.message });
        return;
      }

      await revalidatePublicSite(["/", "/partners"]);
      showToast(editing.id ? "تم تحديث الشريك" : "تمت إضافة الشريك بنجاح");
      setEditing(null);
      await loadPartners();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (partner: DbPartnerRow) => {
    if (!window.confirm(`هل تريد حذف الشريك "${partner.name_ar}"؟`)) return;
    const supabase = createClient();
    if (!supabase) return;

    const { error } = await supabase.from("partners").delete().eq("id", partner.id);
    if (error) {
      showToast("تعذر حذف الشريك", { description: error.message });
      return;
    }
    await revalidatePublicSite(["/", "/partners"]);
    showToast("تم حذف الشريك بنجاح");
    await loadPartners();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-[family-name:var(--font-readex)] text-xl font-bold text-[#052942]">
            سجل الشركاء والجهات المنسّقة ({partners.length})
          </h2>
          <p className="mt-1 text-xs text-[#64748b]">
            إدارة المنظمات الشريكة ورفع الشعارات الرسمية في التخزين السحابي.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            setEditing({ ...EMPTY_PARTNER, sort_order: partners.length + 1 })
          }
          className="inline-flex items-center gap-2 rounded-lg bg-[#094267] px-4 py-2.5 font-[family-name:var(--font-readex)] text-xs font-semibold text-white hover:bg-[#052942]"
        >
          <Plus className="h-4 w-4 text-[#de8a10]" />
          <span>شريك جديد</span>
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16 text-sm text-[#64748b]">
          <Loader2 className="me-2 h-5 w-5 animate-spin text-[#de8a10]" />
          <span>جاري تحميل الشركاء...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {partners.map((partner) => (
            <div
              key={partner.id}
              className="flex flex-col justify-between rounded-2xl border border-[#e2e8f0] bg-white p-5"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#e2e8f0] bg-[#eef5f9] text-[#094267]">
                  {partner.logo_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={partner.logo_url}
                      alt={partner.name_ar}
                      className="h-full w-full object-contain p-1"
                    />
                  ) : partner.is_government ? (
                    <Landmark className="h-5 w-5 text-[#de8a10]" />
                  ) : (
                    <Building2 className="h-5 w-5" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-[family-name:var(--font-readex)] text-sm font-bold text-[#052942]">
                      {partner.name_ar}
                    </h3>
                    <span dir="ltr" className="tabular-nums text-xs font-semibold text-[#64748b]">
                      {partner.year}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#094267]">{partner.type_ar}</p>
                  <p className="mt-2 line-clamp-2 text-xs text-[#64748b]">{partner.desc_ar}</p>
                </div>
              </div>

              <div className="mt-4 flex justify-end gap-2 border-t border-[#e2e8f0] pt-3">
                <button
                  type="button"
                  onClick={() => setEditing({ ...partner })}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-1.5 text-xs font-semibold text-[#094267] hover:bg-[#eef5f9]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>تعديل</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(partner)}
                  className="rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-700 hover:bg-red-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#052942]/70 p-4 backdrop-blur-sm sm:py-8">
          <div className="w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#e2e8f0] bg-[#f8fafc] px-6 py-4">
              <h3 className="font-[family-name:var(--font-readex)] text-base font-bold text-[#052942]">
                {editing.id ? "تعديل بيانات الشريك" : "إضافة شريك جديد"}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg p-1.5 text-[#64748b] hover:bg-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 p-6">
              <ImageUploader
                folder="partners"
                value={editing.logo_url}
                onChange={(url) =>
                  setEditing((prev) => (prev ? { ...prev, logo_url: url || null } : null))
                }
                label="شعار الشريك الرسمي (اختياري)"
                aspectHint="يفضل PNG/WebP بخلفية شفافة أو مربعة"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#052942]">اسم الشريك (عربي) *</label>
                  <input
                    type="text"
                    required
                    value={editing.name_ar}
                    onChange={(e) => setEditing({ ...editing, name_ar: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#052942]">Partner Name (EN) *</label>
                  <input
                    type="text"
                    required
                    dir="ltr"
                    value={editing.name_en}
                    onChange={(e) => setEditing({ ...editing, name_en: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#052942]">التصنيف (عربي)</label>
                  <input
                    type="text"
                    value={editing.type_ar}
                    onChange={(e) => setEditing({ ...editing, type_ar: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#052942]">Type (EN)</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={editing.type_en}
                    onChange={(e) => setEditing({ ...editing, type_en: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#052942]">نطاق التعاون (عربي)</label>
                  <input
                    type="text"
                    value={editing.scope_ar}
                    onChange={(e) => setEditing({ ...editing, scope_ar: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#052942]">Scope (EN)</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={editing.scope_en}
                    onChange={(e) => setEditing({ ...editing, scope_en: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#052942]">الوصف (عربي)</label>
                  <textarea
                    rows={3}
                    value={editing.desc_ar}
                    onChange={(e) => setEditing({ ...editing, desc_ar: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#052942]">Description (EN)</label>
                  <textarea
                    rows={3}
                    dir="ltr"
                    value={editing.desc_en}
                    onChange={(e) => setEditing({ ...editing, desc_en: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5 border-t border-[#e2e8f0] pt-4">
                <div className="flex items-center gap-2">
                  <label className="text-xs font-bold text-[#052942]">السنة:</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={editing.year}
                    onChange={(e) => setEditing({ ...editing, year: e.target.value })}
                    className="w-24 rounded-lg border border-[#e2e8f0] px-2.5 py-1 text-xs"
                  />
                </div>

                <label className="inline-flex items-center gap-2 text-xs font-bold text-[#052942]">
                  <input
                    type="checkbox"
                    checked={editing.is_government}
                    onChange={(e) => setEditing({ ...editing, is_government: e.target.checked })}
                    className="h-4 w-4 accent-[#094267]"
                  />
                  <span>تنسيق حكومي / رسمي</span>
                </label>
              </div>

              <div className="flex justify-end gap-2 border-t border-[#e2e8f0] pt-4">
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
                  className="inline-flex items-center gap-2 rounded-lg bg-[#094267] px-5 py-2 text-xs font-semibold text-white hover:bg-[#052942] disabled:opacity-60"
                >
                  {saving && <Loader2 className="h-3.5 w-3.5 animate-spin text-[#de8a10]" />}
                  <span>حفظ الشريك</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
