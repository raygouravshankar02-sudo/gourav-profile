import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Button } from './ui/Button';
import { supabase, Project, hasSupabase } from '../lib/supabase';
import { Link } from 'react-router-dom';

export function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!hasSupabase) {
      setLoading(false);
      return;
    }
    
    supabase
      .from('projects')
      .select('*')
      .eq('status', 'published')
      .eq('is_featured', true)
      .order('created_at', { ascending: false })
      .limit(3)
      .then(({ data, error }) => {
        if (!error && data) {
          setProjects(data);
        }
        setLoading(false);
      });
  }, []);

  if (!hasSupabase || (projects.length === 0 && !loading)) {
    // If no Supabase connection or no featured projects, hide this section
    return null;
  }

  return (
    <section id="projects" className="px-6 lg:px-16 py-24 pb-12 pt-16">
      <div className="max-w-7xl mx-auto border-t border-[#E5E7EB] pt-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center space-x-2 mb-6 px-3 py-1 text-[11px] font-extrabold tracking-[0.2em] text-[#0F172A] uppercase bg-[#F8FAFC] rounded-full border border-[#E5E7EB] w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3366FF]" />
              <span>PROJECTS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Featured Work</h2>
            <p className="mt-4 text-xl text-[#64748B] max-w-2xl leading-relaxed">
              A curated selection of systems and applications I have built.
            </p>
          </div>
          <Link to="/projects">
            <Button variant="outline" className="hover:border-[#3366FF]/30 hover:text-[#3366FF] transition-all">View All Projects</Button>
          </Link>
        </div>

        <div className="flex flex-col gap-16 lg:gap-24">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="grid lg:grid-cols-12 gap-12 items-center"
            >
              <div className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <Link to={`/projects/${project.slug}`} className="block relative aspect-[16/10] overflow-hidden rounded-[24px] border border-[#E5E7EB] shadow-sm group bg-[#F1F5F9] hover:shadow-[0_20px_60px_-15px_rgba(51,102,255,0.12)] hover:border-[#3366FF]/30 transition-all duration-500">
                  {project.cover_image ? (
                     <img 
                        src={project.cover_image} 
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                     />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#94A3B8] font-medium">No Image Provided</div>
                  )}
                </Link>
              </div>
              
              <div className={`lg:col-span-5 flex flex-col gap-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="flex flex-col space-y-3">
                  <div className="text-[11px] font-bold text-[#3366FF] tracking-widest uppercase mb-1">{project.category || 'Project'}</div>
                  <h3 className="text-3xl font-extrabold tracking-tighter mb-2">
                    <Link to={`/projects/${project.slug}`} className="hover:text-[#3366FF] transition-colors">{project.title}</Link>
                  </h3>
                  <p className="text-[15px] text-[#64748B] leading-relaxed font-medium">
                    {project.short_description}
                  </p>
                </div>
                
                <div className="space-y-4">
                   <div>
                     <h4 className="text-[10px] font-extrabold text-[#94A3B8] tracking-widest uppercase mb-3">Technologies</h4>
                     <div className="flex flex-wrap gap-2">
                       {project.technologies?.slice(0, 5).map(tech => (
                         <span key={tech} className="px-3 py-1.5 text-[11px] font-bold tracking-wider rounded-xl bg-white border border-[#E5E7EB] text-[#0F172A] hover:border-[#3366FF]/40 transition-colors">
                           {tech}
                         </span>
                       ))}
                     </div>
                   </div>
                </div>
                
                <div className="pt-4">
                  <Link to={`/projects/${project.slug}`}>
                    <Button variant="primary" className="group bg-[#0F172A] hover:bg-[#3366FF] hover:shadow-[0_8px_20px_rgba(51,102,255,0.2)] transition-all">
                      View Case Study
                      <ArrowUpRight className="w-4 h-4 ml-2 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
