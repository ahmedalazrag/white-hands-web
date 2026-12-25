"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Landmark, Loader2, Pencil, Phone, Plus, Trash2, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useToast } from "@/context/ToastContext";
import { revalidatePublicSite } from "@/components/admin/admin-utils";

interface DbChannelRow {
  id: string;
  kind: string;
  label_ar: string;
  label_en: string;
  text_ar: string;
  text_en: string;
  value: string;
  href: string | null;
  is_external: boolean;
  sort_order: number;
}

interface DbBankRow {
  id: string;
  bank_ar: string;
  bank_en: string;
  badge_ar: string;
  badge_en: string;
  holder_ar: string;
  holder_en: string;
  account: string;
  iban: string;
  swift: string;
  type_ar: string;
  type_en: string;
  note_ar: string;
  note_en: string;
  sort_order: number;
}

const CHANNEL_KINDS = [
  { value: "phone", label: "هاتف" },
  { value: "whatsapp", label: "واتساب" },
  { value: "email", label: "بريد إلكتروني" },
  { value: "hours", label: "أوقات الدوام" },
  { value: "facebook", label: "فيسبوك" },
  { value: "linkedin", label: "لينكدإن" },
];

export function ChannelsBanksTab() {
  const { showToast } = useToast();
  const [channels, setChannels] = useState<DbChannelRow[]>([]);
  const [banks, setBanks] = useState<DbBankRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingChannel, setEditingChannel] = useState<(Omit<DbChannelRow, "id"> & { id?: string }) | null>(null);
  const [editingBank, setEditingBank] = useState<(Omit<DbBankRow, "id"> & { id?: string }) | null>(null);
  const [saving, setSaving] = useState(false);

  const loadAll = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    if (!supabase) {
      setLoading(false);
      return;
    }

    const [chRes, bkRes] = await Promise.all([
      supabase.from("channels").select("*").order("sort_order", { ascending: true }),
      supabase.from("banks").select("*").order("sort_order", { ascending: true }),
    ]);

    if (chRes.data) setChannels(chRes.data as DbChannelRow[]);
    if (bkRes.data) setBanks(bkRes.data as DbBankRow[]);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const saveChannel = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingChannel) return;
    const supabase = createClient();
    if (!supabase) return;

    setSaving(true);
    try {
      const payload = {
        kind: editingChannel.kind,
        label_ar: editingChannel.label_ar.trim(),
        label_en: editingChannel.label_en.trim() || editingChannel.label_ar.trim(),
        text_ar: editingChannel.text_ar.trim(),
        text_en: editingChannel.text_en.trim(),
        value: editingChannel.value.trim(),
        href: editingChannel.href?.trim() || null,
        is_external: editingChannel.is_external,
        sort_order: Number(editingChannel.sort_order) || 0,
      };

      const { error } = editingChannel.id
        ? await supabase.from("channels").update(payload).eq("id", editingChannel.id)
        : await supabase.from("channels").insert(payload);

      if (error) {
        showToast("تعذر حفظ قناة التواصل", { description: error.message });
        return;
      }

      await revalidatePublicSite(["/contact"]);
      showToast("تم حفظ قناة التواصل بنجاح");
      setEditingChannel(null);
      await loadAll();
    } finally {
      setSaving(false);
    }
  };

  const deleteChannel = async (ch: DbChannelRow) => {
    if (!window.confirm(`حذف القناة "${ch.label_ar}"؟`)) return;
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase.from("channels").delete().eq("id", ch.id);
    if (!error) {
      await revalidatePublicSite(["/contact"]);
      showToast("تم حذف قناة التواصل");
      await loadAll();
    }
  };

  const saveBank = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBank) return;
    const supabase = createClient();
    if (!supabase) return;

    setSaving(true);
    try {
      const payload = {
        bank_ar: editingBank.bank_ar.trim(),
        bank_en: editingBank.bank_en.trim() || editingBank.bank_ar.trim(),
        badge_ar: editingBank.badge_ar.trim(),
        badge_en: editingBank.badge_en.trim(),
        holder_ar: editingBank.holder_ar.trim(),
        holder_en: editingBank.holder_en.trim(),
        account: editingBank.account.trim(),
        iban: editingBank.iban.trim(),
        swift: editingBank.swift.trim(),
        type_ar: editingBank.type_ar.trim(),
        type_en: editingBank.type_en.trim(),
        note_ar: editingBank.note_ar.trim(),
        note_en: editingBank.note_en.trim(),
        sort_order: Number(editingBank.sort_order) || 0,
      };

      const { error } = editingBank.id
        ? await supabase.from("banks").update(payload).eq("id", editingBank.id)
        : await supabase.from("banks").insert(payload);

      if (error) {
        showToast("تعذر حفظ الحساب البنكي", { description: error.message });
        return;
      }

      await revalidatePublicSite(["/support"]);
      showToast("تم حفظ بيانات الحساب البنكي بنجاح");
      setEditingBank(null);
      await loadAll();
    } finally {
      setSaving(false);
    }
  };

  const deleteBank = async (bk: DbBankRow) => {
    if (!window.confirm(`حذف الحساب البنكي "${bk.bank_ar}"؟`)) return;
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase.from("banks").delete().eq("id", bk.id);
    if (!error) {
      await revalidatePublicSite(["/support"]);
      showToast("تم حذف الحساب البنكي");
      await loadAll();
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16 text-sm text-[#64748b]">
        <Loader2 className="me-2 h-5 w-5 animate-spin text-[#de8a10]" />
        <span>جاري تحميل قنوات التواصل والحسابات البنكية...</span>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Banks Section */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-[family-name:var(--font-readex)] text-xl font-bold text-[#052942]">
              الحسابات المصرفية الرسمية ({banks.length})
            </h2>
            <p className="mt-1 text-xs text-[#64748b]">
              الحسابات السودانية المعتمدة المعروضة في صفحة ادعمنا (/support).
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setEditingBank({
                bank_ar: "",
                bank_en: "",
                badge_ar: "",
                badge_en: "",
                holder_ar: "",
                holder_en: "",
                account: "",
                iban: "",
                swift: "",
                type_ar: "حساب مصرفي محلي",
                type_en: "Local Bank Account",
                note_ar: "يُرجى إرسال إشعار التحويل عبر واتساب الجمعية لتأكيد الاستلام.",
                note_en: "Please share your transfer receipt via our official WhatsApp.",
                sort_order: banks.length + 1,
              })
            }
            className="inline-flex items-center gap-2 rounded-lg bg-[#094267] px-4 py-2 text-xs font-semibold text-white hover:bg-[#052942]"
          >
            <Plus className="h-4 w-4 text-[#de8a10]" />
            <span>حساب بنكي جديد</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {banks.map((bank) => (
            <div
              key={bank.id}
              className="flex flex-col justify-between rounded-2xl border border-[#e2e8f0] bg-white p-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Landmark className="h-5 w-5 text-[#094267]" />
                  <span className="rounded bg-[#fef5e7] px-2 py-0.5 text-[11px] font-bold text-[#c47608]">
                    {bank.badge_ar || bank.type_ar}
                  </span>
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-readex)] text-sm font-bold text-[#052942]">
                  {bank.bank_ar}
                </h3>
                <p
                  dir="ltr"
                  className="tabular-nums mt-2 rounded-lg bg-[#f8fafc] px-3 py-2 text-center font-[family-name:var(--font-readex)] text-lg font-bold text-[#094267]"
                >
                  {bank.account}
                </p>
                <p className="mt-2 text-xs font-semibold text-[#0f172a]">{bank.holder_ar}</p>
                <p dir="ltr" className="text-[11px] text-[#64748b]">
                  {bank.holder_en}
                </p>
              </div>
              <div className="mt-4 flex justify-end gap-2 border-t border-[#e2e8f0] pt-3">
                <button
                  type="button"
                  onClick={() => setEditingBank({ ...bank })}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-1.5 text-xs font-semibold text-[#094267]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>تعديل</span>
                </button>
                <button
                  type="button"
                  onClick={() => deleteBank(bank)}
                  className="rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-700"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Channels Section */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-[family-name:var(--font-readex)] text-xl font-bold text-[#052942]">
              قنوات التواصل الرسمية ({channels.length})
            </h2>
            <p className="mt-1 text-xs text-[#64748b]">
              الهاتف، واتساب، البريد الإلكتروني، أوقات الدوام، والمنصات الرسمية في صفحة اتصل بنا (/contact).
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setEditingChannel({
                kind: "phone",
                label_ar: "",
                label_en: "",
                text_ar: "",
                text_en: "",
                value: "",
                href: null,
                is_external: false,
                sort_order: channels.length + 1,
              })
            }
            className="inline-flex items-center gap-2 rounded-lg bg-[#094267] px-4 py-2 text-xs font-semibold text-white hover:bg-[#052942]"
          >
            <Plus className="h-4 w-4 text-[#de8a10]" />
            <span>قناة تواصل جديدة</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {channels.map((ch) => (
            <div
              key={ch.id}
              className="flex flex-col justify-between rounded-2xl border border-[#e2e8f0] bg-white p-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Phone className="h-4 w-4 text-[#de8a10]" />
                  <span className="rounded bg-[#eef5f9] px-2 py-0.5 text-[10px] font-bold text-[#094267]">
                    {CHANNEL_KINDS.find((k) => k.value === ch.kind)?.label ?? ch.kind}
                  </span>
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-readex)] text-sm font-bold text-[#052942]">
                  {ch.label_ar}
                </h3>
                <p className="mt-1 text-xs text-[#64748b]">{ch.text_ar}</p>
                <p dir="ltr" className="mt-2 truncate font-mono text-xs font-bold text-[#094267]">
                  {ch.value}
                </p>
              </div>
              <div className="mt-4 flex justify-end gap-2 border-t border-[#e2e8f0] pt-3">
                <button
                  type="button"
                  onClick={() => setEditingChannel({ ...ch })}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-1.5 text-xs font-semibold text-[#094267]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>تعديل</span>
                </button>
                <button
                  type="button"
                  onClick={() => deleteChannel(ch)}
                  className="rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-700"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bank Modal */}
      {editingBank && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#052942]/70 p-4 backdrop-blur-sm sm:py-8">
          <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#e2e8f0] bg-[#f8fafc] px-6 py-4">
              <h3 className="font-[family-name:var(--font-readex)] text-base font-bold text-[#052942]">
                {editingBank.id ? "تعديل الحساب البنكي" : "إضافة حساب بنكي"}
              </h3>
              <button
                type="button"
                onClick={() => setEditingBank(null)}
                className="rounded-lg p-1.5 text-[#64748b]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={saveBank} className="space-y-4 p-6">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="اسم البنك (عربي)"
                  value={editingBank.bank_ar}
                  onChange={(e) => setEditingBank({ ...editingBank, bank_ar: e.target.value })}
                  className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  required
                  dir="ltr"
                  placeholder="Bank Name (EN)"
                  value={editingBank.bank_en}
                  onChange={(e) => setEditingBank({ ...editingBank, bank_en: e.target.value })}
                  className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  placeholder="الشارة (مثل: بنكك / فوري / أوكاش)"
                  value={editingBank.badge_ar}
                  onChange={(e) => setEditingBank({ ...editingBank, badge_ar: e.target.value })}
                  className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  dir="ltr"
                  placeholder="Badge (EN)"
                  value={editingBank.badge_en}
                  onChange={(e) => setEditingBank({ ...editingBank, badge_en: e.target.value })}
                  className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  required
                  dir="ltr"
                  placeholder="Account Number"
                  value={editingBank.account}
                  onChange={(e) => setEditingBank({ ...editingBank, account: e.target.value })}
                  className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs font-bold"
                />
                <input
                  type="text"
                  dir="ltr"
                  placeholder="IBAN (اختياري)"
                  value={editingBank.iban}
                  onChange={(e) => setEditingBank({ ...editingBank, iban: e.target.value })}
                  className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  required
                  placeholder="اسم صاحب الحساب (عربي)"
                  value={editingBank.holder_ar}
                  onChange={(e) => setEditingBank({ ...editingBank, holder_ar: e.target.value })}
                  className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  required
                  dir="ltr"
                  placeholder="Account Holder (EN)"
                  value={editingBank.holder_en}
                  onChange={(e) => setEditingBank({ ...editingBank, holder_en: e.target.value })}
                  className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  dir="ltr"
                  placeholder="SWIFT Code (اختياري)"
                  value={editingBank.swift}
                  onChange={(e) => setEditingBank({ ...editingBank, swift: e.target.value })}
                  className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  placeholder="نوع الحساب (عربي)"
                  value={editingBank.type_ar}
                  onChange={(e) => setEditingBank({ ...editingBank, type_ar: e.target.value })}
                  className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                />
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <textarea
                  rows={2}
                  placeholder="ملاحظة (عربي)"
                  value={editingBank.note_ar}
                  onChange={(e) => setEditingBank({ ...editingBank, note_ar: e.target.value })}
                  className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                />
                <textarea
                  rows={2}
                  dir="ltr"
                  placeholder="Note (EN)"
                  value={editingBank.note_en}
                  onChange={(e) => setEditingBank({ ...editingBank, note_en: e.target.value })}
                  className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                />
              </div>
              <div className="flex justify-end gap-2 border-t border-[#e2e8f0] pt-4">
                <button
                  type="button"
                  onClick={() => setEditingBank(null)}
                  className="rounded-lg border border-[#e2e8f0] px-4 py-2 text-xs font-semibold"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#094267] px-5 py-2 text-xs font-semibold text-white"
                >
                  {saving && <Loader2 className="h-3.5 w-3.5 animate-spin text-[#de8a10]" />}
                  <span>حفظ الحساب</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Channel Modal */}
      {editingChannel && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#052942]/70 p-4 backdrop-blur-sm sm:py-8">
          <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#e2e8f0] bg-[#f8fafc] px-6 py-4">
              <h3 className="font-[family-name:var(--font-readex)] text-base font-bold text-[#052942]">
                {editingChannel.id ? "تعديل قناة التواصل" : "إضافة قناة تواصل"}
              </h3>
              <button
                type="button"
                onClick={() => setEditingChannel(null)}
                className="rounded-lg p-1.5 text-[#64748b]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={saveChannel} className="space-y-4 p-6">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <select
                  value={editingChannel.kind}
                  onChange={(e) => setEditingChannel({ ...editingChannel, kind: e.target.value })}
                  className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs font-semibold"
                >
                  {CHANNEL_KINDS.map((k) => (
                    <option key={k.value} value={k.value}>
                      {k.label}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  required
                  dir="ltr"
                  placeholder="القيمة الظاهرة (رقم / إيميل / رابط)"
                  value={editingChannel.value}
                  onChange={(e) => setEditingChannel({ ...editingChannel, value: e.target.value })}
                  className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  required
                  placeholder="التسمية (عربي)"
                  value={editingChannel.label_ar}
                  onChange={(e) => setEditingChannel({ ...editingChannel, label_ar: e.target.value })}
                  className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  required
                  dir="ltr"
                  placeholder="Label (EN)"
                  value={editingChannel.label_en}
                  onChange={(e) => setEditingChannel({ ...editingChannel, label_en: e.target.value })}
                  className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  placeholder="وصف مختصر (عربي)"
                  value={editingChannel.text_ar}
                  onChange={(e) => setEditingChannel({ ...editingChannel, text_ar: e.target.value })}
                  className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  dir="ltr"
                  placeholder="Short description (EN)"
                  value={editingChannel.text_en}
                  onChange={(e) => setEditingChannel({ ...editingChannel, text_en: e.target.value })}
                  className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                />
              </div>
              <input
                type="text"
                dir="ltr"
                placeholder="الرابط المباشر اختياري (tel:, mailto:, https://...)"
                value={editingChannel.href || ""}
                onChange={(e) => setEditingChannel({ ...editingChannel, href: e.target.value })}
                className="w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
              />
              <div className="flex justify-end gap-2 border-t border-[#e2e8f0] pt-4">
                <button
                  type="button"
                  onClick={() => setEditingChannel(null)}
                  className="rounded-lg border border-[#e2e8f0] px-4 py-2 text-xs font-semibold"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#094267] px-5 py-2 text-xs font-semibold text-white"
                >
                  {saving && <Loader2 className="h-3.5 w-3.5 animate-spin text-[#de8a10]" />}
                  <span>حفظ القناة</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
