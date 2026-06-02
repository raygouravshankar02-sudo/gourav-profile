import { motion } from 'motion/react';
import { MapPin, Target } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="px-6 lg:px-16 pt-24 pb-24 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-12 items-center">
          
          {/* Left Column: Story Content (55%) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <div className="inline-flex items-center space-x-2 mb-6 px-3 py-1 text-[11px] font-extrabold tracking-[0.2em] text-[#0F172A] uppercase bg-[#F8FAFC] rounded-full border border-[#E5E7EB] w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3366FF]" />
              <span>ABOUT</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-[56px] font-extrabold tracking-tighter mb-8 leading-[1.1] text-[#0F172A]">
              Driven by a passion for <span className="text-[#3366FF]">technology</span> and scalable systems.
            </h2>
            
            <div className="space-y-6 text-[#64748B] leading-relaxed text-[17px] font-medium pr-4">
              <p>
                My journey as an engineer began with a fascination for system design and architecture. Today, I combine expertise in Software Engineering, AI Automation, and System Design to build products from the ground up.
              </p>
              <p>
                I approach every project with the mindset of a founder building a startup—prioritizing robust, scalable technical foundations that deliver measurable business momentum and operational clarity.
              </p>
            </div>
              
            {/* Premium Mission Card */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-10 bg-white border border-[#E5E7EB] border-l-4 border-l-[#3366FF] shadow-[0_4px_20px_rgb(51,102,255,0.06)] hover:shadow-[0_8px_30px_rgb(51,102,255,0.12)] transition-shadow duration-300 p-6 rounded-r-2xl max-w-xl"
            >
              <h3 className="text-[11px] font-extrabold tracking-widest uppercase text-[#94A3B8] mb-2 flex items-center">
                Mission
              </h3>
              <p className="text-[#0F172A] font-bold text-lg leading-snug">
                Build systems that help startups and businesses scale through software, automation, and AI.
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column: Large Founder Profile Card (45%) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-5 relative"
          >
            <div className="bg-white border border-[#E5E7EB] rounded-[40px] p-8 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] flex flex-col h-full bg-gradient-to-b from-white to-[#F8FAFC]/50 hover:shadow-[0_20px_60px_-15px_rgba(51,102,255,0.1)] hover:border-[#3366FF]/20 hover:-translate-y-1 transition-all duration-500 group">
              
              <div className="flex flex-col items-center text-center mb-8 pb-8 border-b border-[#E5E7EB]/70">
                <div className="w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-white shadow-xl shrink-0 mb-6 group-hover:scale-105 transition-transform duration-500">
                   <img 
                      src="/profile.jpg.jpg" 
                      alt="Gourav"
                      className="w-full h-full object-cover filter contrast-[1.05]"
                   />
                </div>
                <h3 className="text-2xl md:text-3xl font-extrabold text-[#0F172A] tracking-tight mb-2">Gourav Kumar</h3>
                <div className="flex items-center text-[#64748B] text-sm font-semibold mb-5 bg-white px-3 py-1 rounded-full border border-[#E5E7EB] shadow-sm">
                  <MapPin className="w-3.5 h-3.5 mr-1.5 text-[#3366FF]" /> India
                </div>
                <div className="flex items-center justify-center w-full">
                  <div className="flex items-center space-x-2 bg-[#3366FF]/5 border border-[#3366FF]/10 px-4 py-2 rounded-2xl w-fit">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3366FF] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#3366FF]"></span>
                    </span>
                    <span className="text-xs font-bold text-[#3366FF] tracking-wide uppercase">Available For New Ventures</span>
                  </div>
                </div>
              </div>

              <div className="space-y-6 flex-1 px-2">
                <div>
                  <div className="text-[10px] font-extrabold tracking-widest text-[#94A3B8] uppercase mb-2">Current Focus</div>
                  <p className="text-[15px] md:text-base font-semibold text-[#334155] leading-snug">Building AI automation systems, scalable applications, and business infrastructure.</p>
                </div>

                <div>
                  <div className="text-[10px] font-extrabold tracking-widest text-[#94A3B8] uppercase mb-3">Expertise Stack</div>
                  <div className="flex flex-wrap gap-2">
                    {['AI Automation', 'Custom Software', 'Business Systems', 'Workflow Optimization', 'Full Stack Development'].map(skill => (
                      <span key={skill} className="text-[11px] font-bold tracking-wider text-[#0F172A] bg-white border border-[#E5E7EB] hover:border-[#3366FF]/40 hover:text-[#3366FF] px-3 py-1.5 rounded-xl shadow-sm hover:-translate-y-0.5 transition-all duration-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
