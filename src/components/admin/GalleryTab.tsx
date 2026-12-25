"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Camera,
  Loader2,
  MapPin,
  Pencil,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useToast } from "@/context/ToastContext";
import {
  formatBytes,
  removeSupabaseMediaByUrl,
  revalidatePublicSite,
  uploadImageToSupabase,
} from "@/components/admin/admin-utils";

interface DbGalleryRow {
  id: string;
  sector: string;
  title_ar: string;
  title_en: string;
  caption_ar: string;
  caption_en: string;
  location_ar: string;
  location_en: string;
  year: string;
  image_url: string;
  sort_order: number;
}

const SECTOR_OPTIONS = [
  { value: "relief", label: "الإغاثة والأمن الغذائي" },
  { value: "health", label: "الرعاية والتوعية الصحية" },
  { value: "education", label: "التعليم" },
  { value: "empowerment", label: "التمكين الاقتصادي" },
  { value: "community", label: "فعاليات مجتمعية" },
];

export function GalleryTab() {
  const { showToast } = useToast();
  const multiInputRef = useRef<HTMLInputElement | null>(null);
  const [items, setItems] = useState<DbGalleryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState("");
  const [defaultSector, setDefaultSector] = useState("relief");
  const [defaultLocationAr, setDefaultLocationAr] = useState("ولاية القضارف");
  const [defaultLocationEn, setDefaultLocationEn] = useState("Gedaref State");
  const [editing, setEditing] = useState<DbGalleryRow | null>(null);
  const [saving, setSaving] = useState(false);

  const loadGallery = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    if (!supabase) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("gallery")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) {
      showToast("تعذر تحميل معرض الصور", { description: error.message });
    } else if (data) {
      setItems(data as DbGalleryRow[]);
    }
    setLoading(false);
  }, [showToast]);

  useEffect(() => {
    loadGallery();
  }, [loadGallery]);

  const handleMultiUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []).filter((f) =>
      f.type.startsWith("image/")
    );
    if (files.length === 0) return;

    const supabase = createClient();
    if (!supabase) return;

    setUploading(true);
    let successCount = 0;
    let totalSaved = 0;

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        setUploadStatus(`جاري ضغط ورفع الصورة ${i + 1} من ${files.length}...`);
        try {
          const uploaded = await uploadImageToSupabase(supabase, "gallery", file);
          totalSaved += Math.max(0, uploaded.originalBytes - uploaded.compressedBytes);

          const baseName = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim();
          const { error } = await supabase.from("gallery").insert({
            sector: defaultSector,
            title_ar: baseName || "توثيق ميداني — ولاية القضارف",
            title_en: baseName || "Field Documentation — Gedaref State",
            caption_ar: "توثيق ميداني لأنشطة جمعية أيادي بيضاء الخيرية بولاية القضارف.",
            caption_en: "Field documentation of White Hands Charity Association activities in Gedaref State.",
            location_ar: defaultLocationAr.trim() || "ولاية القضارف",
            location_en: defaultLocationEn.trim() || "Gedaref State",
            year: String(new Date().getFullYear()),
            image_url: uploaded.publicUrl,
            sort_order: items.length + i + 1,
          });
          if (!error) successCount++;
        } catch (err) {
          showToast(`تعذر رفع ${file.name}`, {
            description: err instanceof Error ? err.message : undefined,
          });
        }
      }

      if (successCount > 0) {
        await revalidatePublicSite(["/gallery"]);
        showToast(`تم رفع ونشر ${successCount} صورة بنجاح بصيغة WebP`, {
          description: totalSaved > 0 ? `تم توفير ${formatBytes(totalSaved)} عبر الضغط الذكي` : undefined,
        });
        await loadGallery();
      }
    } finally {
      setUploading(false);
      setUploadStatus("");
      if (multiInputRef.current) multiInputRef.current.value = "";
    }
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const supabase = createClient();
    if (!supabase) return;

    setSaving(true);
    try {
      const { error } = await supabase
        .from("gallery")
        .update({
          sector: editing.sector,
          title_ar: editing.title_ar.trim(),
          title_en: editing.title_en.trim(),
          caption_ar: editing.caption_ar.trim(),
          caption_en: editing.caption_en.trim(),
          location_ar: editing.location_ar.trim(),
          location_en: editing.location_en.trim(),
          year: editing.year.trim(),
          sort_order: Number(editing.sort_order) || 0,
        })
        .eq("id", editing.id);

      if (error) {
        showToast("تعذر تحديث بيانات الصورة", { description: error.message });
        return;
      }

      await revalidatePublicSite(["/gallery"]);
      showToast("تم تحديث بيانات الصورة بنجاح");
      setEditing(null);
      await loadGallery();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: DbGalleryRow) => {
    if (!window.confirm(`هل تريد حذف الصورة "${item.title_ar}" من المعرض والتخزين السحابي؟`)) {
      return;
    }
    const supabase = createClient();
    if (!supabase) return;

    const { error } = await supabase.from("gallery").delete().eq("id", item.id);
    if (error) {
      showToast("تعذر حذف الصورة", { description: error.message });
      return;
    }
    await removeSupabaseMediaByUrl(supabase, item.image_url).catch(() => {});
    await revalidatePublicSite(["/gallery"]);
    showToast("تم حذف الصورة بنجاح");
    await loadGallery();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-[family-name:var(--font-readex)] text-xl font-bold text-[#052942]">
          معرض الصور الميداني ({items.length})
        </h2>
        <p className="mt-1 text-xs text-[#64748b]">
          رفع متعدد للصور مباشرة من الحاسوب أو الهاتف مع تحويل تلقائي إلى WebP وحفظها في Supabase Storage.
        </p>
      </div>

      {/* Multi-upload card */}
      <div className="rounded-2xl border border-[#e2e8f0] bg-white p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-bold text-[#052942]">القطاع الافتراضي للدفعة</label>
            <select
              value={defaultSector}
              onChange={(e) => setDefaultSector(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs font-semibold"
            >
              {SECTOR_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-[#052942]">الموقع (عربي)</label>
            <input
              type="text"
              value={defaultLocationAr}
              onChange={(e) => setDefaultLocationAr(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#052942]">Location (EN)</label>
            <input
              type="text"
              dir="ltr"
              value={defaultLocationEn}
              onChange={(e) => setDefaultLocationEn(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
            />
          </div>
        </div>

        <input
          ref={multiInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleMultiUpload}
          className="hidden"
        />

        <button
          type="button"
          disabled={uploading}
          onClick={() => multiInputRef.current?.click()}
          className="mt-4 flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#094267]/30 bg-[#eef5f9]/40 px-4 py-8 text-center transition-colors hover:border-[#094267] hover:bg-[#eef5f9]/75 disabled:opacity-60"
        >
          {uploading ? (
            <>
              <Loader2 className="h-7 w-7 animate-spin text-[#de8a10]" />
              <span className="mt-2 font-[family-name:var(--font-readex)] text-xs font-bold text-[#052942]">
                {uploadStatus || "جاري رفع الصور..."}
              </span>
            </>
          ) : (
            <>
              <UploadCloud className="h-8 w-8 text-[#094267]" />
              <span className="mt-2 font-[family-name:var(--font-readex)] text-sm font-bold text-[#052942]">
                اضغط لاختيار صورة أو عدة صور للرفع الفوري
              </span>
              <span className="mt-1 text-xs text-[#64748b]">
                يُرجى مراعاة سياسة صون كرامة المستفيدين وعدم نشر صور تكشف الوجوه أثناء التوزيع.
              </span>
            </>
          )}
        </button>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-16 text-sm text-[#64748b]">
          <Loader2 className="me-2 h-5 w-5 animate-spin text-[#de8a10]" />
          <span>جاري تحميل صور المعرض...</span>
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-12 text-center text-sm text-[#64748b]">
          <Camera className="mx-auto h-8 w-8 text-slate-300" />
          <p className="mt-2">لا توجد صور في قاعدة البيانات بعد.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white"
            >
              <div className="relative aspect-[4/3] w-full bg-[#052942]/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image_url}
                  alt={item.title_ar}
                  className="h-full w-full object-cover"
                />
                <span className="absolute start-3 top-3 rounded-md bg-[#052942]/85 px-2.5 py-1 text-[10px] font-bold text-white">
                  {SECTOR_OPTIONS.find((s) => s.value === item.sector)?.label ?? item.sector}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-center justify-between text-[11px] text-[#64748b]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-[#de8a10]" />
                      {item.location_ar}
                    </span>
                    <span dir="ltr" className="tabular-nums font-semibold">
                      {item.year}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-[family-name:var(--font-readex)] text-sm font-bold text-[#052942]">
                    {item.title_ar}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-[#64748b]">{item.caption_ar}</p>
                </div>

                <div className="mt-4 flex items-center justify-end gap-2 border-t border-[#e2e8f0] pt-3">
                  <button
                    type="button"
                    onClick={() => setEditing({ ...item })}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-1.5 text-xs font-semibold text-[#094267] hover:bg-[#eef5f9]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>تعديل</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item)}
                    className="rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-700 hover:bg-red-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#052942]/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#e2e8f0] bg-[#f8fafc] px-6 py-4">
              <h3 className="font-[family-name:var(--font-readex)] text-base font-bold text-[#052942]">
                تعديل وصف ووسوم الصورة
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg p-1.5 text-[#64748b] hover:bg-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSaveEdit} className="space-y-4 p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#052942]">القطاع</label>
                  <select
                    value={editing.sector}
                    onChange={(e) => setEditing({ ...editing, sector: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                  >
                    {SECTOR_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#052942]">السنة</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={editing.year}
                    onChange={(e) => setEditing({ ...editing, year: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#052942]">العنوان (عربي)</label>
                  <input
                    type="text"
                    required
                    value={editing.title_ar}
                    onChange={(e) => setEditing({ ...editing, title_ar: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#052942]">Title (EN)</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={editing.title_en}
                    onChange={(e) => setEditing({ ...editing, title_en: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#052942]">الموقع (عربي)</label>
                  <input
                    type="text"
                    value={editing.location_ar}
                    onChange={(e) => setEditing({ ...editing, location_ar: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#052942]">Location (EN)</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={editing.location_en}
                    onChange={(e) => setEditing({ ...editing, location_en: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#052942]">الشرح (عربي)</label>
                  <textarea
                    rows={3}
                    value={editing.caption_ar}
                    onChange={(e) => setEditing({ ...editing, caption_ar: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#052942]">Caption (EN)</label>
                  <textarea
                    rows={3}
                    dir="ltr"
                    value={editing.caption_en}
                    onChange={(e) => setEditing({ ...editing, caption_en: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                  />
                </div>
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
                  <span>حفظ التغييرات</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
