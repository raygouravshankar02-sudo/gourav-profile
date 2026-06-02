import { useState, useEffect } from 'react';
import { supabase, Project, hasSupabase } from '../lib/supabase';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function ProjectDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!hasSupabase || !slug) {
      setLoading(false);
      return;
    }
    
    supabase
      .from('projects')
      .select('*')
      .eq('slug', slug)
      .eq('status', 'published')
      .single()
      .then(({ data, error }) => {
        if (error) console.error(error);
        else setProject(data);
        setLoading(false);
      });
  }, [slug]);

  if (loading) return <div className="min-h-screen flex items-center justify-center font-sans">Loading...</div>;
  if (!project) return <div className="min-h-screen flex items-center justify-center font-sans text-xl font-bold">Project not found.</div>;

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0F172A] antialiased selection:bg-[#2563EB]/20 font-sans flex flex-col">
      <Navbar />
      <main className="flex-1 pt-32 pb-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-16 container">
          <nav className="flex text-sm font-medium text-[#64748B] mb-10" aria-label="Breadcrumb">
            <ol className="inline-flex items-center space-x-1 md:space-x-3">
              <li className="inline-flex items-center">
                <Link to="/" className="inline-flex items-center hover:text-[#2563EB] hover:underline transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <div className="flex items-center">
                  <span className="mx-2 text-[#94A3B8]">/</span>
                  <Link to="/projects" className="hover:text-[#2563EB] hover:underline transition-colors">
                    Projects
                  </Link>
                </div>
              </li>
              <li aria-current="page">
                <div className="flex items-center">
                  <span className="mx-2 text-[#94A3B8]">/</span>
                  <span className="text-[#0F172A]">{project.title}</span>
                </div>
              </li>
            </ol>
          </nav>
          
          <div className="mb-12">
            <div className="text-[11px] font-bold text-[#2563EB] tracking-widest uppercase mb-4">
              {project.category || 'Project'} • {new Date(project.created_at).getFullYear()}
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 leading-[1]">{project.title}</h1>
            <p className="text-xl text-[#64748B] leading-relaxed max-w-2xl">{project.short_description}</p>
          </div>

          <div className="flex flex-wrap gap-4 mb-16">
            {project.live_url && (
              <a href={project.live_url} target="_blank" rel="noopener noreferrer">
                <Button variant="primary">
                  Live Demo <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </a>
            )}
            {project.github_url && (
              <a href={project.github_url} target="_blank" rel="noopener noreferrer">
                <Button variant="secondary">
                  GitHub <Github className="w-4 h-4 ml-2" />
                </Button>
              </a>
            )}
          </div>
        </div>

        {project.cover_image && (
          <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 mb-16">
            <div className="relative aspect-[21/9] rounded-2xl overflow-hidden border border-[#E5E7EB] bg-white shadow-sm">
              <img src={project.cover_image} className="w-full h-full object-cover" alt={project.title} />
            </div>
          </div>
        )}

        <div className="max-w-4xl mx-auto px-6 lg:px-16 container grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold tracking-tight mb-6">About the project</h2>
            {project.full_description ? (
              <div className="prose prose-slate prose-lg text-[#0F172A] leading-relaxed whitespace-pre-wrap">
                {project.full_description}
              </div>
            ) : (
              <p className="text-[#64748B] italic">No detailed description provided.</p>
            )}

            {project.gallery_images && project.gallery_images.length > 0 && (
              <div className="mt-16 space-y-8">
                <h2 className="text-2xl font-bold tracking-tight">Gallery</h2>
                <div className="grid sm:grid-cols-2 gap-6">
                  {project.gallery_images.map((img, i) => (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      key={i} 
                      className="rounded-2xl overflow-hidden border border-[#E5E7EB] shadow-sm aspect-[4/3] bg-[#F1F5F9]"
                    >
                      <img src={img} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" alt={`Gallery ${i}`} />
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          <div className="space-y-10 border-t md:border-t-0 md:border-l border-[#E5E7EB] pt-10 md:pt-0 md:pl-12">
            <div>
              <h3 className="text-xs font-bold tracking-widest text-[#64748B] uppercase mb-4">Technologies</h3>
              <ul className="flex flex-col space-y-3">
                {project.technologies?.map(tech => (
                  <li key={tech} className="text-sm font-semibold text-[#0F172A] flex items-center before:content-[''] before:w-1.5 before:h-1.5 before:bg-[#2563EB] before:rounded-full before:mr-3">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
