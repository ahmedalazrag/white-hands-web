-- ============================================================================
-- White Hands Charity Association (جمعية أيادي بيضاء الخيرية)
-- Phase 2: Supabase PostgreSQL Schema, Strict RLS Security & Media Storage
-- Ready to run directly in Supabase SQL Editor (idempotent)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ----------------------------------------------------------------------------
-- 1. ENUM TYPES
-- ----------------------------------------------------------------------------
DO $$ BEGIN
  CREATE TYPE project_sector AS ENUM ('relief', 'health', 'education', 'empowerment');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE project_status AS ENUM ('ongoing', 'completed', 'periodic');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE submission_kind AS ENUM ('volunteer', 'contact', 'partnership', 'feedback');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE submission_status AS ENUM ('new', 'reviewing', 'contacted', 'archived');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

-- ----------------------------------------------------------------------------
-- 2. UPDATED_AT TRIGGER FUNCTION
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- ----------------------------------------------------------------------------
-- 3. TABLES
-- ----------------------------------------------------------------------------

-- 3.1 site_settings (singleton row id = 'main')
CREATE TABLE IF NOT EXISTS public.site_settings (
  id TEXT PRIMARY KEY DEFAULT 'main' CHECK (id = 'main'),
  hero_badge_ar TEXT NOT NULL DEFAULT '',
  hero_badge_en TEXT NOT NULL DEFAULT '',
  hero_title_ar TEXT NOT NULL DEFAULT '',
  hero_title_en TEXT NOT NULL DEFAULT '',
  hero_subtitle_ar TEXT NOT NULL DEFAULT '',
  hero_subtitle_en TEXT NOT NULL DEFAULT '',
  hero_caption_ar TEXT NOT NULL DEFAULT '',
  hero_caption_en TEXT NOT NULL DEFAULT '',
  hero_image_url TEXT NOT NULL DEFAULT '/media/hero.jpg',
  intro_eyebrow_ar TEXT NOT NULL DEFAULT '',
  intro_eyebrow_en TEXT NOT NULL DEFAULT '',
  intro_title_ar TEXT NOT NULL DEFAULT '',
  intro_title_en TEXT NOT NULL DEFAULT '',
  intro_lead_ar TEXT NOT NULL DEFAULT '',
  intro_lead_en TEXT NOT NULL DEFAULT '',
  intro_body_ar TEXT NOT NULL DEFAULT '',
  intro_body_en TEXT NOT NULL DEFAULT '',
  vision_ar TEXT NOT NULL DEFAULT '',
  vision_en TEXT NOT NULL DEFAULT '',
  mission_ar TEXT NOT NULL DEFAULT '',
  mission_en TEXT NOT NULL DEFAULT '',
  stats JSONB NOT NULL DEFAULT '[]'::jsonb,
  profile_pdf_url TEXT NOT NULL DEFAULT '/white-hands-profile-2027.pdf',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3.2 projects
CREATE TABLE IF NOT EXISTS public.projects (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  slug TEXT NOT NULL UNIQUE,
  sector project_sector NOT NULL DEFAULT 'relief',
  status project_status NOT NULL DEFAULT 'ongoing',
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL,
  summary_ar TEXT NOT NULL DEFAULT '',
  summary_en TEXT NOT NULL DEFAULT '',
  location_ar TEXT NOT NULL DEFAULT '',
  location_en TEXT NOT NULL DEFAULT '',
  timeline_ar TEXT NOT NULL DEFAULT '',
  timeline_en TEXT NOT NULL DEFAULT '',
  partner_ar TEXT NOT NULL DEFAULT '',
  partner_en TEXT NOT NULL DEFAULT '',
  target_ar TEXT NOT NULL DEFAULT '',
  target_en TEXT NOT NULL DEFAULT '',
  objectives_ar TEXT[] NOT NULL DEFAULT '{}'::text[],
  objectives_en TEXT[] NOT NULL DEFAULT '{}'::text[],
  cover_image_url TEXT,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  year_sort INTEGER NOT NULL DEFAULT 2024,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_projects_sector ON public.projects (sector);
CREATE INDEX IF NOT EXISTS idx_projects_status ON public.projects (status);
CREATE INDEX IF NOT EXISTS idx_projects_published_sort ON public.projects (is_published, sort_order, created_at DESC);

-- 3.3 news
CREATE TABLE IF NOT EXISTS public.news (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  slug TEXT NOT NULL UNIQUE,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  category_ar TEXT NOT NULL DEFAULT '',
  category_en TEXT NOT NULL DEFAULT '',
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL,
  excerpt_ar TEXT NOT NULL DEFAULT '',
  excerpt_en TEXT NOT NULL DEFAULT '',
  body_ar TEXT NOT NULL DEFAULT '',
  body_en TEXT NOT NULL DEFAULT '',
  cover_image_url TEXT,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_news_published_date ON public.news (is_published, date DESC);

-- 3.4 gallery
CREATE TABLE IF NOT EXISTS public.gallery (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  sector TEXT NOT NULL DEFAULT 'relief',
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL DEFAULT '',
  caption_ar TEXT NOT NULL DEFAULT '',
  caption_en TEXT NOT NULL DEFAULT '',
  location_ar TEXT NOT NULL DEFAULT '',
  location_en TEXT NOT NULL DEFAULT '',
  year TEXT NOT NULL DEFAULT '2026',
  image_url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_gallery_sort ON public.gallery (sort_order, created_at DESC);

-- 3.5 partners
CREATE TABLE IF NOT EXISTS public.partners (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  name_ar TEXT NOT NULL,
  name_en TEXT NOT NULL,
  type_ar TEXT NOT NULL DEFAULT '',
  type_en TEXT NOT NULL DEFAULT '',
  scope_ar TEXT NOT NULL DEFAULT '',
  scope_en TEXT NOT NULL DEFAULT '',
  desc_ar TEXT NOT NULL DEFAULT '',
  desc_en TEXT NOT NULL DEFAULT '',
  year TEXT NOT NULL DEFAULT '',
  logo_url TEXT,
  is_government BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_partners_sort ON public.partners (sort_order, created_at ASC);

-- 3.6 channels
CREATE TABLE IF NOT EXISTS public.channels (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  kind TEXT NOT NULL,
  label_ar TEXT NOT NULL,
  label_en TEXT NOT NULL,
  text_ar TEXT NOT NULL DEFAULT '',
  text_en TEXT NOT NULL DEFAULT '',
  value TEXT NOT NULL,
  href TEXT,
  is_external BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_channels_sort ON public.channels (sort_order);

-- 3.7 banks
CREATE TABLE IF NOT EXISTS public.banks (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  bank_ar TEXT NOT NULL,
  bank_en TEXT NOT NULL,
  badge_ar TEXT NOT NULL DEFAULT '',
  badge_en TEXT NOT NULL DEFAULT '',
  holder_ar TEXT NOT NULL,
  holder_en TEXT NOT NULL,
  account TEXT NOT NULL,
  iban TEXT NOT NULL DEFAULT '',
  swift TEXT NOT NULL DEFAULT '',
  type_ar TEXT NOT NULL DEFAULT '',
  type_en TEXT NOT NULL DEFAULT '',
  note_ar TEXT NOT NULL DEFAULT '',
  note_en TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_banks_sort ON public.banks (sort_order);

-- 3.8 submissions (Private CRM Inbox)
CREATE TABLE IF NOT EXISTS public.submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  kind submission_kind NOT NULL,
  status submission_status NOT NULL DEFAULT 'new',
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  admin_notes TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_submissions_kind_status ON public.submissions (kind, status, created_at DESC);

-- ----------------------------------------------------------------------------
-- 4. TRIGGERS
-- ----------------------------------------------------------------------------
DROP TRIGGER IF EXISTS trg_site_settings_updated_at ON public.site_settings;
CREATE TRIGGER trg_site_settings_updated_at
  BEFORE UPDATE ON public.site_settings
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_projects_updated_at ON public.projects;
CREATE TRIGGER trg_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_news_updated_at ON public.news;
CREATE TRIGGER trg_news_updated_at
  BEFORE UPDATE ON public.news
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_submissions_updated_at ON public.submissions;
CREATE TRIGGER trg_submissions_updated_at
  BEFORE UPDATE ON public.submissions
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ----------------------------------------------------------------------------
-- 5. STRICT ROW LEVEL SECURITY (RLS)
-- ----------------------------------------------------------------------------
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.channels ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.banks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.submissions ENABLE ROW LEVEL SECURITY;

-- 5.1 site_settings policies
DROP POLICY IF EXISTS "Public read site_settings" ON public.site_settings;
CREATE POLICY "Public read site_settings"
  ON public.site_settings FOR SELECT
  TO anon, authenticated
  USING (TRUE);

DROP POLICY IF EXISTS "Admin write site_settings" ON public.site_settings;
CREATE POLICY "Admin write site_settings"
  ON public.site_settings FOR ALL
  TO authenticated
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- 5.2 projects policies
DROP POLICY IF EXISTS "Public read published projects" ON public.projects;
CREATE POLICY "Public read published projects"
  ON public.projects FOR SELECT
  TO anon
  USING (is_published = TRUE);

DROP POLICY IF EXISTS "Admin full access projects" ON public.projects;
CREATE POLICY "Admin full access projects"
  ON public.projects FOR ALL
  TO authenticated
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- 5.3 news policies
DROP POLICY IF EXISTS "Public read published news" ON public.news;
CREATE POLICY "Public read published news"
  ON public.news FOR SELECT
  TO anon
  USING (is_published = TRUE);

DROP POLICY IF EXISTS "Admin full access news" ON public.news;
CREATE POLICY "Admin full access news"
  ON public.news FOR ALL
  TO authenticated
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- 5.4 gallery policies
DROP POLICY IF EXISTS "Public read gallery" ON public.gallery;
CREATE POLICY "Public read gallery"
  ON public.gallery FOR SELECT
  TO anon, authenticated
  USING (TRUE);

DROP POLICY IF EXISTS "Admin full access gallery" ON public.gallery;
CREATE POLICY "Admin full access gallery"
  ON public.gallery FOR ALL
  TO authenticated
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- 5.5 partners policies
DROP POLICY IF EXISTS "Public read partners" ON public.partners;
CREATE POLICY "Public read partners"
  ON public.partners FOR SELECT
  TO anon, authenticated
  USING (TRUE);

DROP POLICY IF EXISTS "Admin full access partners" ON public.partners;
CREATE POLICY "Admin full access partners"
  ON public.partners FOR ALL
  TO authenticated
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- 5.6 channels policies
DROP POLICY IF EXISTS "Public read channels" ON public.channels;
CREATE POLICY "Public read channels"
  ON public.channels FOR SELECT
  TO anon, authenticated
  USING (TRUE);

DROP POLICY IF EXISTS "Admin full access channels" ON public.channels;
CREATE POLICY "Admin full access channels"
  ON public.channels FOR ALL
  TO authenticated
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- 5.7 banks policies
DROP POLICY IF EXISTS "Public read banks" ON public.banks;
CREATE POLICY "Public read banks"
  ON public.banks FOR SELECT
  TO anon, authenticated
  USING (TRUE);

DROP POLICY IF EXISTS "Admin full access banks" ON public.banks;
CREATE POLICY "Admin full access banks"
  ON public.banks FOR ALL
  TO authenticated
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- 5.8 submissions policies (Public INSERT ONLY; NO public SELECT/UPDATE/DELETE)
DROP POLICY IF EXISTS "Public insert submissions" ON public.submissions;
CREATE POLICY "Public insert submissions"
  ON public.submissions FOR INSERT
  TO anon, authenticated
  WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Admin full access submissions" ON public.submissions;
CREATE POLICY "Admin full access submissions"
  ON public.submissions FOR ALL
  TO authenticated
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- ----------------------------------------------------------------------------
-- 6. SUPABASE STORAGE BUCKET (`media`) & POLICIES
-- ----------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'media',
  'media',
  TRUE,
  5242880, -- 5 MB
  ARRAY['image/webp', 'image/jpeg', 'image/png', 'application/pdf']
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "Public read media bucket" ON storage.objects;
CREATE POLICY "Public read media bucket"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'media');

DROP POLICY IF EXISTS "Admin upload media bucket" ON storage.objects;
CREATE POLICY "Admin upload media bucket"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'media' AND auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Admin update media bucket" ON storage.objects;
CREATE POLICY "Admin update media bucket"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'media' AND auth.role() = 'authenticated')
  WITH CHECK (bucket_id = 'media' AND auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Admin delete media bucket" ON storage.objects;
CREATE POLICY "Admin delete media bucket"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'media' AND auth.role() = 'authenticated');

-- ----------------------------------------------------------------------------
-- 7. EXPLICIT ROLE PRIVILEGES (Least-Privilege Table Grants + Schema Reload)
-- ----------------------------------------------------------------------------
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;

GRANT SELECT ON
  public.site_settings,
  public.projects,
  public.news,
  public.gallery,
  public.partners,
  public.channels,
  public.banks
TO anon;

GRANT INSERT ON public.submissions TO anon;

GRANT ALL ON
  public.site_settings,
  public.projects,
  public.news,
  public.gallery,
  public.partners,
  public.channels,
  public.banks,
  public.submissions
TO authenticated, service_role;

NOTIFY pgrst, 'reload schema';
