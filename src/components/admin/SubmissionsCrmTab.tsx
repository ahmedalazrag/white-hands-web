"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileJson,
  Inbox,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Save,
  Search,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useToast } from "@/context/ToastContext";
import type {
  SubmissionKind,
  SubmissionRecord,
  SubmissionStatus,
} from "@/types/institutional";
import {
  exportSubmissionsToCsv,
  parseBackupJsonSubmissions,
  SUBMISSION_KIND_AR,
  SUBMISSION_STATUS_AR,
  type ParsedBackupSubmission,
} from "@/components/admin/admin-utils";

const KIND_FILTERS: Array<{ id: SubmissionKind | "all"; label: string }> = [
  { id: "all", label: "الكل" },
  { id: "volunteer", label: "تطوع" },
  { id: "contact", label: "تواصل" },
  { id: "partnership", label: "شراكة" },
  { id: "feedback", label: "ملاحظات" },
];

const STATUS_FILTERS: Array<{ id: SubmissionStatus | "all"; label: string }> = [
  { id: "all", label: "كل الحالات" },
  { id: "new", label: "جديد" },
  { id: "reviewing", label: "قيد المراجعة" },
  { id: "contacted", label: "تم التواصل" },
  { id: "archived", label: "مؤرشف" },
];

const STATUS_STYLE: Record<SubmissionStatus, string> = {
  new: "border-[#de8a10]/40 bg-[#fef5e7] text-[#c47608]",
  reviewing: "border-sky-200 bg-sky-50 text-sky-800",
  contacted: "border-emerald-200 bg-emerald-50 text-emerald-800",
  archived: "border-slate-200 bg-slate-100 text-slate-600",
};

