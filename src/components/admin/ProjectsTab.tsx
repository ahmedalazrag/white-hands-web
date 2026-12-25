"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Eye,
  EyeOff,
  Loader2,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useToast } from "@/context/ToastContext";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { revalidatePublicSite, slugify } from "@/components/admin/admin-utils";
import type { DbSectorId, ProjectStatus } from "@/types/institutional";

interface DbProjectRow {
  id: string;
  slug: string;
  sector: DbSectorId;
  status: ProjectStatus;
  title_ar: string;
  title_en: string;
  summary_ar: string;
  summary_en: string;
  location_ar: string;
  location_en: string;
  timeline_ar: string;
  timeline_en: string;
  partner_ar: string;
  partner_en: string;
  target_ar: string;
  target_en: string;
  objectives_ar: string[];
  objectives_en: string[];
  cover_image_url: string | null;
  featured: boolean;
  year_sort: number;
  sort_order: number;
  is_published: boolean;
}

const SECTOR_AR: Record<DbSectorId, string> = {
  relief: "الإغاثة والأمن الغذائي",
  health: "الرعاية والتوعية الصحية",
  education: "التعليم",
  empowerment: "التمكين الاقتصادي",
};

const STATUS_AR: Record<ProjectStatus, string> = {
  ongoing: "مستمر",
  completed: "مكتمل",
  periodic: "موسمي / دوري",
};

const EMPTY_PROJECT: Omit<DbProjectRow, "id"> = {
  slug: "",
  sector: "relief",
  status: "ongoing",
  title_ar: "",
  title_en: "",
  summary_ar: "",
  summary_en: "",
  location_ar: "ولاية القضارف",
  location_en: "Gedaref State",
  timeline_ar: "2026",
  timeline_en: "2026",
  partner_ar: "جمعية أيادي بيضاء الخيرية",
  partner_en: "White Hands Charity Association",
  target_ar: "",
  target_en: "",
  objectives_ar: [""],
  objectives_en: [""],
  cover_image_url: null,
  featured: false,
  year_sort: 2026,
  sort_order: 15,
  is_published: true,
};

