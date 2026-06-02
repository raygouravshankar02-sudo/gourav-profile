import { motion } from 'motion/react';
import { Monitor, Server, BrainCircuit, Cloud } from 'lucide-react';

const stackCategories = [
  {
    name: 'Frontend Architectures',
    icon: Monitor,
    description: 'Component-driven client applications.',
    items: ['React 18', 'Next.js 14', 'TypeScript', 'Tailwind CSS', 'Framer Motion']
  },
  {
    name: 'Backend & Data',
    icon: Server,
    description: 'Scalable APIs and robust databases.',
    items: ['Node.js', 'PostgreSQL', 'Supabase', 'Express', 'Redis']
  },
  {
    name: 'AI Operations',
    icon: BrainCircuit,
    description: 'Autonomous agents and LLM pipelines.',
    items: ['OpenAI API', 'Anthropic', 'Google Gemini', 'LangChain', 'Vector DBs']
  },
  {
    name: 'Infrastructure',
    icon: Cloud,
    description: 'Cloud hosting and deployment pipelines.',
    items: ['GitHub Actions', 'Vercel', 'Docker', 'AWS', 'Cloudflare']
  }
];

export function TechStack() {
  return (
    <section id="stack" className="px-6 lg:px-16 pb-24 relative bg-gray-50/50">
      <div className="max-w-7xl mx-auto border-t border-[#E5E7EB] pt-16">
        
        <div className="mb-12">
          <div className="inline-flex items-center space-x-2 mb-6 px-3 py-1 text-[11px] font-extrabold tracking-[0.2em] text-[#0F172A] uppercase bg-white rounded-full border border-[#E5E7EB] w-fit shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3366FF]" />
            <span>STACK</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Technical Foundation</h2>
          <p className="mt-4 text-xl text-[#64748B] max-w-2xl leading-relaxed">
            A curated environment optimized for security, performance, and highly scalable system architectures.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stackCategories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white border border-[#E5E7EB] rounded-3xl p-8 hover:shadow-[0_8px_30px_rgb(51,102,255,0.08)] hover:border-[#3366FF]/30 transition-all duration-300 group flex flex-col hover:-translate-y-1 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white to-[#3366FF]/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="w-12 h-12 rounded-xl bg-[#F8FAFC] border border-[#E5E7EB] flex items-center justify-center text-[#64748B] mb-6 group-hover:bg-[#3366FF]/5 group-hover:border-[#3366FF]/20 group-hover:text-[#3366FF] transition-colors duration-300">
                <category.icon className="w-6 h-6 stroke-[1.5]" />
              </div>
              
              <h3 className="text-lg font-extrabold tracking-tight text-[#0F172A] mb-2 group-hover:text-[#3366FF] transition-colors">
                {category.name}
              </h3>
              
              <p className="text-sm font-medium text-[#64748B] mb-8 line-clamp-2">
                {category.description}
              </p>
              
              <div className="mt-auto flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span key={item} className="text-[11px] font-bold tracking-wider uppercase text-[#334155] bg-[#F1F5F9] border border-transparent px-2.5 py-1.5 rounded-lg group-hover:bg-white group-hover:border-[#E5E7EB] transition-colors duration-300">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
