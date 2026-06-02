-- Enable UUID extension safely
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Define updating trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 1. Projects Table
CREATE TABLE IF NOT EXISTS projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE,
    short_description TEXT,
    full_description TEXT,
    cover_image TEXT,
    gallery_images TEXT[] DEFAULT array[]::TEXT[],
    technologies TEXT[] DEFAULT array[]::TEXT[],
    live_url TEXT,
    github_url TEXT,
    category TEXT,
    is_featured BOOLEAN DEFAULT false,
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Safely add missing columns if the table already existed with missing fields
DO $$ 
BEGIN
    BEGIN
        ALTER TABLE projects ADD COLUMN slug TEXT UNIQUE;
    EXCEPTION WHEN duplicate_column THEN END;
    BEGIN
        ALTER TABLE projects ADD COLUMN short_description TEXT;
    EXCEPTION WHEN duplicate_column THEN END;
    BEGIN
        ALTER TABLE projects ADD COLUMN full_description TEXT;
    EXCEPTION WHEN duplicate_column THEN END;
    BEGIN
        ALTER TABLE projects ADD COLUMN cover_image TEXT;
    EXCEPTION WHEN duplicate_column THEN END;
    BEGIN
        ALTER TABLE projects ADD COLUMN gallery_images TEXT[] DEFAULT array[]::TEXT[];
    EXCEPTION WHEN duplicate_column THEN END;
    BEGIN
        ALTER TABLE projects ADD COLUMN technologies TEXT[] DEFAULT array[]::TEXT[];
    EXCEPTION WHEN duplicate_column THEN END;
    BEGIN
        ALTER TABLE projects ADD COLUMN live_url TEXT;
    EXCEPTION WHEN duplicate_column THEN END;
    BEGIN
        ALTER TABLE projects ADD COLUMN github_url TEXT;
    EXCEPTION WHEN duplicate_column THEN END;
    BEGIN
        ALTER TABLE projects ADD COLUMN category TEXT;
    EXCEPTION WHEN duplicate_column THEN END;
    BEGIN
        ALTER TABLE projects ADD COLUMN is_featured BOOLEAN DEFAULT false;
    EXCEPTION WHEN duplicate_column THEN END;
    BEGIN
        ALTER TABLE projects ADD COLUMN status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published'));
    EXCEPTION WHEN duplicate_column THEN END;
END $$;

-- 2. Contact Leads Table
CREATE TABLE IF NOT EXISTS contact_leads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    project_type TEXT,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'completed', 'archived')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Safely add missing columns for contact leads
DO $$ 
BEGIN
    BEGIN
        ALTER TABLE contact_leads ADD COLUMN project_type TEXT;
    EXCEPTION WHEN duplicate_column THEN END;
    BEGIN
        ALTER TABLE contact_leads ADD COLUMN message TEXT;
    EXCEPTION WHEN duplicate_column THEN END;
    BEGIN
        ALTER TABLE contact_leads ADD COLUMN status TEXT DEFAULT 'new';
    EXCEPTION WHEN duplicate_column THEN END;
END $$;

