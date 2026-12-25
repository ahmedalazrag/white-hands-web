"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Pencil,
  Plus,
  RefreshCw,
  Save,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useToast } from "@/context/ToastContext";
import {
  ACCOUNTABILITY_MECHANISMS,
  GOVERNANCE_UNITS,
} from "@/data/institutional-data";
import type {
  GovernanceItem,
  GovernanceLayout,
  GovernanceTier,
} from "@/types/institutional";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { revalidatePublicSite, slugify } from "@/components/admin/admin-utils";

interface DbGovernanceUnitRow {
  id: string;
  parent_id: string | null;
  tier: GovernanceTier;
  title_ar: string;
  title_en: string;
  description_ar: string;
  description_en: string;
  responsibilities_ar: string[];
  responsibilities_en: string[];
  head_name_ar: string;
  head_name_en: string;
  head_title_ar: string;
  head_title_en: string;
  head_photo_url: string;
  sort_order: number;
  is_active: boolean;
}

interface UnitFormState {
  id: string;
  isNew: boolean;
  parent_id: string;
  tier: GovernanceTier;
  title_ar: string;
  title_en: string;
  description_ar: string;
  description_en: string;
  responsibilities_ar_text: string;
  responsibilities_en_text: string;
  head_name_ar: string;
  head_name_en: string;
  head_title_ar: string;
  head_title_en: string;
  head_photo_url: string;
  sort_order: number;
  is_active: boolean;
}

const TIER_OPTIONS: Array<{ value: GovernanceTier; label: string }> = [
  { value: "executive", label: "قيادة عليا (Executive)" },
  { value: "department", label: "إدارة تنفيذية (Department)" },
  { value: "unit", label: "وحدة أو لجنة (Unit)" },
];

const LAYOUT_OPTIONS: Array<{
  id: GovernanceLayout;
  title: string;
  subtitle: string;
}> = [
  {
    id: "tree",
    title: "هيكل هرمي شجري",
    subtitle: "مخطط هرمي يربط القيادة العليا بالإدارات والوحدات التابعة بخطوط تنظيمية",
  },
  {
    id: "grid",
    title: "شبكة الإدارات",
    subtitle: "بطاقات مؤسسية مرقّمة (01، 02...) تستعرض المهام والقيادات بوضوح",
  },
  {
    id: "compact",
    title: "قائمة مضغوطة",
    subtitle: "قائمة قابلة للطي والتوسيع (Accordion) مثالية للهياكل الكبيرة والمتوسعة",
  },
];

function fallbackUnitsToDbRows(): DbGovernanceUnitRow[] {
  return GOVERNANCE_UNITS.map((u) => ({
    id: u.id,
    parent_id: u.parentId,
    tier: u.tier,
    title_ar: u.title.ar,
    title_en: u.title.en,
    description_ar: u.description.ar,
    description_en: u.description.en,
    responsibilities_ar: u.responsibilities.ar,
    responsibilities_en: u.responsibilities.en,
    head_name_ar: u.headName?.ar ?? "",
    head_name_en: u.headName?.en ?? "",
    head_title_ar: u.headTitle?.ar ?? "",
    head_title_en: u.headTitle?.en ?? "",
    head_photo_url: u.headPhotoUrl ?? "",
    sort_order: u.sortOrder,
    is_active: u.isActive,
  }));
}

