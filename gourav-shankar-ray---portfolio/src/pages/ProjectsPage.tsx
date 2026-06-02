import { useState, useEffect } from 'react';
import { supabase, Project, hasSupabase } from '../lib/supabase';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!hasSupabase) {
      setLoading(false);
      return;
    }
    
    // Fetch only published projects
    supabase
      .from('projects')
      .select('*')
      .eq('status', 'published')
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (error) console.error(error);
        else setProjects(data || []);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0F172A] antialiased selection:bg-[#2563EB]/20 font-sans flex flex-col">
      <Navbar />
      <main className="flex-1 pt-32 pb-24 px-6 lg:px-16 max-w-7xl mx-auto w-full">
        <div className="mb-16">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tighter mb-6">Archive.</h1>
          <p className="text-xl text-[#64748B] max-w-2xl leading-relaxed">
            A comprehensive list of systems, applications, and experiments I've built or contributed to.
          </p>
        </div>

        {!hasSupabase && (
          <div className="bg-white border border-yellow-200 p-8 rounded-2xl mb-12 flex items-start">
            <AlertCircle className="w-6 h-6 text-yellow-600 mr-4 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-bold">Supabase Not Connected</h3>
              <p className="text-[#64748B] mt-2">Projects cannot be loaded because the Supabase configuration is missing. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env to fetch data.</p>
            </div>
          </div>
        )}

        {loading ? (
          <div className="text-[#64748B]">Loading projects...</div>
        ) : projects.length === 0 && hasSupabase ? (
          <div className="text-[#64748B] py-12">No published projects found.</div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group flex flex-col bg-white border border-[#E5E7EB] rounded-[24px] overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-2 hover:border-[#2563EB] transition-all duration-300 ease-out"
              >
                <Link to={`/projects/${project.slug}`} className="block aspect-[16/10] overflow-hidden bg-[#F1F5F9] relative border-b border-[#E5E7EB]">
                  {project.cover_image ? (
                    <img 
                      src={project.cover_image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#94A3B8] font-medium text-lg">
                      No Image Provided
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Link>
                
                <div className="p-8 flex flex-col flex-1">
                  <div className="text-[11px] font-bold text-[#2563EB] tracking-widest uppercase mb-3">
                    {project.category || 'Project'}
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight mb-3 text-[#0F172A] group-hover:text-[#2563EB] transition-colors duration-300">
                    <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed flex-1 mb-6">
                    {project.short_description}
                  </p>
                  
                  <div className="pt-6 border-t border-[#E5E7EB] flex justify-between items-center">
                    <div className="flex gap-2 font-mono text-[10px] uppercase text-[#64748B] font-bold">
                      {project.technologies?.slice(0, 3).map(tech => (
                        <span key={tech}>{tech}</span>
                      ))}
                      {(project.technologies?.length || 0) > 3 && <span>+{(project.technologies!.length - 3)}</span>}
                    </div>
                    <Link to={`/projects/${project.slug}`} className="w-8 h-8 rounded-full bg-[#FAFAFA] border border-[#E5E7EB] flex items-center justify-center text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white transition-colors duration-300">
                      <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