export function SubmissionsCrmTab({
  onUnreadCountChange,
}: {
  onUnreadCountChange?: (count: number) => void;
}) {
  const { showToast } = useToast();
  const jsonInputRef = useRef<HTMLInputElement | null>(null);

  const [submissions, setSubmissions] = useState<SubmissionRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [kindFilter, setKindFilter] = useState<SubmissionKind | "all">("all");
  const [statusFilter, setStatusFilter] = useState<SubmissionStatus | "all">("all");
  const [search, setSearch] = useState("");

  // Detail Drawer state
  const [selected, setSelected] = useState<SubmissionRecord | null>(null);
  const [drawerStatus, setDrawerStatus] = useState<SubmissionStatus>("new");
  const [drawerNotes, setDrawerNotes] = useState("");
  const [savingDrawer, setSavingDrawer] = useState(false);

  // JSON Import Modal state
  const [importPreview, setImportPreview] = useState<ParsedBackupSubmission[] | null>(null);
  const [importing, setImporting] = useState(false);

  const loadSubmissions = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    if (!supabase) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("submissions")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      showToast("تعذر تحميل صندوق الطلبات", { description: error.message });
    } else if (data) {
      const list = data as SubmissionRecord[];
      setSubmissions(list);
      onUnreadCountChange?.(list.filter((item) => item.status === "new").length);
    }
    setLoading(false);
  }, [onUnreadCountChange, showToast]);

  useEffect(() => {
    loadSubmissions();
  }, [loadSubmissions]);

  // Real-time subscription for new incoming submissions
  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;

    const channel = supabase
      .channel("admin-submissions-live")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "submissions" },
        () => {
          loadSubmissions();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [loadSubmissions]);

  const unreadCount = useMemo(
    () => submissions.filter((s) => s.status === "new").length,
    [submissions]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return submissions.filter((s) => {
      if (kindFilter !== "all" && s.kind !== kindFilter) return false;
      if (statusFilter !== "all" && s.status !== statusFilter) return false;
      if (!q) return true;
      const p = s.payload || {};
      const haystack = [
        p.fullName,
        p.name,
        p.phone,
        p.email,
        p.organization,
        p.locality,
        p.location,
        p.track,
        p.message,
        p.notes,
        p.referenceId,
        s.admin_notes,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [submissions, kindFilter, statusFilter, search]);

  const openDetail = (item: SubmissionRecord) => {
    setSelected(item);
    setDrawerStatus(item.status);
    setDrawerNotes(item.admin_notes || "");
  };

  const handleSaveDetail = async () => {
    if (!selected) return;
    const supabase = createClient();
    if (!supabase) return;

    setSavingDrawer(true);
    try {
      const { error } = await supabase
        .from("submissions")
        .update({
          status: drawerStatus,
          admin_notes: drawerNotes,
        })
        .eq("id", selected.id);

      if (error) {
        showToast("تعذر تحديث الطلب", { description: error.message });
        return;
      }

      const updatedList = submissions.map((s) =>
        s.id === selected.id
          ? { ...s, status: drawerStatus, admin_notes: drawerNotes }
          : s
      );
      setSubmissions(updatedList);
      onUnreadCountChange?.(updatedList.filter((s) => s.status === "new").length);
      setSelected({ ...selected, status: drawerStatus, admin_notes: drawerNotes });
      showToast("تم حفظ حالة الطلب والملاحظات الداخلية");
    } finally {
      setSavingDrawer(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("هل أنت متأكد من حذف هذا الطلب نهائياً من قاعدة البيانات؟")) return;
    const supabase = createClient();
    if (!supabase) return;

    const { error } = await supabase.from("submissions").delete().eq("id", id);
    if (error) {
      showToast("تعذر حذف الطلب", { description: error.message });
      return;
    }

    const updatedList = submissions.filter((s) => s.id !== id);
    setSubmissions(updatedList);
    onUnreadCountChange?.(updatedList.filter((s) => s.status === "new").length);
    if (selected?.id === id) setSelected(null);
    showToast("تم حذف الطلب بنجاح");
  };

  const handleJsonFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseBackupJsonSubmissions(text);
      if (parsed.length === 0) {
        showToast("لم يتم العثور على طلبات داخل ملف JSON المحدد");
        return;
      }
      setImportPreview(parsed);
    } catch {
      showToast("تعذر قراءة ملف JSON", {
        description: "تأكد من اختيار ملف النسخة الاحتياطية الصحيح (white_hands_charity_gedaref_cms_backup.json).",
      });
    } finally {
      if (jsonInputRef.current) jsonInputRef.current.value = "";
    }
  };

  const handleConfirmImport = async () => {
    if (!importPreview) return;
    const chosen = importPreview.filter((item) => item.selected);
    if (chosen.length === 0) {
      showToast("يرجى تحديد طلب واحد على الأقل للاستيراد");
      return;
    }

    const supabase = createClient();
    if (!supabase) return;

    setImporting(true);
    try {
      const rows = chosen.map((item) => ({
        kind: item.kind,
        status: "new" as SubmissionStatus,
        payload: {
          referenceId: `WH-IMP-${item.legacyId.slice(-6)}`,
          fullName: item.fullName,
          phone: item.phone,
          ...(item.email ? { email: item.email } : {}),
          ...(item.locality ? { locality: item.locality } : {}),
          ...(item.track ? { track: item.track } : {}),
          message: item.message,
          importedFromLegacy: true,
          originalDate: item.originalDate,
        },
        admin_notes: item.originalDate
          ? `تم الاستيراد من النسخة الاحتياطية السابقة (تاريخ الإرسال الأصلي: ${item.originalDate})`
          : "تم الاستيراد من النسخة الاحتياطية السابقة",
      }));

      const { error } = await supabase.from("submissions").insert(rows);
      if (error) {
        showToast("فشل استيراد الطلبات", { description: error.message });
        return;
      }

      showToast(`تم استيراد ${chosen.length} طلبات حقيقية بأمان إلى صندوق الطلبات`);
      setImportPreview(null);
      await loadSubmissions();
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Utility Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="font-[family-name:var(--font-readex)] text-xl font-bold text-[#052942]">
              صندوق الطلبات (CRM Inbox)
            </h2>
            {unreadCount > 0 && (
              <span className="tabular-nums rounded-full bg-[#de8a10] px-2.5 py-0.5 font-[family-name:var(--font-readex)] text-xs font-bold text-white">
                {unreadCount} جديد
              </span>
            )}
          </div>
          <p className="mt-1 text-xs text-[#64748b]">
            متابعة طلبات التطوع والشراكات والاستفسارات وآلية الملاحظات بسرية تامة.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={jsonInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleJsonFileSelected}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => jsonInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#094267]/25 bg-[#eef5f9] px-3.5 py-2 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267] hover:bg-[#094267] hover:text-white"
          >
            <FileJson className="h-4 w-4 text-[#de8a10]" />
            <span>استيراد الطلبات السابقة (JSON)</span>
          </button>

          <button
            type="button"
            disabled={filtered.length === 0}
            onClick={() => exportSubmissionsToCsv(filtered)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#052942] hover:border-[#094267]/40 disabled:opacity-50"
          >
            <Download className="h-4 w-4 text-[#094267]" />
            <span>تصدير CSV (Excel)</span>
          </button>

          <button
            type="button"
            onClick={loadSubmissions}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#e2e8f0] bg-white p-2 text-[#334155] hover:border-[#094267]/40"
            title="تحديث"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="space-y-3 rounded-2xl border border-[#e2e8f0] bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {KIND_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setKindFilter(f.id)}
                className={`rounded-lg px-3 py-1.5 font-[family-name:var(--font-readex)] text-xs font-semibold transition-colors ${
                  kindFilter === f.id
                    ? "bg-[#094267] text-white"
                    : "border border-[#e2e8f0] bg-[#f8fafc] text-[#334155] hover:border-[#094267]/40"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as SubmissionStatus | "all")}
              className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-1.5 text-xs font-semibold text-[#052942]"
            >
              {STATUS_FILTERS.map((st) => (
                <option key={st.id} value={st.id}>
                  {st.label}
                </option>
              ))}
            </select>

            <div className="relative min-w-[200px]">
              <Search className="pointer-events-none absolute start-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748b]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="بحث بالاسم، الهاتف، أو المرجع..."
                className="w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] py-1.5 pe-3 ps-8 text-xs focus:border-[#094267] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Table / Cards List */}
      {loading ? (
        <div className="flex items-center justify-center py-16 text-sm text-[#64748b]">
          <Loader2 className="me-2 h-5 w-5 animate-spin text-[#de8a10]" />
          <span>جاري تحميل الطلبات الواردة...</span>
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-12 text-center">
          <Inbox className="mx-auto h-9 w-9 text-slate-300" />
          <p className="mt-3 font-[family-name:var(--font-readex)] text-sm font-bold text-[#052942]">
            لا توجد طلبات مطابقة حالياً
          </p>
          <p className="mt-1 text-xs text-[#64748b]">
            تصل طلبات التطوع والتواصل الجديدة هنا تلقائياً، كما يمكنك استيراد الطلبات السابقة عبر زر JSON أعلاه.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white">
          <div className="divide-y divide-[#e2e8f0]">
            {filtered.map((item) => {
              const p = item.payload || {};
              const name = String(p.fullName || p.name || "غير محدد");
              const phone = String(p.phone || "");
              const msg = String(p.message || p.notes || "");
              const ref = String(p.referenceId || item.id.slice(0, 8));

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openDetail(item)}
                  className={`flex w-full flex-col gap-2 px-5 py-4 text-start transition-colors hover:bg-[#f8fafc] sm:flex-row sm:items-center sm:justify-between ${
                    item.status === "new" ? "bg-[#fef5e7]/30" : ""
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-[#eef5f9] px-2 py-0.5 font-[family-name:var(--font-readex)] text-[10px] font-bold text-[#094267]">
                        {SUBMISSION_KIND_AR[item.kind]}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${
                          STATUS_STYLE[item.status]
                        }`}
                      >
                        {SUBMISSION_STATUS_AR[item.status]}
                      </span>
                      <span dir="ltr" className="tabular-nums font-mono text-[11px] text-[#64748b]">
                        {ref}
                      </span>
                    </div>

                    <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="font-[family-name:var(--font-readex)] text-sm font-bold text-[#052942]">
                        {name}
                      </span>
                      {phone && (
                        <span dir="ltr" className="tabular-nums text-xs font-medium text-[#094267]">
                          {phone}
                        </span>
                      )}
                    </div>

                    <p className="mt-1 line-clamp-1 text-xs text-[#64748b]">{msg}</p>
                  </div>

                  <div className="shrink-0 text-[11px] text-[#64748b]">
                    {new Date(item.created_at).toLocaleDateString("ar-SD", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Detail Drawer Modal */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex justify-end bg-[#052942]/65 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-xl flex-col overflow-y-auto bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#e2e8f0] bg-[#f8fafc] px-6 py-4">
              <div>
                <span className="rounded bg-[#eef5f9] px-2 py-0.5 text-[10px] font-bold text-[#094267]">
                  {SUBMISSION_KIND_AR[selected.kind]}
                </span>
                <h3 className="mt-1 font-[family-name:var(--font-readex)] text-base font-bold text-[#052942]">
                  {String(selected.payload?.fullName || selected.payload?.name || "تفاصيل الطلب")}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1.5 text-[#64748b] hover:bg-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-5 p-6">
              {/* Quick Contact Actions */}
              {Boolean(selected.payload?.phone || selected.payload?.email) && (
                <div className="flex flex-wrap gap-2">
                  {Boolean(selected.payload?.phone) && (
                    <>
                      <a
                        href={`tel:${String(selected.payload.phone).replace(/\s+/g, "")}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#094267] px-3 py-1.5 text-xs font-semibold text-white"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#de8a10]" />
                        <span dir="ltr">{String(selected.payload.phone)}</span>
                      </a>
                      <a
                        href={`https://wa.me/${String(selected.payload.phone).replace(/[^\d]/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>واتساب مباشر</span>
                      </a>
                    </>
                  )}
                  {Boolean(selected.payload?.email) && (
                    <a
                      href={`mailto:${String(selected.payload.email)}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-1.5 text-xs font-semibold text-[#052942]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#094267]" />
                      <span dir="ltr">{String(selected.payload.email)}</span>
                    </a>
                  )}
                </div>
              )}

              {/* Structured Fields */}
              <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
                <dl className="divide-y divide-[#e2e8f0] text-xs">
                  {Object.entries(selected.payload || {}).map(([key, val]) => {
                    if (
                      val === null ||
                      val === undefined ||
                      val === "" ||
                      key === "message" ||
                      key === "notes" ||
                      key === "importedFromLegacy"
                    ) {
                      return null;
                    }
                    const labels: Record<string, string> = {
                      referenceId: "الرقم المرجعي",
                      fullName: "الاسم الكامل",
                      name: "الاسم الكامل",
                      phone: "الهاتف",
                      email: "البريد الإلكتروني",
                      organization: "الجهة / المنظمة",
                      locality: "المحلية / المنطقة",
                      location: "المحلية / المنطقة",
                      track: "المسار التطوعي",
                      topic: "الموضوع",
                      locale: "لغة النموذج",
                      originalDate: "التاريخ الأصلي",
                    };
                    return (
                      <div key={key} className="grid grid-cols-3 gap-2 py-2.5 first:pt-0 last:pb-0">
                        <dt className="font-bold text-[#64748b]">{labels[key] || key}</dt>
                        <dd className="col-span-2 break-words font-medium text-[#052942]">
                          {String(val)}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>

              {/* Message / Skills */}
              <div>
                <h4 className="font-[family-name:var(--font-readex)] text-xs font-bold text-[#052942]">
                  تفاصيل الرسالة / الخبرات والمهارات
                </h4>
                <div className="mt-2 whitespace-pre-wrap rounded-xl border border-[#e2e8f0] bg-white p-4 text-sm leading-relaxed text-[#1e293b]">
                  {String(selected.payload?.message || selected.payload?.notes || "—")}
                </div>
              </div>

              {/* Status Switcher & Admin Notes */}
              <div className="space-y-4 rounded-xl border border-[#094267]/15 bg-[#eef5f9]/45 p-4">
                <div>
                  <label className="block font-[family-name:var(--font-readex)] text-xs font-bold text-[#052942]">
                    حالة المتابعة
                  </label>
                  <select
                    value={drawerStatus}
                    onChange={(e) => setDrawerStatus(e.target.value as SubmissionStatus)}
                    className="mt-1.5 w-full rounded-lg border border-[#e2e8f0] bg-white px-3 py-2 text-xs font-semibold text-[#052942]"
                  >
                    <option value="new">جديد</option>
                    <option value="reviewing">قيد المراجعة</option>
                    <option value="contacted">تم التواصل</option>
                    <option value="archived">مؤرشف</option>
                  </select>
                </div>

                <div>
                  <label className="block font-[family-name:var(--font-readex)] text-xs font-bold text-[#052942]">
                    ملاحظات الإدارة الداخلية (لا تظهر للزائر)
                  </label>
                  <textarea
                    rows={4}
                    value={drawerNotes}
                    onChange={(e) => setDrawerNotes(e.target.value)}
                    placeholder="سجّل نتيجة التواصل، اسم المسؤول المتابع، أو التوصية..."
                    className="mt-1.5 w-full rounded-lg border border-[#e2e8f0] bg-white p-3 text-xs leading-relaxed text-[#0f172a] focus:border-[#094267] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#e2e8f0] bg-[#f8fafc] px-6 py-4">
              <button
                type="button"
                onClick={() => handleDelete(selected.id)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
              >
                <Trash2 className="h-4 w-4" />
                <span>حذف الطلب</span>
              </button>

              <button
                type="button"
                disabled={savingDrawer}
                onClick={handleSaveDetail}
                className="inline-flex items-center gap-2 rounded-lg bg-[#094267] px-5 py-2 font-[family-name:var(--font-readex)] text-xs font-semibold text-white hover:bg-[#052942] disabled:opacity-60"
              >
                {savingDrawer ? (
                  <Loader2 className="h-4 w-4 animate-spin text-[#de8a10]" />
                ) : (
                  <Save className="h-4 w-4 text-[#de8a10]" />
                )}
                <span>حفظ التحديث</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* JSON Backup Import Preview Modal */}
      {importPreview && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#052942]/75 p-4 backdrop-blur-sm sm:py-8">
          <div className="w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#e2e8f0] bg-[#f8fafc] px-6 py-4">
              <div>
                <h3 className="font-[family-name:var(--font-readex)] text-base font-bold text-[#052942]">
                  معاينة استيراد الطلبات السابقة (JSON)
                </h3>
                <p className="mt-0.5 text-xs text-[#64748b]">
                  تم فحص {importPreview.length} سجل تلقائياً واستبعاد الإدخالات التجريبية المشبوهة. راجع التحديد ثم اضغط استيراد.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setImportPreview(null)}
                className="rounded-lg p-1.5 text-[#64748b] hover:bg-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[60vh] divide-y divide-[#e2e8f0] overflow-y-auto p-6">
              {importPreview.map((item, idx) => (
                <label
                  key={item.legacyId}
                  className={`flex cursor-pointer items-start gap-3.5 py-3.5 first:pt-0 last:pb-0 ${
                    item.isLikelyTest ? "opacity-75" : ""
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={item.selected}
                    onChange={(e) =>
                      setImportPreview((prev) =>
                        prev
                          ? prev.map((row, i) =>
                              i === idx ? { ...row, selected: e.target.checked } : row
                            )
                          : null
                      )
                    }
                    className="mt-1 h-4 w-4 accent-[#094267]"
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-[family-name:var(--font-readex)] text-sm font-bold text-[#052942]">
                        {item.fullName || "(بدون اسم)"}
                      </span>
                      <span dir="ltr" className="tabular-nums text-xs font-medium text-[#094267]">
                        {item.phone}
                      </span>
                      {item.isLikelyTest ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-900">
                          <AlertTriangle className="h-3 w-3" />
                          <span>إدخال تجريبي محتمل — {item.testReason}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                          <CheckCircle2 className="h-3 w-3" />
                          <span>طلب حقيقي</span>
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-xs text-[#334155]">
                      {item.track ? `المسار: ${item.track}` : ""}
                      {item.locality ? ` • الموقع: ${item.locality}` : ""}
                      {item.originalDate ? ` • التاريخ: ${item.originalDate}` : ""}
                    </p>
                    {item.message && (
                      <p className="mt-1 line-clamp-2 text-xs text-[#64748b]">{item.message}</p>
                    )}
                  </div>
                </label>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e2e8f0] bg-[#f8fafc] px-6 py-4">
              <span className="text-xs font-bold text-[#052942]">
                المحدد للاستيراد: {importPreview.filter((i) => i.selected).length} من{" "}
                {importPreview.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setImportPreview(null)}
                  className="rounded-lg border border-[#e2e8f0] bg-white px-4 py-2 text-xs font-semibold text-[#334155]"
                >
                  إلغاء
                </button>
                <button
                  type="button"
                  disabled={importing}
                  onClick={handleConfirmImport}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#094267] px-5 py-2 font-[family-name:var(--font-readex)] text-xs font-semibold text-white hover:bg-[#052942] disabled:opacity-60"
                >
                  {importing ? (
                    <Loader2 className="h-4 w-4 animate-spin text-[#de8a10]" />
                  ) : (
                    <Upload className="h-4 w-4 text-[#de8a10]" />
                  )}
                  <span>استيراد الطلبات المحددة إلى Supabase</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