function LayoutPreviewSvg({ id, active }: { id: GovernanceLayout; active: boolean }) {
  const stroke = active ? "#de8a10" : "#94a3b8";
  const fillPrimary = active ? "#052942" : "#cbd5e1";
  const fillSoft = active ? "#eef5f9" : "#f1f5f9";

  if (id === "tree") {
    return (
      <svg viewBox="0 0 120 56" className="h-12 w-24" aria-hidden="true">
        <rect x="40" y="4" width="40" height="12" rx="3" fill={fillPrimary} />
        <line x1="60" y1="16" x2="60" y2="26" stroke={stroke} strokeWidth="1.5" />
        <line x1="22" y1="26" x2="98" y2="26" stroke={stroke} strokeWidth="1.5" />
        <line x1="22" y1="26" x2="22" y2="33" stroke={stroke} strokeWidth="1.5" />
        <line x1="60" y1="26" x2="60" y2="33" stroke={stroke} strokeWidth="1.5" />
        <line x1="98" y1="26" x2="98" y2="33" stroke={stroke} strokeWidth="1.5" />
        <rect x="8" y="33" width="28" height="10" rx="2.5" fill={fillSoft} stroke={stroke} />
        <rect x="46" y="33" width="28" height="10" rx="2.5" fill={fillSoft} stroke={stroke} />
        <rect x="84" y="33" width="28" height="10" rx="2.5" fill={fillSoft} stroke={stroke} />
        <line x1="22" y1="43" x2="22" y2="48" stroke={stroke} strokeWidth="1.2" />
        <rect x="11" y="48" width="22" height="6" rx="1.5" fill={stroke} opacity="0.55" />
      </svg>
    );
  }

  if (id === "grid") {
    return (
      <svg viewBox="0 0 120 56" className="h-12 w-24" aria-hidden="true">
        <rect x="8" y="6" width="32" height="19" rx="3" fill={fillPrimary} />
        <rect x="44" y="6" width="32" height="19" rx="3" fill={fillSoft} stroke={stroke} />
        <rect x="80" y="6" width="32" height="19" rx="3" fill={fillSoft} stroke={stroke} />
        <rect x="8" y="30" width="32" height="19" rx="3" fill={fillSoft} stroke={stroke} />
        <rect x="44" y="30" width="32" height="19" rx="3" fill={fillSoft} stroke={stroke} />
        <rect x="80" y="30" width="32" height="19" rx="3" fill={fillSoft} stroke={stroke} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 56" className="h-12 w-24" aria-hidden="true">
      <rect x="10" y="6" width="100" height="14" rx="3" fill={fillPrimary} />
      <rect x="10" y="24" width="100" height="8" rx="2" fill={fillSoft} stroke={stroke} />
      <rect x="10" y="35" width="100" height="8" rx="2" fill={fillSoft} stroke={stroke} />
      <rect x="10" y="46" width="100" height="7" rx="2" fill={fillSoft} stroke={stroke} />
    </svg>
  );
}

export function GovernanceTab() {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [migrationMissing, setMigrationMissing] = useState(false);

  const [layout, setLayout] = useState<GovernanceLayout>("tree");
  const [charterUrl, setCharterUrl] = useState("");
  const [savingSettings, setSavingSettings] = useState(false);

  const [units, setUnits] = useState<DbGovernanceUnitRow[]>([]);
  const [editingUnit, setEditingUnit] = useState<UnitFormState | null>(null);
  const [savingUnit, setSavingUnit] = useState(false);

  const [mechanisms, setMechanisms] = useState<GovernanceItem[]>(
    ACCOUNTABILITY_MECHANISMS
  );
  const [savingMechanisms, setSavingMechanisms] = useState(false);

  const loadGovernance = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    if (!supabase) {
      setUnits(fallbackUnitsToDbRows());
      setMechanisms(ACCOUNTABILITY_MECHANISMS);
      setLoading(false);
      return;
    }

    const [settingsRes, unitsRes] = await Promise.all([
      supabase
        .from("site_settings")
        .select("governance_layout, governance_charter_url, accountability_mechanisms")
        .eq("id", "main")
        .maybeSingle(),
      supabase
        .from("governance_units")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true }),
    ]);

    const missing = Boolean(settingsRes.error || unitsRes.error);
    setMigrationMissing(missing);

    if (!settingsRes.error && settingsRes.data) {
      const l = settingsRes.data.governance_layout;
      if (l === "tree" || l === "grid" || l === "compact") setLayout(l);
      setCharterUrl(String(settingsRes.data.governance_charter_url || ""));
      if (
        Array.isArray(settingsRes.data.accountability_mechanisms) &&
        settingsRes.data.accountability_mechanisms.length > 0
      ) {
        setMechanisms(
          settingsRes.data.accountability_mechanisms as GovernanceItem[]
        );
      } else {
        setMechanisms(ACCOUNTABILITY_MECHANISMS);
      }
    } else {
      setMechanisms(ACCOUNTABILITY_MECHANISMS);
    }

    if (!unitsRes.error && Array.isArray(unitsRes.data)) {
      setUnits(
        unitsRes.data.length > 0
          ? (unitsRes.data as DbGovernanceUnitRow[])
          : fallbackUnitsToDbRows()
      );
    } else {
      setUnits(fallbackUnitsToDbRows());
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    loadGovernance();
  }, [loadGovernance]);

  const handleSaveLayoutAndCharter = async (nextLayout?: GovernanceLayout) => {
    const supabase = createClient();
    if (!supabase) return;
    const chosenLayout = nextLayout ?? layout;
    if (nextLayout) setLayout(nextLayout);

    setSavingSettings(true);
    try {
      const { error } = await supabase.from("site_settings").upsert({
        id: "main",
        governance_layout: chosenLayout,
        governance_charter_url: charterUrl.trim(),
      });

      if (error) {
        showToast("تعذر حفظ إعدادات الحوكمة", {
          description:
            "تأكد من تشغيل ملف supabase/migration_governance.sql في Supabase SQL Editor أولاً.",
        });
        return;
      }

      await revalidatePublicSite(["/about", "/"]);
      showToast("تم حفظ نمط عرض الهيكل الإداري وتحديث صفحة من نحن فوراً");
    } finally {
      setSavingSettings(false);
    }
  };

  const openCreateUnit = () => {
    const defaultParent =
      units.find((u) => u.tier === "executive")?.id ?? units[0]?.id ?? "";
    setEditingUnit({
      id: "",
      isNew: true,
      parent_id: defaultParent,
      tier: "department",
      title_ar: "",
      title_en: "",
      description_ar: "",
      description_en: "",
      responsibilities_ar_text: "",
      responsibilities_en_text: "",
      head_name_ar: "",
      head_name_en: "",
      head_title_ar: "",
      head_title_en: "",
      head_photo_url: "",
      sort_order: units.length + 1,
      is_active: true,
    });
  };

  const openEditUnit = (row: DbGovernanceUnitRow) => {
    setEditingUnit({
      id: row.id,
      isNew: false,
      parent_id: row.parent_id ?? "",
      tier: row.tier,
      title_ar: row.title_ar,
      title_en: row.title_en,
      description_ar: row.description_ar,
      description_en: row.description_en,
      responsibilities_ar_text: (row.responsibilities_ar ?? []).join("\n"),
      responsibilities_en_text: (row.responsibilities_en ?? []).join("\n"),
      head_name_ar: row.head_name_ar ?? "",
      head_name_en: row.head_name_en ?? "",
      head_title_ar: row.head_title_ar ?? "",
      head_title_en: row.head_title_en ?? "",
      head_photo_url: row.head_photo_url ?? "",
      sort_order: row.sort_order ?? 0,
      is_active: row.is_active !== false,
    });
  };

  const handleSaveUnit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUnit) return;
    const supabase = createClient();
    if (!supabase) return;

    const cleanTitleAr = editingUnit.title_ar.trim();
    const cleanTitleEn = editingUnit.title_en.trim() || cleanTitleAr;
    if (!cleanTitleAr) {
      showToast("يرجى إدخال اسم الإدارة أو الوحدة باللغة العربية");
      return;
    }

    const id = editingUnit.isNew
      ? slugify(cleanTitleEn || cleanTitleAr, "unit")
      : editingUnit.id;

    const payload: DbGovernanceUnitRow = {
      id,
      parent_id:
        editingUnit.parent_id && editingUnit.parent_id !== id
          ? editingUnit.parent_id
          : null,
      tier: editingUnit.tier,
      title_ar: cleanTitleAr,
      title_en: cleanTitleEn,
      description_ar: editingUnit.description_ar.trim(),
      description_en:
        editingUnit.description_en.trim() || editingUnit.description_ar.trim(),
      responsibilities_ar: editingUnit.responsibilities_ar_text
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean),
      responsibilities_en: editingUnit.responsibilities_en_text
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean),
      head_name_ar: editingUnit.head_name_ar.trim(),
      head_name_en: editingUnit.head_name_en.trim(),
      head_title_ar: editingUnit.head_title_ar.trim(),
      head_title_en: editingUnit.head_title_en.trim(),
      head_photo_url: editingUnit.head_photo_url.trim(),
      sort_order: Number(editingUnit.sort_order) || 0,
      is_active: editingUnit.is_active,
    };

    setSavingUnit(true);
    try {
      const { error } = await supabase.from("governance_units").upsert(payload);
      if (error) {
        showToast("تعذر حفظ الوحدة الإدارية", { description: error.message });
        return;
      }

      await revalidatePublicSite(["/about", "/"]);
      showToast(
        editingUnit.isNew
          ? "تمت إضافة الوحدة الإدارية ونشرها"
          : "تم تحديث بيانات الوحدة الإدارية"
      );
      setEditingUnit(null);
      await loadGovernance();
    } finally {
      setSavingUnit(false);
    }
  };

  const handleToggleActive = async (row: DbGovernanceUnitRow) => {
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase
      .from("governance_units")
      .update({ is_active: !row.is_active })
      .eq("id", row.id);
    if (error) {
      showToast("تعذر تحديث حالة الوحدة", { description: error.message });
      return;
    }
    await revalidatePublicSite(["/about", "/"]);
    showToast(row.is_active ? "تم إخفاء الوحدة مؤقتاً" : "تم تفعيل ظهور الوحدة");
    await loadGovernance();
  };

  const handleMoveUnit = async (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= units.length) return;
    const supabase = createClient();
    if (!supabase) return;

    const reordered = [...units];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(target, 0, moved);

    const updated = reordered.map((u, idx) => ({ ...u, sort_order: idx + 1 }));
    setUnits(updated);

    const updates = updated.map((u) =>
      supabase
        .from("governance_units")
        .update({ sort_order: u.sort_order })
        .eq("id", u.id)
    );
    const results = await Promise.all(updates);
    if (results.some((r) => r.error)) {
      showToast("تعذر حفظ الترتيب الجديد");
      await loadGovernance();
      return;
    }
    await revalidatePublicSite(["/about", "/"]);
    showToast("تم تحديث ترتيب الوحدات الإدارية");
  };

  const handleDeleteUnit = async (row: DbGovernanceUnitRow) => {
    if (!window.confirm(`هل أنت متأكد من حذف "${row.title_ar}" نهائياً؟`)) {
      return;
    }
    const supabase = createClient();
    if (!supabase) return;

    const { error } = await supabase
      .from("governance_units")
      .delete()
      .eq("id", row.id);
    if (error) {
      showToast("تعذر حذف الوحدة", { description: error.message });
      return;
    }
    await revalidatePublicSite(["/about", "/"]);
    showToast("تم حذف الوحدة الإدارية");
    await loadGovernance();
  };

  const handleAddMechanism = () => {
    const nextIdx = String(mechanisms.length + 1).padStart(2, "0");
    setMechanisms((prev) => [
      ...prev,
      {
        id: `acc-${Date.now().toString(36)}`,
        index: nextIdx,
        title: { ar: "", en: "" },
        description: { ar: "", en: "" },
      },
    ]);
  };

  const handleRemoveMechanism = (idx: number) => {
    setMechanisms((prev) =>
      prev
        .filter((_, i) => i !== idx)
        .map((m, i) => ({ ...m, index: String(i + 1).padStart(2, "0") }))
    );
  };

  const handleSaveMechanisms = async () => {
    const supabase = createClient();
    if (!supabase) return;
    setSavingMechanisms(true);
    try {
      const normalized = mechanisms
        .filter((m) => m.title.ar.trim() || m.title.en.trim())
        .map((m, idx) => ({
          ...m,
          index: String(idx + 1).padStart(2, "0"),
          title: {
            ar: m.title.ar.trim(),
            en: m.title.en.trim() || m.title.ar.trim(),
          },
          description: {
            ar: m.description.ar.trim(),
            en: m.description.en.trim() || m.description.ar.trim(),
          },
        }));

      const { error } = await supabase.from("site_settings").upsert({
        id: "main",
        accountability_mechanisms: normalized,
      });

      if (error) {
        showToast("تعذر حفظ آليات المساءلة", { description: error.message });
        return;
      }

      setMechanisms(normalized);
      await revalidatePublicSite(["/about", "/"]);
      showToast("تم حفظ آليات المساءلة وصون الكرامة وتحديث الموقع العام");
    } finally {
      setSavingMechanisms(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-sm text-[#64748b]">
        <Loader2 className="me-2 h-5 w-5 animate-spin text-[#de8a10]" />
        <span>جاري تحميل بيانات الحوكمة والهيكل الإداري...</span>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-[family-name:var(--font-readex)] text-xl font-bold text-[#052942]">
            استوديو الحوكمة والهيكل الإداري
          </h2>
          <p className="mt-1 text-xs text-[#64748b]">
            تحكّم في نمط عرض الهيكل التنظيمي، الإدارات والوحدات التابعة، القيادات، وآليات المساءلة على صفحة من نحن.
          </p>
        </div>
        <button
          type="button"
          onClick={loadGovernance}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#334155] hover:border-[#094267]/40"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>تحديث البيانات</span>
        </button>
      </div>

      {/* Helpful Migration Notice if SQL hasn't been executed yet */}
      {migrationMissing && (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-950">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div className="text-xs leading-relaxed">
            <p className="font-[family-name:var(--font-readex)] font-bold">
              تنبيه التفعيل السحابي: جدول الحوكمة غير مُنشأ بعد في قاعدة البيانات
            </p>
            <p className="mt-1">
              يتم عرض البيانات الافتراضية المعتمدة (5 وحدات و4 آليات مساءلة) حالياً. لتفعيل الحفظ المباشر، شغّل ملف{" "}
              <code dir="ltr" className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[11px]">
                supabase/migration_governance.sql
              </code>{" "}
              مرة واحدة في Supabase SQL Editor ثم اضغط &laquo;تحديث البيانات&raquo;.
            </p>
          </div>
        </div>
      )}

      {/* 1. LAYOUT MODE SWITCHER & GOVERNANCE CHARTER */}
      <div className="rounded-2xl border border-[#e2e8f0] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-[family-name:var(--font-readex)] text-base font-bold text-[#052942]">
              نمط عرض الهيكل الإداري في صفحة &laquo;من نحن&raquo;
            </h3>
            <p className="mt-0.5 text-xs text-[#64748b]">
              اختر طريقة العرض الأنسب لحجم الهيكل الإداري المعتمد حالياً.
            </p>
          </div>
          <button
            type="button"
            disabled={savingSettings}
            onClick={() => handleSaveLayoutAndCharter()}
            className="inline-flex items-center gap-2 rounded-lg bg-[#094267] px-4 py-2 font-[family-name:var(--font-readex)] text-xs font-semibold text-white hover:bg-[#052942] disabled:opacity-60"
          >
            {savingSettings ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin text-[#de8a10]" />
            ) : (
              <Save className="h-3.5 w-3.5 text-[#de8a10]" />
            )}
            <span>حفظ نمط العرض واللائحة</span>
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {LAYOUT_OPTIONS.map((option) => {
            const active = layout === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => handleSaveLayoutAndCharter(option.id)}
                className={`flex flex-col items-start rounded-xl border p-4 text-start transition-all ${
                  active
                    ? "border-[#094267] bg-[#eef5f9]/70 ring-1 ring-[#094267]/20"
                    : "border-[#e2e8f0] bg-[#f8fafc] hover:border-[#094267]/35 hover:bg-white"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <LayoutPreviewSvg id={option.id} active={active} />
                  {active && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#094267] px-2.5 py-0.5 font-[family-name:var(--font-readex)] text-[10px] font-bold text-white">
                      <CheckCircle2 className="h-3 w-3 text-[#de8a10]" />
                      <span>مفعّل</span>
                    </span>
                  )}
                </div>
                <p className="mt-3 font-[family-name:var(--font-readex)] text-sm font-bold text-[#052942]">
                  {option.title}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#64748b]">
                  {option.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-5 border-t border-[#e2e8f0] pt-5">
          <label className="block font-[family-name:var(--font-readex)] text-xs font-bold text-[#052942]">
            رابط لائحة الحوكمة أو الهيكل المعتمد PDF (اختياري)
          </label>
          <p className="mt-0.5 text-[11px] text-[#64748b]">
            في حال إضافة رابط ملف PDF، سيظهر زر تحميل رسمي تلقائياً داخل قسم الحوكمة بصفحة من نحن.
          </p>
          <input
            type="text"
            dir="ltr"
            value={charterUrl}
            onChange={(e) => setCharterUrl(e.target.value)}
            placeholder="https://... أو /governance-charter.pdf"
            className="mt-2 w-full max-w-xl rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3.5 py-2 text-xs text-[#0f172a] focus:border-[#094267] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* 2. ORGANIZATIONAL UNITS CRUD */}
      <div className="rounded-2xl border border-[#e2e8f0] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-[family-name:var(--font-readex)] text-base font-bold text-[#052942]">
              الإدارات والوحدات التنظيمية ({units.length})
            </h3>
            <p className="mt-0.5 text-xs text-[#64748b]">
              أضف أو عدّل الإدارات والوحدات واربط كل إدارة بالإدارة العليا التابعة لها لتحديث المخطط الشجري تلقائياً.
            </p>
          </div>
          <button
            type="button"
            onClick={openCreateUnit}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#de8a10] px-4 py-2 font-[family-name:var(--font-readex)] text-xs font-semibold text-white hover:bg-[#c47608]"
          >
            <Plus className="h-4 w-4" />
            <span>إضافة إدارة أو وحدة</span>
          </button>
        </div>

        <div className="mt-5 divide-y divide-[#e2e8f0] overflow-hidden rounded-xl border border-[#e2e8f0]">
          {units.map((unit, idx) => {
            const parentUnit = units.find((u) => u.id === unit.parent_id);
            const tierLabel =
              TIER_OPTIONS.find((t) => t.value === unit.tier)?.label ?? unit.tier;

            return (
              <div
                key={unit.id}
                className={`flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between ${
                  unit.is_active ? "bg-white" : "bg-[#f8fafc] opacity-70"
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      dir="ltr"
                      className="tabular-nums rounded bg-[#eef5f9] px-2 py-0.5 font-[family-name:var(--font-readex)] text-[11px] font-bold text-[#094267]"
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="font-[family-name:var(--font-readex)] text-sm font-bold text-[#052942]">
                      {unit.title_ar}
                    </span>
                    <span className="rounded-full bg-[#fef5e7] px-2.5 py-0.5 text-[10px] font-semibold text-[#c47608]">
                      {tierLabel}
                    </span>
                    {!unit.is_active && (
                      <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                        مخفي
                      </span>
                    )}
                  </div>
                  <p className="mt-1 line-clamp-1 text-xs text-[#64748b]">
                    {unit.description_ar}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#64748b]">
                    <span>
                      التبعية:{" "}
                      <strong className="text-[#094267]">
                        {parentUnit ? parentUnit.title_ar : "مستوى رئيسي أعلى"}
                      </strong>
                    </span>
                    {unit.head_name_ar && (
                      <span>
                        المسؤول: <strong className="text-[#052942]">{unit.head_name_ar}</strong>
                      </span>
                    )}
                    <span className="tabular-nums">
                      المهام: {(unit.responsibilities_ar ?? []).length}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => handleMoveUnit(idx, -1)}
                    title="تحريك لأعلى"
                    className="rounded-lg border border-[#e2e8f0] p-2 text-[#334155] hover:border-[#094267]/35 disabled:opacity-35"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === units.length - 1}
                    onClick={() => handleMoveUnit(idx, 1)}
                    title="تحريك لأسفل"
                    className="rounded-lg border border-[#e2e8f0] p-2 text-[#334155] hover:border-[#094267]/35 disabled:opacity-35"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggleActive(unit)}
                    title={unit.is_active ? "إخفاء" : "تفعيل"}
                    className="rounded-lg border border-[#e2e8f0] p-2 text-[#094267] hover:bg-[#eef5f9]"
                  >
                    {unit.is_active ? (
                      <Eye className="h-3.5 w-3.5" />
                    ) : (
                      <EyeOff className="h-3.5 w-3.5 text-slate-500" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEditUnit(unit)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#094267]/25 bg-[#eef5f9] px-3 py-1.5 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267] hover:bg-[#094267] hover:text-white"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>تعديل</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteUnit(unit)}
                    title="حذف"
                    className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-700 hover:bg-red-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* UNIT EDITOR MODAL */}
      {editingUnit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#052942]/70 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleSaveUnit}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#e2e8f0] bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#e2e8f0] pb-4">
              <h3 className="font-[family-name:var(--font-readex)] text-base font-bold text-[#052942]">
                {editingUnit.isNew
                  ? "إضافة إدارة أو وحدة تنظيمية جديدة"
                  : `تعديل: ${editingUnit.title_ar}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditingUnit(null)}
                className="rounded-lg p-1.5 text-[#64748b] hover:bg-[#f8fafc]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              {/* Hierarchy Tier & Parent */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-bold text-[#052942]">
                    المستوى الإداري *
                  </label>
                  <select
                    value={editingUnit.tier}
                    onChange={(e) =>
                      setEditingUnit({
                        ...editingUnit,
                        tier: e.target.value as GovernanceTier,
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs font-semibold text-[#052942]"
                  >
                    {TIER_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#052942]">
                    الإدارة التابع لها (للربط الشجري)
                  </label>
                  <select
                    value={editingUnit.parent_id}
                    onChange={(e) =>
                      setEditingUnit({ ...editingUnit, parent_id: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs font-semibold text-[#052942]"
                  >
                    <option value="">لا يوجد (مستوى قيادي أعلى)</option>
                    {units
                      .filter((u) => u.id !== editingUnit.id)
                      .map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.title_ar}
                        </option>
                      ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-bold text-[#052942]">
                      الترتيب
                    </label>
                    <input
                      type="number"
                      dir="ltr"
                      value={editingUnit.sort_order}
                      onChange={(e) =>
                        setEditingUnit({
                          ...editingUnit,
                          sort_order: Number(e.target.value) || 0,
                        })
                      }
                      className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs font-bold"
                    />
                  </div>
                  <label className="flex cursor-pointer items-end gap-2 pb-2 text-xs font-bold text-[#052942]">
                    <input
                      type="checkbox"
                      checked={editingUnit.is_active}
                      onChange={(e) =>
                        setEditingUnit({
                          ...editingUnit,
                          is_active: e.target.checked,
                        })
                      }
                      className="h-4 w-4 accent-[#094267]"
                    />
                    <span>نشط</span>
                  </label>
                </div>
              </div>

              {/* Titles */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#052942]">
                    اسم الإدارة / الوحدة (عربي) *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingUnit.title_ar}
                    onChange={(e) =>
                      setEditingUnit({ ...editingUnit, title_ar: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#052942]">
                    Unit / Department Name (EN) *
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    required
                    value={editingUnit.title_en}
                    onChange={(e) =>
                      setEditingUnit({ ...editingUnit, title_en: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              {/* Descriptions */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#052942]">
                    الوصف والاختصاص العام (عربي)
                  </label>
                  <textarea
                    rows={3}
                    value={editingUnit.description_ar}
                    onChange={(e) =>
                      setEditingUnit({
                        ...editingUnit,
                        description_ar: e.target.value,
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs leading-relaxed"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#052942]">
                    Description (EN)
                  </label>
                  <textarea
                    rows={3}
                    dir="ltr"
                    value={editingUnit.description_en}
                    onChange={(e) =>
                      setEditingUnit({
                        ...editingUnit,
                        description_en: e.target.value,
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs leading-relaxed"
                  />
                </div>
              </div>

              {/* Responsibilities */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#052942]">
                    المهام والمسؤوليات — سطر لكل مهمة (عربي)
                  </label>
                  <textarea
                    rows={4}
                    value={editingUnit.responsibilities_ar_text}
                    onChange={(e) =>
                      setEditingUnit({
                        ...editingUnit,
                        responsibilities_ar_text: e.target.value,
                      })
                    }
                    placeholder="أدخل كل مسؤولية في سطر مستقل..."
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs leading-relaxed"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#052942]">
                    Responsibilities — one per line (EN)
                  </label>
                  <textarea
                    rows={4}
                    dir="ltr"
                    value={editingUnit.responsibilities_en_text}
                    onChange={(e) =>
                      setEditingUnit({
                        ...editingUnit,
                        responsibilities_en_text: e.target.value,
                      })
                    }
                    placeholder="Enter one responsibility per line..."
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs leading-relaxed"
                  />
                </div>
              </div>

              {/* Optional Unit Head */}
              <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
                <p className="font-[family-name:var(--font-readex)] text-xs font-bold text-[#094267]">
                  مسؤول الإدارة / الوحدة (اختياري)
                </p>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    placeholder="اسم المسؤول (عربي)"
                    value={editingUnit.head_name_ar}
                    onChange={(e) =>
                      setEditingUnit({ ...editingUnit, head_name_ar: e.target.value })
                    }
                    className="rounded-lg border border-[#e2e8f0] bg-white px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    dir="ltr"
                    placeholder="Head Name (EN)"
                    value={editingUnit.head_name_en}
                    onChange={(e) =>
                      setEditingUnit({ ...editingUnit, head_name_en: e.target.value })
                    }
                    className="rounded-lg border border-[#e2e8f0] bg-white px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="المسمى الوظيفي (عربي)"
                    value={editingUnit.head_title_ar}
                    onChange={(e) =>
                      setEditingUnit({ ...editingUnit, head_title_ar: e.target.value })
                    }
                    className="rounded-lg border border-[#e2e8f0] bg-white px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    dir="ltr"
                    placeholder="Job Title (EN)"
                    value={editingUnit.head_title_en}
                    onChange={(e) =>
                      setEditingUnit({ ...editingUnit, head_title_en: e.target.value })
                    }
                    className="rounded-lg border border-[#e2e8f0] bg-white px-3 py-2 text-xs"
                  />
                </div>

                <div className="mt-4">
                  <ImageUploader
                    folder="governance"
                    value={editingUnit.head_photo_url}
                    onChange={(url) =>
                      setEditingUnit({ ...editingUnit, head_photo_url: url })
                    }
                    label="صورة شخصية لمسؤول الوحدة (اختياري)"
                    aspectHint="صورة مربعة 1:1"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-[#e2e8f0] pt-4">
              <button
                type="button"
                onClick={() => setEditingUnit(null)}
                className="rounded-lg border border-[#e2e8f0] px-4 py-2 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#334155]"
              >
                إلغاء
              </button>
              <button
                type="submit"
                disabled={savingUnit}
                className="inline-flex items-center gap-2 rounded-lg bg-[#094267] px-5 py-2 font-[family-name:var(--font-readex)] text-xs font-semibold text-white hover:bg-[#052942] disabled:opacity-60"
              >
                {savingUnit ? (
                  <Loader2 className="h-4 w-4 animate-spin text-[#de8a10]" />
                ) : (
                  <Save className="h-4 w-4 text-[#de8a10]" />
                )}
                <span>حفظ ونشر الوحدة</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 3. ACCOUNTABILITY & SAFEGUARDING MECHANISMS EDITOR */}
      <div className="rounded-2xl border border-[#e2e8f0] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="mt-0.5 h-5 w-5 text-[#de8a10]" />
            <div>
              <h3 className="font-[family-name:var(--font-readex)] text-base font-bold text-[#052942]">
                آليات المساءلة والرقابة وصون الكرامة ({mechanisms.length})
              </h3>
              <p className="mt-0.5 text-xs text-[#64748b]">
                تحرير الضوابط الرقابية ومعايير حماية المستفيدين المعروضة أسفل الهيكل الإداري.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleAddMechanism}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#094267]/25 bg-[#eef5f9] px-3 py-2 font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267] hover:bg-[#094267] hover:text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>إضافة آلية</span>
            </button>
            <button
              type="button"
              disabled={savingMechanisms}
              onClick={handleSaveMechanisms}
              className="inline-flex items-center gap-2 rounded-lg bg-[#094267] px-4 py-2 font-[family-name:var(--font-readex)] text-xs font-semibold text-white hover:bg-[#052942] disabled:opacity-60"
            >
              {savingMechanisms ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#de8a10]" />
              ) : (
                <Save className="h-3.5 w-3.5 text-[#de8a10]" />
              )}
              <span>حفظ آليات المساءلة</span>
            </button>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {mechanisms.map((mech, idx) => (
            <div
              key={mech.id || idx}
              className="space-y-3 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4"
            >
              <div className="flex items-center justify-between">
                <span
                  dir="ltr"
                  className="tabular-nums font-[family-name:var(--font-readex)] text-xs font-bold text-[#de8a10]"
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                {mechanisms.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveMechanism(idx)}
                    className="rounded p-1 text-red-600 hover:bg-red-50"
                    title="حذف الآلية"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="العنوان (عربي)"
                  value={mech.title.ar}
                  onChange={(e) =>
                    setMechanisms((prev) =>
                      prev.map((m, i) =>
                        i === idx
                          ? { ...m, title: { ...m.title, ar: e.target.value } }
                          : m
                      )
                    )
                  }
                  className="rounded-lg border border-[#e2e8f0] bg-white px-3 py-2 text-xs font-semibold"
                />
                <input
                  type="text"
                  dir="ltr"
                  placeholder="Title (EN)"
                  value={mech.title.en}
                  onChange={(e) =>
                    setMechanisms((prev) =>
                      prev.map((m, i) =>
                        i === idx
                          ? { ...m, title: { ...m.title, en: e.target.value } }
                          : m
                      )
                    )
                  }
                  className="rounded-lg border border-[#e2e8f0] bg-white px-3 py-2 text-xs font-semibold"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <textarea
                  rows={2}
                  placeholder="الوصف التفصيلي (عربي)"
                  value={mech.description.ar}
                  onChange={(e) =>
                    setMechanisms((prev) =>
                      prev.map((m, i) =>
                        i === idx
                          ? {
                              ...m,
                              description: {
                                ...m.description,
                                ar: e.target.value,
                              },
                            }
                          : m
                      )
                    )
                  }
                  className="rounded-lg border border-[#e2e8f0] bg-white px-3 py-2 text-xs leading-relaxed"
                />
                <textarea
                  rows={2}
                  dir="ltr"
                  placeholder="Detailed description (EN)"
                  value={mech.description.en}
                  onChange={(e) =>
                    setMechanisms((prev) =>
                      prev.map((m, i) =>
                        i === idx
                          ? {
                              ...m,
                              description: {
                                ...m.description,
                                en: e.target.value,
                              },
                            }
                          : m
                      )
                    )
                  }
                  className="rounded-lg border border-[#e2e8f0] bg-white px-3 py-2 text-xs leading-relaxed"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
