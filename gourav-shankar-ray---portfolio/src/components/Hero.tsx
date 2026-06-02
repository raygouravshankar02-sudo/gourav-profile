import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/Button';
import { ArrowRight } from 'lucide-react';

const keywords = ['Intelligent', 'Autonomous', 'Scalable', 'High-Performance', 'Enterprise'];

export function Hero() {
  const [keywordIndex, setKeywordIndex] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      setKeywordIndex((prev) => (prev + 1) % keywords.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 15; 
      const y = (e.clientY / innerHeight - 0.5) * 15;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden px-4 min-[375px]:px-6 lg:px-16 min-h-[75vh] min-h-[80svh] flex items-center bg-white">
      {/* Premium Subtle Grid Background and Particles */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#E5E7EB_1px,transparent_1px),linear-gradient(to_bottom,#E5E7EB_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_20%,transparent_100%)] opacity-[0.08]" />
        {/* Soft Blue Glow */}
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-[#3366FF]/[0.03] blur-[100px] rounded-full pointer-events-none" />
        
        {/* Floating Particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute rounded-full bg-[#3366FF]/20"
            style={{
              width: Math.random() * 4 + 2 + 'px',
              height: Math.random() * 4 + 2 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0.2, 0.8, 0.2]
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-12 items-center w-full">
          
          {/* Left Content Area */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.1 }}
            className="flex flex-col relative z-20 lg:col-span-7 xl:col-span-8"
          >
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-[32px] min-[375px]:text-4xl min-[414px]:text-5xl sm:text-6xl lg:text-[64px] xl:text-[72px] font-extrabold tracking-tighter leading-[1.1] mb-6 text-[#0F172A]"
            >
              Building{' '}
              <span className="inline-grid relative overflow-hidden align-bottom h-[1.3em] mb-[-0.2em] pb-[0.2em] max-sm:w-auto">
                <span className="col-start-1 row-start-1 opacity-0 pointer-events-none pr-3 w-fit max-sm:whitespace-nowrap max-sm:break-normal">High-Performance</span>
                <AnimatePresence>
                  <motion.span
                    key={keywordIndex}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="col-start-1 row-start-1 text-[#3366FF] w-fit max-sm:whitespace-nowrap max-sm:break-normal"
                  >
                    {keywords[keywordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>{' '}
              <br className="hidden md:block" />
              Digital Systems.
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg lg:text-xl text-[#64748B] max-w-xl leading-relaxed mb-8 font-medium"
            >
              I partner with forward-thinking founders and businesses to engineer autonomous AI capabilities and highly scalable software solutions.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap gap-4 items-center mb-10"
            >
              <a href="#projects">
                <Button size="lg" className="group !h-14 !px-8 text-sm font-semibold bg-[#0F172A] hover:bg-[#1E293B] hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(15,23,42,0.15)] transition-all duration-300">
                  Explore Projects
                  <ArrowRight className="w-4 h-4 ml-2 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </Button>
              </a>
              <a href="#contact">
                <Button variant="secondary" size="lg" className="group !h-14 !px-8 text-sm font-semibold bg-white border border-[#E5E7EB] text-[#0F172A] hover:bg-[#F8FAFC] hover:border-[#3366FF]/30 hover:-translate-y-0.5 transition-all duration-300 shadow-sm">
                  Let's Connect
                </Button>
              </a>
            </motion.div>

            {/* Stats Row */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex flex-wrap gap-8 lg:gap-10"
            >
              {[
                { value: 'Custom Software', label: 'Tailored digital products and business solutions' },
                { value: 'AI Automation', label: 'Intelligent systems that reduce manual work' },
                { value: 'Full Stack Systems', label: 'End-to-end application development and deployment' }
              ].map((stat, i) => (
                <div key={i} className="flex flex-col flex-1 min-w-[140px] max-w-[180px]">
                   <div className="text-lg lg:text-xl font-extrabold text-[#0F172A] mb-1.5 tracking-tight leading-tight">{stat.value}</div>
                   <div className="text-xs font-semibold leading-relaxed text-[#64748B]">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Image Area */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[300px] lg:max-w-[340px] mx-auto lg:col-span-5 xl:col-span-4 lg:ml-auto lg:mr-10 perspective-1000 z-10"
          >
            {/* Parallax Container */}
            <motion.div 
              animate={{ 
                rotateX: mousePosition.y * -1, 
                rotateY: mousePosition.x 
              }}
              transition={{ type: 'spring', stiffness: 50, damping: 20 }}
              className="relative w-full aspect-[4/5] bg-white/50 backdrop-blur-md rounded-[24px] p-2 shadow-2xl border border-[#E5E7EB] shadow-[#3366FF]/10 z-10 group"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="absolute inset-0 rounded-[24px] bg-gradient-to-br from-[#3366FF]/0 to-[#3366FF]/[0.03] group-hover:to-[#3366FF]/[0.08] transition-colors duration-700 pointer-events-none" />
              
              <div className="w-full h-full rounded-[20px] overflow-hidden bg-[#F1F5F9] relative shadow-inner">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/40 to-transparent z-10 opacity-60 mix-blend-multiply" />
                <img 
                  src="/profile.jpg.jpg" 
                  alt="Gourav Kumar"
                  className="w-full h-full object-cover filter contrast-[1.05] grayscale-[0.2] group-hover:scale-105 group-hover:grayscale-[0.1] transition-all duration-700 ease-out"
                />
              </div>

              {/* Enhanced Floating Status Badge */}
              <motion.div 
                animate={{ 
                  y: [0, -8, 0],
                  x: mousePosition.x * -1.5,
                  z: 50 
                }}
                transition={{ 
                  y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                  x: { type: "spring", stiffness: 50, damping: 15 },
                  z: { type: "spring", stiffness: 50, damping: 15 }
                }}
                className="absolute top-10 -left-6 lg:-left-10 bg-white/90 backdrop-blur-md border border-[#E5E7EB] shadow-[0_8px_30px_rgb(0,0,0,0.08)] rounded-full px-5 py-3 flex items-center space-x-3 origin-center"
              >
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3366FF] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#3366FF]"></span>
                </div>
                <div className="text-xs font-bold text-[#0F172A] tracking-wide">Available For Projects</div>
              </motion.div>

            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
