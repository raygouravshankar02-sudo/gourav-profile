-- Run this in your Supabase SQL Editor

-- Create the projects table
CREATE TABLE public.projects (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  short_description text NOT NULL,
  full_description text,
  featured_image text,
  gallery_images text[] DEFAULT '{}',
  category text,
  tech_stack text[] DEFAULT '{}',
  project_url text,
  github_url text,
  completion_date date,
  is_featured boolean DEFAULT false,
  status text DEFAULT 'draft' CHECK (status IN ('draft', 'published'))
);

-- Turn on Row Level Security
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

-- Allow public read access to published projects
CREATE POLICY "Public can view published projects" 
ON public.projects
FOR SELECT 
USING (status = 'published');

-- Allow authenticated users (admin) full access
CREATE POLICY "Admins have full access to projects"
ON public.projects
FOR ALL
USING (auth.role() = 'authenticated');

-- Create a storage bucket for project images
INSERT INTO storage.buckets (id, name, public) VALUES ('project-images', 'project-images', true) ON CONFLICT DO NOTHING;

-- Storage policies
CREATE POLICY "Public can view project images"
ON storage.objects FOR SELECT
USING ( bucket_id = 'project-images' );

CREATE POLICY "Admins can upload project images"
ON storage.objects FOR INSERT
WITH CHECK ( bucket_id = 'project-images' AND auth.role() = 'authenticated' );

CREATE POLICY "Admins can update project images"
ON storage.objects FOR UPDATE
USING ( bucket_id = 'project-images' AND auth.role() = 'authenticated' );

CREATE POLICY "Admins can delete project images"
ON storage.objects FOR DELETE
USING ( bucket_id = 'project-images' AND auth.role() = 'authenticated' );
