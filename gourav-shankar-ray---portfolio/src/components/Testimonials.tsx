import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    quote: 'Gourav is an exceptional engineer. He took our complex manual workflows and engineered a completely autonomous system using AI. It transformed how our team operates completely.',
    author: 'Sarah Jenkins',
    role: 'Director of Operations, DataFlow',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
    company: 'DataFlow Systems'
  },
  {
    quote: 'Rare combination of top-tier full-stack development skills and a deep understanding of business logic. He doesn\'t just write code; he architects scalable business solutions.',
    author: 'Michael Chen',
    role: 'Founder, SyncTech',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150',
    company: 'SyncTech Solutions'
  },
  {
    quote: 'We needed a highly complex automation pipeline set up in weeks, not months. Gourav delivered an elegant, robust solution that immediately reduced our overhead by 40%.',
    author: 'Elena Rodriguez',
    role: 'CEO, Nexus Analytics',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
    company: 'Nexus Analytics'
  }
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="px-6 lg:px-16 py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-[#3366FF]/[0.02] blur-[120px] rounded-full pointer-events-none -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto border-t border-[#E5E7EB] pt-16 relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center space-x-2 mb-6 px-3 py-1 text-[11px] font-extrabold tracking-[0.2em] text-[#0F172A] uppercase bg-[#F8FAFC] rounded-full border border-[#E5E7EB] w-fit shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3366FF]" />
              <span>TESTIMONIALS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Trusted by Leaders</h2>
            <p className="mt-4 text-xl text-[#64748B] max-w-2xl leading-relaxed">
              Working primarily with ambitious startups and fast-moving teams.
            </p>
          </div>
          
          <div className="flex space-x-2">
            <button 
              onClick={() => setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))}
              className="w-12 h-12 rounded-full border border-[#E5E7EB] flex items-center justify-center text-[#0F172A] hover:bg-[#F8FAFC] hover:border-[#3366FF]/30 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setCurrentIndex((prev) => (prev + 1) % testimonials.length)}
              className="w-12 h-12 rounded-full border border-[#E5E7EB] flex items-center justify-center text-[#0F172A] hover:bg-[#F8FAFC] hover:border-[#3366FF]/30 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="relative min-h-[350px] lg:min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <div className="bg-white/60 backdrop-blur-xl border border-[#E5E7EB] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_60px_-15px_rgba(51,102,255,0.08)] rounded-[32px] p-8 md:p-12 lg:p-16 border-l-4 border-l-[#3366FF] flex flex-col md:flex-row gap-10 md:items-center relative overflow-hidden transition-all duration-500">
                
                <Quote className="absolute top-10 right-10 w-32 h-32 text-[#F8FAFC] stroke-[0.5] -rotate-12 pointer-events-none" />
                
                <div className="flex-1 relative z-10">
                  <div className="flex items-center space-x-1 mb-8">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-2xl md:text-3xl text-[#0F172A] leading-[1.4] font-medium tracking-tight mb-8">
                    "{testimonials[currentIndex].quote}"
                  </p>
                  
                  <div className="flex items-center gap-4">
                    <img 
                      src={testimonials[currentIndex].avatar} 
                      alt={testimonials[currentIndex].author}
                      className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm"
                    />
                    <div>
                      <h4 className="font-extrabold text-[#0F172A] text-lg">{testimonials[currentIndex].author}</h4>
                      <p className="text-sm font-medium text-[#64748B]">{testimonials[currentIndex].role}</p>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
