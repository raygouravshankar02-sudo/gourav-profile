import { motion } from 'motion/react';

const processSteps = [
  {
    number: '01',
    title: 'Discovery',
    description: 'Understand goals, users, business requirements and bottlenecks.',
  },
  {
    number: '02',
    title: 'Strategy',
    description: 'Plan architecture, workflows and implementation roadmap.',
  },
  {
    number: '03',
    title: 'Development',
    description: 'Build scalable systems, applications and automations.',
  },
  {
    number: '04',
    title: 'Deployment',
    description: 'Launch securely with testing, optimization and monitoring.',
  },
  {
    number: '05',
    title: 'Optimization',
    description: 'Improve performance and continuously refine workflows.',
  }
];

export function Process() {
  return (
    <section id="process" className="px-6 lg:px-16 py-24 pb-32 bg-white relative overflow-hidden">
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-[#3366FF]/[0.02] blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#3366FF]/[0.02] blur-[100px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto border-t border-[#E5E7EB] pt-16 relative z-10">
        <div className="mb-16">
          <div className="inline-flex items-center space-x-2 mb-6 px-3 py-1 text-[11px] font-extrabold tracking-[0.2em] text-[#0F172A] uppercase bg-[#F8FAFC] rounded-full border border-[#E5E7EB] w-fit shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3366FF]" />
            <span>PROCESS</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
            A simple process built for fast execution.
          </h2>
        </div>

        <div className="relative pt-6 lg:pt-12">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-[22px] lg:top-[38px] left-0 w-full h-[2px] bg-[#E5E7EB] z-0" />
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="hidden lg:block absolute top-[22px] lg:top-[38px] left-0 h-[2px] bg-gradient-to-r from-[#3366FF] to-[#3366FF]/20 origin-left z-0"
            style={{ width: '100%' }}
          />

          <div className="grid lg:grid-cols-5 gap-8 lg:gap-6 relative z-10">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group relative flex flex-col"
              >
                {/* Connecting Line (Mobile) */}
                {index !== processSteps.length - 1 && (
                  <div className="lg:hidden absolute left-6 top-16 bottom-[-2rem] w-[2px] bg-[#E5E7EB] z-0" />
                )}
                
                {/* Step Node Indicator */}
                <div className="hidden lg:flex absolute -top-[1.2rem] lg:-top-[1.8rem] left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-white border-[3px] border-[#3366FF] group-hover:scale-150 transition-transform duration-300 shadow-[0_0_15px_rgba(51,102,255,0.4)] z-20" />
                
                <div className="bg-white border border-[#E5E7EB] rounded-[24px] p-6 lg:p-8 h-full shadow-sm hover:shadow-[0_20px_60px_-15px_rgba(51,102,255,0.12)] hover:border-[#3366FF]/30 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden group/card mt-4 lg:mt-0 z-10">
                  
                  <div className="absolute inset-0 bg-gradient-to-br from-[#3366FF]/0 to-[#3366FF]/[0.02] group-hover:to-[#3366FF]/[0.06] transition-colors duration-500 pointer-events-none" />
                  
                  <div className="text-[10px] font-extrabold text-[#94A3B8] mb-2 tracking-widest uppercase">
                    Step {step.number}
                  </div>
                  <h3 className="text-xl font-extrabold text-[#0F172A] mb-4 group-hover:text-[#3366FF] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-[15px] font-medium text-[#64748B] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
