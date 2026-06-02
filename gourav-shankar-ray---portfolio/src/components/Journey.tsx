import { motion } from 'motion/react';

const milestones = [
  {
    phase: 'Learning',
    year: 'Foundation',
    title: 'Mastering the Fundamentals',
    description: 'Immersed in computer science principles, algorithms, and mastering modern programming languages to build a strong engineering baseline.'
  },
  {
    phase: 'Building',
    year: 'Execution',
    title: 'Architecting Systems',
    description: 'Transitioned from small scripts to robust full-stack applications, designing databases, APIs, and scalable backend infrastructure.'
  },
  {
    phase: 'Shipping',
    year: 'Deployment',
    title: 'Delivering to Production',
    description: 'Focused on DevOps, CI/CD, and deploying applications that handle real-world traffic with high availability and resilience.'
  },
  {
    phase: 'Scaling',
    year: 'Future',
    title: 'Intelligent Automation',
    description: 'Integrating LLMs, building autonomous workflows, and scaling digital systems to drive enterprise-level automation and efficiency.'
  }
];

export function Journey() {
  return (
    <section className="px-6 lg:px-16 py-24 pb-12 pt-16 bg-[#F1F5F9]/30">
      <div className="max-w-4xl mx-auto border-t border-[#E5E7EB] pt-10">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">The Journey</h2>
          <p className="mt-4 text-lg text-[#64748B]">
            From foundational engineering to enterprise AI automation.
          </p>
        </div>

        <div className="relative border-l border-[#E5E7EB] ml-3 lg:ml-0 lg:border-l-0">
          <div className="hidden lg:block absolute top-[50px] bottom-0 left-[50%] -ml-px w-px bg-[#E5E7EB]" />
          
          <div className="space-y-12 lg:space-y-24">
            {milestones.map((milestone, index) => (
              <motion.div 
                key={milestone.phase}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="relative pl-8 lg:pl-0"
              >
                <div className="absolute left-[-5px] lg:left-[50%] lg:-ml-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#2563EB] ring-4 ring-[#FAFAFA]" />
                
                <div className={`lg:grid lg:grid-cols-2 lg:gap-16 items-center`}>
                  <div className={`lg:text-right ${index % 2 === 1 ? 'lg:col-start-2 lg:text-left' : 'lg:col-start-1'}`}>
                    <span className="text-[11px] font-bold text-[#2563EB] mb-2 block tracking-widest uppercase">{milestone.phase}</span>
                    <h3 className="text-xl font-bold mb-3">{milestone.title}</h3>
                    <p className="text-[#64748B] leading-relaxed text-sm md:text-base">
                      {milestone.description}
                    </p>
                  </div>
                  <div className={`hidden lg:block ${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1 lg:text-right' : ''}`}>
                    <span className="text-[120px] leading-none font-bold text-[#F1F5F9] select-none tracking-tighter block -mt-4">
                      0{index + 1}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
