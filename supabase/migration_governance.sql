-- ============================================================================
-- White Hands Charity Association (جمعية أيادي بيضاء الخيرية)
-- Phase 2.5: Dynamic Governance & Organizational Structure Migration
-- Safe & Idempotent — Ready to run directly in Supabase SQL Editor
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. EXTEND `site_settings` WITH GOVERNANCE CONFIG COLUMNS
-- ----------------------------------------------------------------------------
ALTER TABLE public.site_settings
  ADD COLUMN IF NOT EXISTS governance_layout TEXT NOT NULL DEFAULT 'tree'
    CHECK (governance_layout IN ('tree', 'grid', 'compact'));

ALTER TABLE public.site_settings
  ADD COLUMN IF NOT EXISTS governance_charter_url TEXT NOT NULL DEFAULT '';

ALTER TABLE public.site_settings
  ADD COLUMN IF NOT EXISTS accountability_mechanisms JSONB NOT NULL DEFAULT '[]'::jsonb;

-- ----------------------------------------------------------------------------
-- 2. CREATE `governance_units` TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.governance_units (
  id TEXT PRIMARY KEY,
  parent_id TEXT REFERENCES public.governance_units(id) ON DELETE SET NULL,
  tier TEXT NOT NULL DEFAULT 'department'
    CHECK (tier IN ('executive', 'department', 'unit')),
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL,
  description_ar TEXT NOT NULL DEFAULT '',
  description_en TEXT NOT NULL DEFAULT '',
  responsibilities_ar TEXT[] NOT NULL DEFAULT '{}'::text[],
  responsibilities_en TEXT[] NOT NULL DEFAULT '{}'::text[],
  head_name_ar TEXT NOT NULL DEFAULT '',
  head_name_en TEXT NOT NULL DEFAULT '',
  head_title_ar TEXT NOT NULL DEFAULT '',
  head_title_en TEXT NOT NULL DEFAULT '',
  head_photo_url TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_governance_units_active_sort
  ON public.governance_units (is_active, sort_order, created_at ASC);

CREATE INDEX IF NOT EXISTS idx_governance_units_parent
  ON public.governance_units (parent_id);

-- Updated-at trigger (reuses handle_updated_at from schema.sql)
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_governance_units_updated_at ON public.governance_units;
CREATE TRIGGER trg_governance_units_updated_at
  BEFORE UPDATE ON public.governance_units
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ----------------------------------------------------------------------------
-- 3. STRICT ROW LEVEL SECURITY (RLS) & ROLE GRANTS
-- ----------------------------------------------------------------------------
ALTER TABLE public.governance_units ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read active governance_units" ON public.governance_units;
CREATE POLICY "Public read active governance_units"
  ON public.governance_units FOR SELECT
  TO anon
  USING (is_active = TRUE);

DROP POLICY IF EXISTS "Admin full access governance_units" ON public.governance_units;
CREATE POLICY "Admin full access governance_units"
  ON public.governance_units FOR ALL
  TO authenticated
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT SELECT ON public.governance_units TO anon;
GRANT ALL ON public.governance_units TO authenticated, service_role;

-- ----------------------------------------------------------------------------
-- 4. IDEMPOTENT SEED: 5 VERIFIED 2027 PROFILE GOVERNANCE UNITS
-- ----------------------------------------------------------------------------
INSERT INTO public.governance_units (
  id,
  parent_id,
  tier,
  title_ar,
  title_en,
  description_ar,
  description_en,
  responsibilities_ar,
  responsibilities_en,
  head_name_ar,
  head_name_en,
  head_title_ar,
  head_title_en,
  head_photo_url,
  sort_order,
  is_active
)
VALUES
  (
    'exec-office',
    NULL,
    'executive',
    'المكتب التنفيذي',
    'Executive Office',
    'الإشراف العام على أعمال الجمعية، واعتماد الخطط والسياسات المؤسسية، والتمثيل الرسمي والقانوني للجمعية لدى الجهات المختصة ومفوضية العون الإنساني.',
    'Provides strategic oversight, approves institutional plans and safeguarding policies, and holds formal legal representation before state authorities and the Humanitarian Aid Commission.',
    ARRAY[
      'الإشراف العام على الخطط الاستراتيجية والبرامج السنوية للجمعية',
      'اعتماد السياسات المؤسسية وضوابط الحوكمة والرقابة الداخلية',
      'التمثيل القانوني والرسمي أمام مفوضية العون الإنساني وحكومة ولاية القضارف',
      'إجازة اتفاقيات الشراكة والتعاون مع المنظمات الوطنية والدولية'
    ],
    ARRAY[
      'Oversee institutional strategy and annual humanitarian workplans',
      'Approve governance policies, internal controls, and safeguarding standards',
      'Represent the Association legally before HAC and Gedaref State authorities',
      'Authorize formal partnership agreements with national and international NGOs'
    ],
    '',
    '',
    '',
    '',
    '',
    1,
    TRUE
  ),
  (
    'programs-dept',
    'exec-office',
    'department',
    'إدارة البرامج والمشاريع',
    'Programs & Projects Department',
    'إعداد مقترحات المشاريع، وإجراء الحصر الميداني وتقييم الاحتياجات، والإشراف المباشر على التنفيذ وعمليات التوزيع وفق معايير الأولوية والشفافية.',
    'Develops project proposals, conducts field needs assessments and beneficiary verification, and supervises direct field execution and distributions.',
    ARRAY[
      'إعداد مقترحات المشاريع وخطط الاستجابة الطارئة والتنموية',
      'قيادة عمليات الحصر والتحقق الميداني وتحديث كشوفات الأسر المستحقة',
      'الإشراف المباشر على التوزيع الميداني في مراكز الإيواء والقرى الريفية',
      'إعداد التقارير الفنية وتقارير الإنجاز الميدانية لكل تدخل'
    ],
    ARRAY[
      'Author emergency response and development project proposals',
      'Lead field needs assessments and verified beneficiary registries',
      'Supervise field distributions across shelters, transit hubs, and rural villages',
      'Compile technical progress and close-out narrative reports'
    ],
    '',
    '',
    '',
    '',
    '',
    2,
    TRUE
  ),
  (
    'finance-logistics-dept',
    'exec-office',
    'department',
    'الإدارة المالية والمشتريات واللوجستيات',
    'Finance, Procurement & Logistics',
    'ضبط المعاملات المالية، واستجلاب عروض الأسعار التنافسية، وإدارة المخزون والترحيل وتوثيق الفواتير وسندات الصرف وفق أعلى معايير الشفافية.',
    'Governs financial controls, competitive vendor quotations, warehouse inventory, field transport, and audited invoice and disbursement documentation.',
    ARRAY[
      'ضبط السجلات المالية ومراجعة سندات الصرف والفواتير المعتمدة',
      'استجلاب عروض الأسعار التنافسية وتنفيذ المشتريات المباشرة من الموردين',
      'إدارة المخازن وسلاسل الإمداد والترحيل الميداني للمساعدات',
      'إعداد التسويات والتقارير المالية الختامية للجهات الداعمة والشركاء'
    ],
    ARRAY[
      'Maintain financial ledgers and audit disbursement vouchers and invoices',
      'Solicit competitive vendor quotations and execute direct procurement',
      'Manage warehousing, supply chains, and field aid transport logistics',
      'Deliver financial reconciliations and final financial reports to donors'
    ],
    '',
    '',
    '',
    '',
    '',
    3,
    TRUE
  ),
  (
    'media-pr-dept',
    'exec-office',
    'department',
    'إدارة الإعلام والعلاقات العامة والشراكات',
    'Media, Public Relations & Partnerships',
    'التواصل المؤسسي مع الشركاء والمانحين، وإدارة المنصة الرقمية الرسمية، وإعداد تقارير الإنجاز والبيانات التوثيقية الملتزمة بضوابط صون الكرامة.',
    'Leads institutional engagement with donors and partners, manages the official digital portal, and produces progress dispatches under strict beneficiary safeguarding rules.',
    ARRAY[
      'بناء وتطوير العلاقات المؤسسية مع المنظمات والقطاع الخاص والمانحين',
      'إدارة الموقع الرسمي والمنصات الرقمية وصياغة البيانات الصحفية الموثقة',
      'مراجعة المواد التوثيقية والصور لضمان الالتزام التام بصون كرامة المستفيدين',
      'إدارة قنوات التواصل الرسمية وآلية تلقي الملاحظات المجتمعية'
    ],
    ARRAY[
      'Cultivate institutional partnerships with NGOs, private sector, and donors',
      'Manage the official web portal, digital channels, and verified press dispatches',
      'Review all visual documentation to enforce beneficiary dignity and privacy',
      'Coordinate official communications and community feedback channels'
    ],
    'أحمد عمر حمد',
    'Ahmed Omer Hamad',
    'مسؤول الإعلام والعلاقات العامة',
    'Media & Public Relations Officer',
    '',
    4,
    TRUE
  ),
  (
    'volunteers-unit',
    'programs-dept',
    'unit',
    'وحدة المتطوعين',
    'Volunteers Coordination Unit',
    'استقطاب وتنظيم وتأهيل الفرق الميدانية التطوعية المشاركة في تنفيذ المشاريع الإغاثية والموسمية وحملات التوعية الصحية ودعم الطلاب.',
    'Recruits, coordinates, and trains field volunteer teams supporting emergency relief distributions, seasonal programs, health outreach, and student initiatives.',
    ARRAY[
      'استقطاب وتسجيل المتطوعين من أبناء وبنات ولاية القضارف',
      'تأهيل الفرق الميدانية على مبادئ العمل الإنساني وصون كرامة المستفيدين',
      'تنظيم الجداول الميدانية وتوزيع الفرق على مراكز الإيواء والقرى الريفية',
      'متابعة مشاركة المتطوعين وتوثيق ساعات وأثر العمل التطوعي'
    ],
    ARRAY[
      'Recruit and onboard local community volunteers across Gedaref State',
      'Train field teams on humanitarian principles and Do-No-Harm safeguarding',
      'Coordinate field deployment schedules across shelters and rural outreach sites',
      'Track volunteer participation and field readiness across all four sectors'
    ],
    '',
    '',
    '',
    '',
    '',
    5,
    TRUE
  )
ON CONFLICT (id) DO NOTHING;

-- ----------------------------------------------------------------------------
-- 5. SEED 4 VERIFIED ACCOUNTABILITY & SAFEGUARDING MECHANISMS INTO `site_settings`
-- ----------------------------------------------------------------------------
INSERT INTO public.site_settings (id, governance_layout, governance_charter_url, accountability_mechanisms)
VALUES (
  'main',
  'tree',
  '',
  '[
    {
      "id": "field-verification",
      "index": "01",
      "title": {
        "ar": "الحصر والتحقق الميداني",
        "en": "Field Assessment & Verification"
      },
      "description": {
        "ar": "تحديث كشوفات الأسر المستحقة وفق معايير واضحة والتأكد من عدم تكرار الاستفادة لضمان عدالة وصول الدعم.",
        "en": "Continuously updating verified beneficiary registries against transparent vulnerability criteria and cross-checking to prevent duplication."
      }
    },
    {
      "id": "direct-procurement",
      "index": "02",
      "title": {
        "ar": "المشتريات المباشرة",
        "en": "Competitive Direct Procurement"
      },
      "description": {
        "ar": "استجلاب عروض أسعار متعددة والشراء المباشر من الموردين المعتمدين لتقليل التكلفة التشغيلية وتعظيم أثر التمويل.",
        "en": "Soliciting multiple quotations and procuring directly from vetted suppliers to minimize overhead and maximize aid value per contribution."
      }
    },
    {
      "id": "safeguarding",
      "index": "03",
      "title": {
        "ar": "ضوابط التوثيق وحماية المستفيدين",
        "en": "Documentation Ethics & Beneficiary Safeguarding"
      },
      "description": {
        "ar": "الالتزام الصارم بعدم نشر صور تمس كرامة المستفيدين أو تكشف وجوههم أثناء استلام المساعدات أو عمليات التوزيع الميداني.",
        "en": "Enforcing a strict Do-No-Harm documentation policy that prohibits publishing images that compromise beneficiary dignity or reveal faces during distributions."
      }
    },
    {
      "id": "final-reporting",
      "index": "04",
      "title": {
        "ar": "التقارير الختامية",
        "en": "Final Narrative & Financial Reporting"
      },
      "description": {
        "ar": "تسليم الجهات الشريكة والداعمة تقارير إنجاز شاملة توثّق مراحل التنفيذ والمخرجات الميدانية والموقف المالي لكل مشروع.",
        "en": "Delivering comprehensive close-out reports to funding and implementing partners documenting execution milestones, outputs, and financial reconciliation."
      }
    }
  ]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
  accountability_mechanisms = CASE
    WHEN public.site_settings.accountability_mechanisms IS NULL
      OR jsonb_typeof(public.site_settings.accountability_mechanisms) <> 'array'
      OR jsonb_array_length(public.site_settings.accountability_mechanisms) = 0
    THEN EXCLUDED.accountability_mechanisms
    ELSE public.site_settings.accountability_mechanisms
  END;

NOTIFY pgrst, 'reload schema';