-- 3. Capabilities Table
CREATE TABLE IF NOT EXISTS capabilities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    icon TEXT,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. About Section Table
CREATE TABLE IF NOT EXISTS about_section (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    heading TEXT NOT NULL,
    description TEXT NOT NULL,
    profile_image TEXT,
    location TEXT,
    availability_status TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Hero Section Table
CREATE TABLE IF NOT EXISTS hero_section (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title_line_1 TEXT NOT NULL,
    highlighted_text TEXT NOT NULL,
    title_line_2 TEXT NOT NULL,
    subtitle TEXT NOT NULL,
    profile_image TEXT,
    primary_button_text TEXT,
    secondary_button_text TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Impact Metrics Table
CREATE TABLE IF NOT EXISTS impact_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    value TEXT NOT NULL,
    title TEXT NOT NULL,
    subtitle TEXT,
    icon TEXT,
    display_order INTEGER DEFAULT 0,
    published BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Safely recreate triggers
DROP TRIGGER IF EXISTS update_projects_updated_at ON projects;
CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_capabilities_updated_at ON capabilities;
CREATE TRIGGER update_capabilities_updated_at BEFORE UPDATE ON capabilities FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_about_section_updated_at ON about_section;
CREATE TRIGGER update_about_section_updated_at BEFORE UPDATE ON about_section FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_hero_section_updated_at ON hero_section;
CREATE TRIGGER update_hero_section_updated_at BEFORE UPDATE ON hero_section FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_impact_metrics_updated_at ON impact_metrics;
CREATE TRIGGER update_impact_metrics_updated_at BEFORE UPDATE ON impact_metrics FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security (RLS) safely
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE capabilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE about_section ENABLE ROW LEVEL SECURITY;
ALTER TABLE hero_section ENABLE ROW LEVEL SECURITY;
ALTER TABLE impact_metrics ENABLE ROW LEVEL SECURITY;

-- Safety blocks for Policies
DO $$
BEGIN
    -- Projects Policies
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'projects' AND policyname = 'Public can view published projects') THEN
        CREATE POLICY "Public can view published projects" ON projects FOR SELECT USING (status = 'published');
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'projects' AND policyname = 'Admins can manage projects') THEN
        CREATE POLICY "Admins can manage projects" ON projects FOR ALL TO authenticated USING (true) WITH CHECK (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'projects' AND policyname = 'Authenticated users can delete projects') THEN
        CREATE POLICY "Authenticated users can delete projects" ON public.projects FOR DELETE TO authenticated USING (true);
    END IF;

    -- Contact Leads Policies
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'contact_leads' AND policyname = 'Public can submit contact leads') THEN
        CREATE POLICY "Public can submit contact leads" ON contact_leads FOR INSERT TO public WITH CHECK (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'contact_leads' AND policyname = 'Admins can manage contact leads') THEN
        CREATE POLICY "Admins can manage contact leads" ON contact_leads FOR ALL TO authenticated USING (true) WITH CHECK (true);
    END IF;

    -- Capabilities Policies
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'capabilities' AND policyname = 'Public can view capabilities') THEN
        CREATE POLICY "Public can view capabilities" ON capabilities FOR SELECT TO public USING (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'capabilities' AND policyname = 'Admins can manage capabilities') THEN
        CREATE POLICY "Admins can manage capabilities" ON capabilities FOR ALL TO authenticated USING (true) WITH CHECK (true);
    END IF;

    -- About Section Policies
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'about_section' AND policyname = 'Public can view about section') THEN
        CREATE POLICY "Public can view about section" ON about_section FOR SELECT TO public USING (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'about_section' AND policyname = 'Admins can manage about section') THEN
        CREATE POLICY "Admins can manage about section" ON about_section FOR ALL TO authenticated USING (true) WITH CHECK (true);
    END IF;

    -- Hero Section Policies
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'hero_section' AND policyname = 'Public can view hero section') THEN
        CREATE POLICY "Public can view hero section" ON hero_section FOR SELECT TO public USING (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'hero_section' AND policyname = 'Admins can manage hero section') THEN
        CREATE POLICY "Admins can manage hero section" ON hero_section FOR ALL TO authenticated USING (true) WITH CHECK (true);
    END IF;

    -- Impact Metrics Policies
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'impact_metrics' AND policyname = 'Public can view impact metrics') THEN
        CREATE POLICY "Public can view impact metrics" ON impact_metrics FOR SELECT TO public USING (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'impact_metrics' AND policyname = 'Admins can manage impact metrics') THEN
        CREATE POLICY "Admins can manage impact metrics" ON impact_metrics FOR ALL TO authenticated USING (true) WITH CHECK (true);
    END IF;
END $$;

-- Storage Setup (Requires auth schema and storage extension usually handled by Supabase)
INSERT INTO storage.buckets (id, name, public) VALUES ('project-images', 'project-images', true) ON CONFLICT (id) DO NOTHING;
INSERT INTO storage.buckets (id, name, public) VALUES ('profile-images', 'profile-images', true) ON CONFLICT (id) DO NOTHING;

-- Storage Policies
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'objects' AND schemaname = 'storage' AND policyname = 'Public can view project images') THEN
        CREATE POLICY "Public can view project images" ON storage.objects FOR SELECT TO public USING (bucket_id = 'project-images');
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'objects' AND schemaname = 'storage' AND policyname = 'Admins can upload project images') THEN
        CREATE POLICY "Admins can upload project images" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'project-images');
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'objects' AND schemaname = 'storage' AND policyname = 'Admins can update project images') THEN
        CREATE POLICY "Admins can update project images" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'project-images');
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'objects' AND schemaname = 'storage' AND policyname = 'Admins can delete project images') THEN
        CREATE POLICY "Admins can delete project images" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'project-images');
    END IF;

    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'objects' AND schemaname = 'storage' AND policyname = 'Public can view profile images') THEN
        CREATE POLICY "Public can view profile images" ON storage.objects FOR SELECT TO public USING (bucket_id = 'profile-images');
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'objects' AND schemaname = 'storage' AND policyname = 'Admins can upload profile images') THEN
        CREATE POLICY "Admins can upload profile images" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'profile-images');
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'objects' AND schemaname = 'storage' AND policyname = 'Admins can update profile images') THEN
        CREATE POLICY "Admins can update profile images" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'profile-images');
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'objects' AND schemaname = 'storage' AND policyname = 'Admins can delete profile images') THEN
        CREATE POLICY "Admins can delete profile images" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'profile-images');
    END IF;
END $$;

-- View Indexes
CREATE INDEX IF NOT EXISTS idx_projects_status ON projects(status);
CREATE INDEX IF NOT EXISTS idx_projects_slug ON projects(slug);
CREATE INDEX IF NOT EXISTS idx_capabilities_order ON capabilities(order_index);
CREATE INDEX IF NOT EXISTS idx_impact_metrics_order ON impact_metrics(display_order);
