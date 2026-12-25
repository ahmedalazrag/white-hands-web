"use client";

import React, { useRef, useState } from "react";
import {
  CheckCircle2,
  ImagePlus,
  Loader2,
  RefreshCw,
  Trash2,
  Upload,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import {
  formatBytes,
  removeSupabaseMediaByUrl,
  uploadImageToSupabase,
  type MediaFolder,
} from "@/components/admin/admin-utils";

interface ImageUploaderProps {
  folder: MediaFolder;
  value?: string | null;
  onChange: (url: string) => void;
  label?: string;
  helperText?: string;
  aspectHint?: string;
}

export function ImageUploader({
  folder,
  value,
  onChange,
  label = "رفع صورة",
  helperText = "يتم التحويل تلقائياً إلى WebP بحد أقصى للعرض 1600px قبل الرفع إلى التخزين السحابي.",
  aspectHint,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<{
    originalBytes: number;
    compressedBytes: number;
    width: number;
    height: number;
  } | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);

    if (!file.type.startsWith("image/")) {
      setError("يرجى اختيار ملف صورة صالح (JPG, PNG, WebP).");
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      setError("لم يتم إعداد متغيرات Supabase في ملف .env.local بعد.");
      return;
    }

    setUploading(true);
    setProgress(25);

    try {
      setProgress(55);
      const result = await uploadImageToSupabase(supabase, folder, file);
      setProgress(100);
      setStats({
        originalBytes: result.originalBytes,
        compressedBytes: result.compressedBytes,
        width: result.width,
        height: result.height,
      });
      onChange(result.publicUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "فشل رفع الصورة.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
      window.setTimeout(() => setProgress(0), 600);
    }
  };

  const handleRemove = async () => {
    const currentUrl = value;
    onChange("");
    setStats(null);
    setError(null);
    if (currentUrl) {
      const supabase = createClient();
      if (supabase) {
        try {
          await removeSupabaseMediaByUrl(supabase, currentUrl);
        } catch {
          // Non-fatal: URL already detached from form state
        }
      }
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label className="block font-[family-name:var(--font-readex)] text-xs font-bold text-[#052942]">
          {label}
        </label>
        {aspectHint && (
          <span className="text-[11px] text-[#64748b]">{aspectHint}</span>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {value ? (
        <div className="overflow-hidden rounded-xl border border-[#e2e8f0] bg-[#f8fafc]">
          <div className="relative h-44 w-full bg-[#052942]/5 sm:h-52">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={value}
              alt={label}
              className="h-full w-full object-cover"
            />
            {uploading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#052942]/75 text-white">
                <Loader2 className="h-6 w-6 animate-spin text-[#de8a10]" />
                <span className="mt-2 text-xs font-semibold">
                  جاري ضغط ورفع الصورة... ({progress}%)
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e2e8f0] bg-white px-3.5 py-2.5">
            <div className="min-w-0 flex-1">
              {stats ? (
                <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  <span dir="ltr" className="tabular-nums">
                    WebP: {formatBytes(stats.compressedBytes)} ({stats.width}×{stats.height}) — من{" "}
                    {formatBytes(stats.originalBytes)}
                  </span>
                </p>
              ) : (
                <p dir="ltr" className="truncate text-[11px] text-[#64748b]">
                  {value}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={uploading}
                onClick={() => inputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-1.5 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267] transition-colors hover:border-[#094267]/40 hover:bg-[#eef5f9] disabled:opacity-50"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>استبدال</span>
              </button>
              <button
                type="button"
                disabled={uploading}
                onClick={handleRemove}
                className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 font-[family-name:var(--font-readex)] text-xs font-semibold text-red-700 transition-colors hover:bg-red-100 disabled:opacity-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>حذف</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#cbd5e1] bg-[#f8fafc] px-4 py-8 text-center transition-colors hover:border-[#094267] hover:bg-[#eef5f9]/50 disabled:opacity-60"
        >
          {uploading ? (
            <>
              <Loader2 className="h-7 w-7 animate-spin text-[#de8a10]" />
              <span className="mt-2 font-[family-name:var(--font-readex)] text-xs font-bold text-[#052942]">
                جاري الضغط إلى WebP والرفع إلى التخزين السحابي...
              </span>
              <div className="mt-3 h-1.5 w-48 overflow-hidden rounded-full bg-[#e2e8f0]">
                <div
                  className="h-full bg-[#de8a10] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </>
          ) : (
            <>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef5f9] text-[#094267]">
                <ImagePlus className="h-5 w-5" />
              </div>
              <span className="mt-3 inline-flex items-center gap-1.5 font-[family-name:var(--font-readex)] text-xs font-bold text-[#094267]">
                <Upload className="h-3.5 w-3.5 text-[#de8a10]" />
                <span>اختر صورة من الجهاز أو الهاتف</span>
              </span>
              <span className="mt-1 max-w-sm text-[11px] leading-relaxed text-[#64748b]">
                {helperText}
              </span>
            </>
          )}
        </button>
      )}

      {error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
