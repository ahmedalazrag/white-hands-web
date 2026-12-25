import type { SupabaseClient } from "@supabase/supabase-js";
import type {
  SubmissionKind,
  SubmissionRecord,
  SubmissionStatus,
} from "@/types/institutional";

export type MediaFolder =
  | "hero"
  | "projects"
  | "news"
  | "gallery"
  | "partners"
  | "governance";

export async function revalidatePublicSite(paths?: string[]): Promise<boolean> {
  try {
    const res = await fetch("/api/revalidate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paths }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function slugify(text: string, fallbackPrefix = "item"): string {
  const cleaned = text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  if (cleaned.length >= 3) return cleaned;
  return `${fallbackPrefix}-${Date.now().toString(36)}`;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export interface CompressedImageResult {
  blob: Blob;
  mimeType: string;
  extension: string;
  width: number;
  height: number;
  originalBytes: number;
  compressedBytes: number;
}

/**
 * Resizes an image file in the browser via HTML Canvas (max width 1600px)
 * and compresses it to WebP (quality 0.82). Never produces Base64 for DB storage.
 */
export async function compressImageToWebP(
  file: File,
  maxWidth = 1600,
  quality = 0.82
): Promise<CompressedImageResult> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new window.Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error("تعذر قراءة ملف الصورة."));
      image.src = objectUrl;
    });

    const scale = img.naturalWidth > maxWidth ? maxWidth / img.naturalWidth : 1;
    const width = Math.max(1, Math.round(img.naturalWidth * scale));
    const height = Math.max(1, Math.round(img.naturalHeight * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("المتصفح لا يدعم معالجة الصور عبر Canvas.");
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, width, height);

    const webpBlob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), "image/webp", quality)
    );

    if (webpBlob && webpBlob.type === "image/webp") {
      return {
        blob: webpBlob,
        mimeType: "image/webp",
        extension: "webp",
        width,
        height,
        originalBytes: file.size,
        compressedBytes: webpBlob.size,
      };
    }

    // Fallback to JPEG if browser lacks WebP encoder
    const jpegBlob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), "image/jpeg", quality)
    );

    if (!jpegBlob) {
      throw new Error("فشل ضغط الصورة قبل الرفع.");
    }

    return {
      blob: jpegBlob,
      mimeType: "image/jpeg",
      extension: "jpg",
      width,
      height,
      originalBytes: file.size,
      compressedBytes: jpegBlob.size,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function uploadImageToSupabase(
  supabase: SupabaseClient,
  folder: MediaFolder,
  file: File
): Promise<{
  publicUrl: string;
  storagePath: string;
  originalBytes: number;
  compressedBytes: number;
  width: number;
  height: number;
}> {
  const compressed = await compressImageToWebP(file, 1600, 0.82);

  if (compressed.compressedBytes > 5 * 1024 * 1024) {
    throw new Error("حجم الصورة بعد الضغط لا يزال أكبر من الحد المسموح (5 ميجابايت).");
  }

  const rand = Math.random().toString(36).slice(2, 8);
  const storagePath = `${folder}/${Date.now()}-${rand}.${compressed.extension}`;

  const { error: uploadError } = await supabase.storage
    .from("media")
    .upload(storagePath, compressed.blob, {
      contentType: compressed.mimeType,
      cacheControl: "31536000",
      upsert: false,
    });

  if (uploadError) {
    throw new Error(`فشل رفع الصورة إلى التخزين السحابي: ${uploadError.message}`);
  }

  const { data } = supabase.storage.from("media").getPublicUrl(storagePath);

  return {
    publicUrl: data.publicUrl,
    storagePath,
    originalBytes: compressed.originalBytes,
    compressedBytes: compressed.compressedBytes,
    width: compressed.width,
    height: compressed.height,
  };
}

export async function removeSupabaseMediaByUrl(
  supabase: SupabaseClient,
  publicUrl: string
): Promise<void> {
  const marker = "/storage/v1/object/public/media/";
  const idx = publicUrl.indexOf(marker);
  if (idx === -1) return;
  const path = decodeURIComponent(publicUrl.slice(idx + marker.length));
  if (!path) return;
  await supabase.storage.from("media").remove([path]);
}

// ----------------------------------------------------------------------------
// CRM SUBMISSIONS HELPERS (Labels, CSV Export with UTF-8 BOM, JSON Importer)
// ----------------------------------------------------------------------------

export const SUBMISSION_KIND_AR: Record<SubmissionKind, string> = {
  volunteer: "تطوع",
  contact: "تواصل",
  partnership: "شراكة",
  feedback: "ملاحظات",
};

export const SUBMISSION_STATUS_AR: Record<SubmissionStatus, string> = {
  new: "جديد",
  reviewing: "قيد المراجعة",
  contacted: "تم التواصل",
  archived: "مؤرشف",
};

function csvEscape(val: unknown): string {
  const str = val === null || val === undefined ? "" : String(val);
  const escaped = str.replace(/"/g, '""');
  return `"${escaped}"`;
}

export function exportSubmissionsToCsv(submissions: SubmissionRecord[]): void {
  const headers = [
    "الرقم المرجعي",
    "النوع",
    "الحالة",
    "تاريخ الإرسال",
    "الاسم الكامل",
    "رقم الهاتف",
    "البريد الإلكتروني",
    "الجهة / المنظمة",
    "المحلية / الموقع",
    "المسار التطوعي",
    "التفاصيل / الرسالة",
    "ملاحظات الإدارة",
  ];

  const rows = submissions.map((s) => {
    const p = s.payload || {};
    return [
      p.referenceId || s.id.slice(0, 8),
      SUBMISSION_KIND_AR[s.kind] || s.kind,
      SUBMISSION_STATUS_AR[s.status] || s.status,
      new Date(s.created_at).toLocaleString("ar-SD"),
      p.fullName || p.name || "",
      p.phone || "",
      p.email || "",
      p.organization || "",
      p.locality || p.location || "",
      p.track || "",
      p.message || p.notes || "",
      s.admin_notes || "",
    ]
      .map(csvEscape)
      .join(",");
  });

  // UTF-8 BOM (\uFEFF) ensures Microsoft Excel renders Arabic text cleanly
  const csvContent = "\uFEFF" + [headers.map(csvEscape).join(","), ...rows].join("\r\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `white-hands-submissions-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export interface ParsedBackupSubmission {
  legacyId: string;
  kind: SubmissionKind;
  fullName: string;
  phone: string;
  email: string;
  locality: string;
  track: string;
  message: string;
  originalDate: string;
  isLikelyTest: boolean;
  testReason?: string;
  selected: boolean;
}

function detectTestEntry(
  name: string,
  phone: string,
  message: string
): { isTest: boolean; reason?: string } {
  const trimmedName = name.trim();
  const lowerName = trimmedName.toLowerCase();
  const digits = phone.replace(/[^\d]/g, "");

  if (trimmedName.length < 3) {
    return { isTest: true, reason: "الاسم قصير جداً" };
  }

  if (/(test|asdf|qwer|zxcv|hdfhjh|aaaa|xxxx|تجربة|تيست)/i.test(lowerName)) {
    return { isTest: true, reason: "اسم تجريبي أو أحرف عشوائية" };
  }

  // Detect obvious test notes like "اسسنن" or "خهتت"
  if (/(اسسنن|خهتت|asdf|qwer|test)/i.test(message.trim())) {
    return { isTest: true, reason: "ملاحظات تجريبية عشوائية" };
  }

  // Repeated characters like "اسسنن" or "بببب"
  if (/(.)\1{2,}/.test(trimmedName) || (/^[اأإآسصن]+$/.test(trimmedName) && trimmedName.length <= 6)) {
    return { isTest: true, reason: "تكرار أحرف أو إدخال تجريبي" };
  }

  // Single short Latin gibberish word without vowels
  if (/^[a-z]{4,}$/i.test(trimmedName) && !/[aeiou]/i.test(trimmedName)) {
    return { isTest: true, reason: "أحرف لاتينية عشوائية بدون معنى" };
  }

  // Single Arabic word without spaces AND very short or repetitive phone/message
  if (digits.length < 7) {
    return { isTest: true, reason: "رقم هاتف غير مكتمل" };
  }

  if (/^(\d)\1{5,}$/.test(digits)) {
    return { isTest: true, reason: "رقم هاتف مكرر تجريبي" };
  }

  if (
    !trimmedName.includes(" ") &&
    trimmedName.length <= 7 &&
    message.trim().length <= 8
  ) {
    return { isTest: true, reason: "بيانات مقتضبة يرجح أنها تجريبية" };
  }

  return { isTest: false };
}

export function parseBackupJsonSubmissions(rawJson: string): ParsedBackupSubmission[] {
  const parsed = JSON.parse(rawJson) as unknown;

  let rawList: unknown[] = [];
  if (Array.isArray(parsed)) {
    rawList = parsed;
  } else if (parsed && typeof parsed === "object") {
    const obj = parsed as Record<string, unknown>;
    if (Array.isArray(obj.submissions)) rawList = obj.submissions;
    else if (Array.isArray(obj.volunteers)) rawList = obj.volunteers;
  }

  const results: ParsedBackupSubmission[] = [];

  for (let i = 0; i < rawList.length; i++) {
    const item = rawList[i] as Record<string, unknown> | null;
    if (!item || typeof item !== "object") continue;

    const nested =
      item.data && typeof item.data === "object"
        ? (item.data as Record<string, unknown>)
        : item;

    const rawKind = String(item.type || item.kind || "volunteer").toLowerCase();
    const kind: SubmissionKind =
      rawKind === "contact" ||
      rawKind === "partnership" ||
      rawKind === "feedback" ||
      rawKind === "volunteer"
        ? (rawKind as SubmissionKind)
        : "volunteer";

    const fullName = String(nested.name || nested.fullName || "").trim();
    const phone = String(nested.phone || "").trim();
    const email = String(nested.email || "").trim();
    const locality = String(nested.location || nested.locality || "").trim();
    const track = String(nested.track || "").trim();
    const message = String(nested.notes || nested.message || "").trim();
    const originalDate = String(item.date || item.createdAt || "").trim();
    const legacyId = String(item.id || `legacy-${i + 1}`);

    const check = detectTestEntry(fullName, phone, message);

    results.push({
      legacyId,
      kind,
      fullName,
      phone,
      email,
      locality,
      track,
      message,
      originalDate,
      isLikelyTest: check.isTest,
      testReason: check.reason,
      selected: !check.isTest,
    });
  }

  return results;
}
