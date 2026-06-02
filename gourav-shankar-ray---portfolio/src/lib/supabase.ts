import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_PROJECT_SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_PROJECT_SUPABASE_ANON_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co', 
  supabaseAnonKey || 'placeholder_key'
);

export const hasSupabase = !!(supabaseUrl && supabaseAnonKey);

export type HeroSection = {
  id: string;
  title_line_1: string;
  highlighted_text: string;
  title_line_2: string;
  subtitle: string;
  profile_image: string | null;
  primary_button_text: string | null;
  secondary_button_text: string | null;
  created_at: string;
  updated_at: string;
};

export type ImpactMetric = {
  id: string;
  metric_value: string;
  metric_label: string;
  icon: string | null; // used as JSON payload for subtitle & published
  display_order: number;
  created_at?: string;
  updated_at?: string;
};

export type ContactLead = {
  id: string;
  created_at: string;
  name: string;
  email: string;
  project_type: string | null;
  message: string;
  status: 'new' | 'in_progress' | 'completed' | 'archived';
};

export type Project = {
  id: string;
  created_at: string;
  title: string;
  slug: string;
  short_description: string;
  full_description: string | null;
  cover_image: string | null;
  gallery_images: string[];
  category: string | null;
  technologies: string[];
  live_url: string | null;
  github_url: string | null;
  
  is_featured: boolean;
  status: 'draft' | 'published';
};