export function ProjectsTab() {
  const { showToast } = useToast();
  const [projects, setProjects] = useState<DbProjectRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sectorFilter, setSectorFilter] = useState<DbSectorId | "all">("all");
  const [editing, setEditing] = useState<(Omit<DbProjectRow, "id"> & { id?: string }) | null>(null);
  const [saving, setSaving] = useState(false);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    if (!supabase) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) {
      showToast("تعذر تحميل المشاريع", { description: error.message });
    } else if (data) {
      setProjects(data as DbProjectRow[]);
    }
    setLoading(false);
  }, [showToast]);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      if (sectorFilter !== "all" && p.sector !== sectorFilter) return false;
      if (!q) return true;
      return (
        p.title_ar.toLowerCase().includes(q) ||
        p.title_en.toLowerCase().includes(q) ||
        p.partner_ar.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q)
      );
    });
  }, [projects, search, sectorFilter]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const supabase = createClient();
    if (!supabase) return;

    setSaving(true);
    try {
      const slug = editing.slug.trim() || slugify(editing.title_en || editing.title_ar, "project");
      const payload = {
        slug,
        sector: editing.sector,
        status: editing.status,
        title_ar: editing.title_ar.trim(),
        title_en: editing.title_en.trim() || editing.title_ar.trim(),
        summary_ar: editing.summary_ar.trim(),
        summary_en: editing.summary_en.trim(),
        location_ar: editing.location_ar.trim(),
        location_en: editing.location_en.trim(),
        timeline_ar: editing.timeline_ar.trim(),
        timeline_en: editing.timeline_en.trim(),
        partner_ar: editing.partner_ar.trim(),
        partner_en: editing.partner_en.trim(),
        target_ar: editing.target_ar.trim(),
        target_en: editing.target_en.trim(),
        objectives_ar: editing.objectives_ar.map((o) => o.trim()).filter(Boolean),
        objectives_en: editing.objectives_en.map((o) => o.trim()).filter(Boolean),
        cover_image_url: editing.cover_image_url || null,
        featured: editing.featured,
        year_sort: Number(editing.year_sort) || 2026,
        sort_order: Number(editing.sort_order) || 0,
        is_published: editing.is_published,
      };

      const { error } = editing.id
        ? await supabase.from("projects").update(payload).eq("id", editing.id)
        : await supabase.from("projects").insert(payload);

      if (error) {
        showToast("تعذر حفظ المشروع", { description: error.message });
        return;
      }

      await revalidatePublicSite(["/", "/projects", `/projects/${slug}`, "/programs", "/impact"]);
      showToast(editing.id ? "تم تحديث المشروع ونشره" : "تمت إضافة المشروع بنجاح");
      setEditing(null);
      await loadProjects();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (project: DbProjectRow) => {
    if (!window.confirm(`هل أنت متأكد من حذف المشروع "${project.title_ar}" نهائياً؟`)) return;
    const supabase = createClient();
    if (!supabase) return;

    const { error } = await supabase.from("projects").delete().eq("id", project.id);
    if (error) {
      showToast("تعذر حذف المشروع", { description: error.message });
      return;
    }
    await revalidatePublicSite(["/", "/projects", "/programs", "/impact"]);
    showToast("تم حذف المشروع بنجاح");
    await loadProjects();
  };

  const togglePublish = async (project: DbProjectRow) => {
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase
      .from("projects")
      .update({ is_published: !project.is_published })
      .eq("id", project.id);
    if (!error) {
      await revalidatePublicSite(["/", "/projects"]);
      setProjects((prev) =>
        prev.map((p) => (p.id === project.id ? { ...p, is_published: !p.is_published } : p))
      );
      showToast(project.is_published ? "تم إخفاء المشروع مؤقتاً" : "تم نشر المشروع للجمهور");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-[family-name:var(--font-readex)] text-xl font-bold text-[#052942]">
            إدارة المشاريع الميدانية ({projects.length})
          </h2>
          <p className="mt-1 text-xs text-[#64748b]">
            إضافة وتعديل وحذف المشاريع، ورفع صور الغلاف بصيغة WebP وتحديث الأهداف ثنائية اللغة.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            setEditing({
              ...EMPTY_PROJECT,
              sort_order: projects.length + 1,
            })
          }
          className="inline-flex items-center gap-2 rounded-lg bg-[#094267] px-4 py-2.5 font-[family-name:var(--font-readex)] text-xs font-semibold text-white hover:bg-[#052942]"
        >
          <Plus className="h-4 w-4 text-[#de8a10]" />
          <span>مشروع جديد</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-[#e2e8f0] bg-white p-3.5">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748b]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ابحث باسم المشروع أو الشريك..."
            className="w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] py-2 pe-3 ps-9 text-xs focus:border-[#094267] focus:bg-white focus:outline-none"
          />
        </div>

        <select
          value={sectorFilter}
          onChange={(e) => setSectorFilter(e.target.value as DbSectorId | "all")}
          className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs font-semibold text-[#052942]"
        >
          <option value="all">جميع القطاعات</option>
          <option value="relief">{SECTOR_AR.relief}</option>
          <option value="health">{SECTOR_AR.health}</option>
          <option value="education">{SECTOR_AR.education}</option>
          <option value="empowerment">{SECTOR_AR.empowerment}</option>
        </select>
      </div>

      {/* List */}
      {loading ? (
        <div className="flex items-center justify-center py-16 text-sm text-[#64748b]">
          <Loader2 className="me-2 h-5 w-5 animate-spin text-[#de8a10]" />
          <span>جاري تحميل المشاريع...</span>
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-12 text-center text-sm text-[#64748b]">
          لا توجد مشاريع مطابقة حالياً.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {filtered.map((project) => (
            <div
              key={project.id}
              className="flex flex-col justify-between rounded-2xl border border-[#e2e8f0] bg-white p-5 transition-colors hover:border-[#094267]/30"
            >
              <div className="flex items-start gap-4">
                {project.cover_image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.cover_image_url}
                    alt={project.title_ar}
                    className="h-16 w-20 shrink-0 rounded-lg border border-[#e2e8f0] object-cover"
                  />
                ) : (
                  <div className="flex h-16 w-20 shrink-0 items-center justify-center rounded-lg bg-[#eef5f9] font-[family-name:var(--font-readex)] text-[10px] font-bold text-[#094267]">
                    بدون صورة
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded bg-[#eef5f9] px-2 py-0.5 text-[10px] font-bold text-[#094267]">
                      {SECTOR_AR[project.sector]}
                    </span>
                    <span className="rounded bg-[#fef5e7] px-2 py-0.5 text-[10px] font-bold text-[#c47608]">
                      {STATUS_AR[project.status]}
                    </span>
                    {project.featured && (
                      <span className="inline-flex items-center gap-0.5 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                        <Star className="h-2.5 w-2.5 fill-amber-500 text-amber-500" />
                        <span>مميز</span>
                      </span>
                    )}
                    {!project.is_published && (
                      <span className="rounded bg-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                        مسودة
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 font-[family-name:var(--font-readex)] text-sm font-bold text-[#052942]">
                    {project.title_ar}
                  </h3>
                  <p className="mt-0.5 truncate text-xs text-[#64748b]">
                    {project.partner_ar} • {project.timeline_ar}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#e2e8f0] pt-3">
                <span dir="ltr" className="truncate text-[11px] text-[#64748b]">
                  /{project.slug}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => togglePublish(project)}
                    title={project.is_published ? "إخفاء" : "نشر"}
                    className="rounded-lg border border-[#e2e8f0] p-1.5 text-[#334155] hover:bg-[#f8fafc]"
                  >
                    {project.is_published ? (
                      <Eye className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <EyeOff className="h-3.5 w-3.5 text-slate-400" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setEditing({
                        ...project,
                        objectives_ar:
                          project.objectives_ar?.length > 0 ? project.objectives_ar : [""],
                        objectives_en:
                          project.objectives_en?.length > 0 ? project.objectives_en : [""],
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-1.5 text-xs font-semibold text-[#094267] hover:bg-[#eef5f9]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>تعديل</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(project)}
                    className="rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-700 hover:bg-red-100"
                    title="حذف"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Editor Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#052942]/70 p-4 backdrop-blur-sm sm:py-8">
          <div className="w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#e2e8f0] bg-[#f8fafc] px-6 py-4">
              <h3 className="font-[family-name:var(--font-readex)] text-base font-bold text-[#052942]">
                {editing.id ? "تعديل المشروع الميداني" : "إضافة مشروع ميداني جديد"}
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
                folder="projects"
                value={editing.cover_image_url}
                onChange={(url) =>
                  setEditing((prev) => (prev ? { ...prev, cover_image_url: url || null } : null))
                }
                label="صورة غلاف المشروع (اختياري)"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-bold text-[#052942]">القطاع *</label>
                  <select
                    value={editing.sector}
                    onChange={(e) =>
                      setEditing({ ...editing, sector: e.target.value as DbSectorId })
                    }
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm"
                  >
                    <option value="relief">{SECTOR_AR.relief}</option>
                    <option value="health">{SECTOR_AR.health}</option>
                    <option value="education">{SECTOR_AR.education}</option>
                    <option value="empowerment">{SECTOR_AR.empowerment}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#052942]">الحالة *</label>
                  <select
                    value={editing.status}
                    onChange={(e) =>
                      setEditing({ ...editing, status: e.target.value as ProjectStatus })
                    }
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm"
                  >
                    <option value="ongoing">{STATUS_AR.ongoing}</option>
                    <option value="completed">{STATUS_AR.completed}</option>
                    <option value="periodic">{STATUS_AR.periodic}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#052942]">
                    الرابط المختصر (Slug)
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={editing.slug}
                    onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                    placeholder="auto-generated-from-title"
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#052942]">عنوان المشروع (عربي) *</label>
                  <input
                    type="text"
                    required
                    value={editing.title_ar}
                    onChange={(e) => setEditing({ ...editing, title_ar: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#052942]">Project Title (EN) *</label>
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
                  <label className="block text-xs font-bold text-[#052942]">الملخص التنفيذي (عربي) *</label>
                  <textarea
                    rows={3}
                    required
                    value={editing.summary_ar}
                    onChange={(e) => setEditing({ ...editing, summary_ar: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#052942]">Executive Summary (EN)</label>
                  <textarea
                    rows={3}
                    dir="ltr"
                    value={editing.summary_en}
                    onChange={(e) => setEditing({ ...editing, summary_en: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="الموقع / نطاق التنفيذ (عربي)"
                  value={editing.location_ar}
                  onChange={(e) => setEditing({ ...editing, location_ar: e.target.value })}
                  className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  dir="ltr"
                  placeholder="Location (EN)"
                  value={editing.location_en}
                  onChange={(e) => setEditing({ ...editing, location_en: e.target.value })}
                  className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  placeholder="الفترة الزمنية (عربي) مثل 2024 – 2026"
                  value={editing.timeline_ar}
                  onChange={(e) => setEditing({ ...editing, timeline_ar: e.target.value })}
                  className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  dir="ltr"
                  placeholder="Timeline (EN) e.g. 2024–2026"
                  value={editing.timeline_en}
                  onChange={(e) => setEditing({ ...editing, timeline_en: e.target.value })}
                  className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  placeholder="الشريك / جهة التنفيذ (عربي)"
                  value={editing.partner_ar}
                  onChange={(e) => setEditing({ ...editing, partner_ar: e.target.value })}
                  className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  dir="ltr"
                  placeholder="Partner / Implementing Agency (EN)"
                  value={editing.partner_en}
                  onChange={(e) => setEditing({ ...editing, partner_en: e.target.value })}
                  className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  placeholder="الفئة المستهدفة (عربي)"
                  value={editing.target_ar}
                  onChange={(e) => setEditing({ ...editing, target_ar: e.target.value })}
                  className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  dir="ltr"
                  placeholder="Target Group (EN)"
                  value={editing.target_en}
                  onChange={(e) => setEditing({ ...editing, target_en: e.target.value })}
                  className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs"
                />
              </div>

              {/* Bilingual Objectives Editor */}
              <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#052942]">الأهداف والمخرجات (عربي)</span>
                    <button
                      type="button"
                      onClick={() =>
                        setEditing({ ...editing, objectives_ar: [...editing.objectives_ar, ""] })
                      }
                      className="text-xs font-semibold text-[#094267] hover:text-[#de8a10]"
                    >
                      + إضافة هدف
                    </button>
                  </div>
                  {editing.objectives_ar.map((obj, idx) => (
                    <div key={idx} className="flex items-center gap-1.5">
                      <input
                        type="text"
                        value={obj}
                        onChange={(e) => {
                          const next = [...editing.objectives_ar];
                          next[idx] = e.target.value;
                          setEditing({ ...editing, objectives_ar: next });
                        }}
                        className="flex-1 rounded-lg border border-[#e2e8f0] bg-white px-2.5 py-1.5 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setEditing({
                            ...editing,
                            objectives_ar: editing.objectives_ar.filter((_, i) => i !== idx),
                          })
                        }
                        className="p-1 text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#052942]">Objectives (EN)</span>
                    <button
                      type="button"
                      onClick={() =>
                        setEditing({ ...editing, objectives_en: [...editing.objectives_en, ""] })
                      }
                      className="text-xs font-semibold text-[#094267] hover:text-[#de8a10]"
                    >
                      + Add Objective
                    </button>
                  </div>
                  {editing.objectives_en.map((obj, idx) => (
                    <div key={idx} className="flex items-center gap-1.5">
                      <input
                        type="text"
                        dir="ltr"
                        value={obj}
                        onChange={(e) => {
                          const next = [...editing.objectives_en];
                          next[idx] = e.target.value;
                          setEditing({ ...editing, objectives_en: next });
                        }}
                        className="flex-1 rounded-lg border border-[#e2e8f0] bg-white px-2.5 py-1.5 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setEditing({
                            ...editing,
                            objectives_en: editing.objectives_en.filter((_, i) => i !== idx),
                          })
                        }
                        className="p-1 text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 border-t border-[#e2e8f0] pt-4">
                <label className="inline-flex items-center gap-2 text-xs font-bold text-[#052942]">
                  <input
                    type="checkbox"
                    checked={editing.is_published}
                    onChange={(e) => setEditing({ ...editing, is_published: e.target.checked })}
                    className="h-4 w-4 accent-[#094267]"
                  />
                  <span>منشور للجمهور</span>
                </label>

                <label className="inline-flex items-center gap-2 text-xs font-bold text-[#052942]">
                  <input
                    type="checkbox"
                    checked={editing.featured}
                    onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                    className="h-4 w-4 accent-[#de8a10]"
                  />
                  <span>عرض في الصفحة الرئيسية (مميز)</span>
                </label>

                <div className="flex items-center gap-2">
                  <label className="text-xs font-bold text-[#052942]">الترتيب:</label>
                  <input
                    type="number"
                    dir="ltr"
                    value={editing.sort_order}
                    onChange={(e) =>
                      setEditing({ ...editing, sort_order: Number(e.target.value) || 0 })
                    }
                    className="w-20 rounded-lg border border-[#e2e8f0] px-2 py-1 text-xs"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-[#e2e8f0] pt-4">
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
                  <span>حفظ المشروع</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
