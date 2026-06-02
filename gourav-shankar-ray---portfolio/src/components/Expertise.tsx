import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Globe, Layers, Briefcase, Zap, Network, ArrowRight, ArrowUpRight, X, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/Button';
import { Link } from 'react-router-dom';

const expertiseItems = [
  {
    id: 'ai-automation',
    title: 'AI Automation',
    description: 'Building AI-powered workflows and intelligent systems that automate repetitive tasks, improve efficiency, and support better decision-making.',
    icon: Cpu,
    projectCount: 8,
    technologies: ['AI Agents', 'Automation', 'LLMs', 'Workflows'],
    color: 'from-blue-500 to-cyan-400',
    details: {
        overview: 'Intelligent workflows that dramatically reduce manual effort by embedding autonomous AI agents directly into your operational systems. From unstructured data extraction to complex decision routing, solutions integrate seamlessly with modern APIs and legacy databases.',
        problemsSolved: ['High manual data entry costs', 'Slow customer support routing', 'Complex document analysis bottlenecks'],
        benefits: ['Up to 85% reduction in processing time', '24/7 autonomous operations', 'Scalable context-aware systems'],
        caseStudy: {
            name: 'Financial Data Parser',
            result: 'Automated 50,000 document extractions monthly with 99.8% accuracy.',
            link: '/projects'
        }
    }
  },
  {
    id: 'web-development',
    title: 'Web Development',
    description: 'Creating modern, high-performance web experiences focused on usability, speed, responsiveness, and scalability.',
    icon: Globe,
    projectCount: 15,
    technologies: ['Frontend', 'Performance', 'Responsive Design', 'UX'],
    color: 'from-indigo-500 to-purple-400',
    details: {
        overview: 'Building blazing fast, SEO-optimized web applications with modern architectures. Creating component-driven user interfaces that feel native, responsive, and delightful to interact with.',
        problemsSolved: ['Poor core web vitals', 'Inconsistent design systems', 'Low frontend conversion rates'],
        benefits: ['Sub-second page load times', 'Accessible WCAG compliance', 'Fluid and engaging user experiences'],
        caseStudy: {
            name: 'E-commerce Storefront Redesign',
            result: 'Increased conversion rate by 24% through performance and UX optimizations.',
            link: '/projects'
        }
    }
  },
  {
    id: 'full-stack',
    title: 'Full Stack Applications',
    description: 'Developing complete software solutions with robust backend systems, scalable architectures, APIs, and seamless user experiences.',
    icon: Layers,
    projectCount: 12,
    technologies: ['Backend Systems', 'API Development', 'Database Design', 'Architecture'],
    color: 'from-emerald-500 to-teal-400',
    details: {
        overview: 'End-to-end web application development covering secure APIs, scalable databases, and stateful frontends. Architecting systems built for thousands of concurrent users with complex business logic.',
        problemsSolved: ['Monolithic system tech debt', 'Insecure or slow APIs', 'Data inconsistency'],
        benefits: ['Scalable cloud-native architecture', 'Secure authentication and RBAC', 'Real-time data synchronization'],
        caseStudy: {
            name: 'Multi-tenant SaaS Platform',
            result: 'Supported 10,000+ active users with sub-100ms API response times.',
            link: '/projects'
        }
    }
  },
  {
    id: 'business-systems',
    title: 'Business Systems',
    description: 'Designing digital platforms that support business operations, customer management, internal workflows, and long-term growth.',
    icon: Briefcase,
    projectCount: 5,
    technologies: ['Operations', 'CRM Systems', 'Business Platforms', 'Integrations'],
    color: 'from-orange-500 to-amber-400',
    details: {
        overview: 'Custom CRM, ERP, and internal tooling designed perfectly for your unique operational workflows. Moving beyond spreadsheets to purpose-built software that empowers your team.',
        problemsSolved: ['Fragmented operational data', 'Reliance on fragile spreadsheets', 'Lack of business intelligence'],
        benefits: ['Single source of truth', 'Custom dashboards and reporting', 'Streamlined employee onboarding'],
        caseStudy: {
            name: 'Custom ERP Dashboard',
            result: 'Replaced 12 separate spreadsheets with a unified operational dashboard.',
            link: '/projects'
        }
    }
  },
  {
    id: 'workflow-automation',
    title: 'Workflow Automation',
    description: 'Automating business processes to reduce manual work, eliminate bottlenecks, and improve productivity across teams.',
    icon: Zap,
    projectCount: 10,
    technologies: ['Automation', 'Integrations', 'Workflows', 'Optimization'],
    color: 'from-pink-500 to-rose-400',
    details: {
        overview: 'Connecting disparate software tools to "talk" to each other automatically. Eliminating repetitive tasks by routing data dynamically across CRM, email, accounting, and project management applications.',
        problemsSolved: ['Copy-pasting between applications', 'Lost leads due to delayed follow-ups', 'Human error in data transfer'],
        benefits: ['Zero-touch lead routing', 'Automated invoicing triggers', 'Always-syncing data pipelines'],
        caseStudy: {
            name: 'Lead-to-Invoice Pipeline',
            result: 'Saved team members 15 hours a week in administrative manual syncing.',
            link: '/projects'
        }
    }
  },
  {
    id: 'digital-infra',
    title: 'Digital Infrastructure',
    description: 'Building scalable cloud infrastructure, databases, deployment environments, and reliable foundations for modern software systems.',
    icon: Network,
    projectCount: 7,
    technologies: ['Cloud Infrastructure', 'Scalability', 'Deployment', 'Reliability'],
    color: 'from-slate-600 to-gray-400',
    details: {
        overview: 'Engineering the hidden backbone of modern applications. Ensuring your apps deploy effortlessly, scale automatically under load, and recover quickly from unexpected failures.',
        problemsSolved: ['Slow, manual deployment processes', 'Application downtime during spikes', 'Inconsistent local vs prod environments'],
        benefits: ['Automated zero-downtime deployments', 'Infrastructure as Code (IaC) reliability', 'Optimized cloud compute costs'],
        caseStudy: {
            name: 'Cloud Migration & CI/CD',
            result: 'Reduced deployment time from 2 hours to 5 minutes with automated testing.',
            link: '/projects'
        }
    }
  }
];

export function Expertise() {
  const [selectedExpertise, setSelectedExpertise] = useState<typeof expertiseItems[0] | null>(null);

  // Prevent scroll when modal is open
  useEffect(() => {
    if (selectedExpertise) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedExpertise]);

  return (
    <section id="expertise" className="px-6 lg:px-16 pb-16 pt-16 relative">
      <div className="max-w-7xl mx-auto border-t border-[#E5E7EB] pt-16">
        
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center space-x-2 mb-6 px-3 py-1 text-[11px] font-extrabold tracking-[0.2em] text-[#0F172A] uppercase bg-[#F8FAFC] rounded-full border border-[#E5E7EB] w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3366FF]" />
              <span>CAPABILITIES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Core Capabilities</h2>
            <p className="text-xl text-[#64748B] max-w-2xl leading-relaxed">
              Specialized in bridging the gap between sophisticated engineering and tangible business value.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertiseItems.map((item, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              key={item.id}
              onClick={() => setSelectedExpertise(item)}
              className="group relative flex flex-col p-6 bg-white border border-[#E5E7EB] rounded-[24px] overflow-hidden cursor-pointer hover:border-[#3366FF]/40 hover:shadow-[0_8px_30px_rgb(51,102,255,0.12)] transition-all duration-500 hover:-translate-y-1.5"
            >
              {/* Premium Background Glow effects */}
              <div className="absolute inset-0 bg-gradient-to-br from-white to-[#F8FAFC] z-0" />
              <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-[#3366FF] opacity-0 group-hover:opacity-[0.04] transition-opacity duration-700 blur-3xl rounded-full z-0 pointer-events-none transform translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#3366FF] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />
              
              <div className="relative z-10 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#3366FF]/5 border border-[#3366FF]/10 flex items-center justify-center text-[#3366FF] group-hover:scale-110 group-hover:rotate-3 group-hover:bg-[#3366FF] group-hover:text-white group-hover:border-[#3366FF] group-hover:shadow-[0_0_20px_rgba(51,102,255,0.3)] transition-all duration-500">
                    <motion.div
                      animate={{ y: [0, -1.5, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <item.icon className="w-5 h-5 stroke-[2]" />
                    </motion.div>
                  </div>

                </div>
                
                <h3 className="text-[19px] font-bold mb-2 text-[#3366FF] transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-sm text-[#64748B] leading-relaxed mb-6 flex-1 group-hover:text-[#334155] transition-colors duration-300">
                  {item.description}
                </p>

                <div className="flex flex-col space-y-4 mt-auto">
                  <div className="flex flex-wrap gap-1.5">
                    {item.technologies.slice(0, 3).map(tech => (
                      <span key={tech} className="text-[10px] font-semibold tracking-wider text-[#64748B] bg-[#F1F5F9] border border-[#E5E7EB] px-1.5 py-0.5 rounded group-hover:border-[#3366FF]/20 hover:-translate-y-0.5 transition-all duration-300">
                        {tech}
                      </span>
                    ))}
                    {item.technologies.length > 3 && (
                      <span className="text-[10px] font-semibold tracking-wider text-[#64748B] bg-[#F1F5F9] border border-[#E5E7EB] px-1.5 py-0.5 rounded group-hover:border-[#3366FF]/20 transition-colors">
                        +{item.technologies.length - 3}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center text-xs font-bold tracking-tight text-[#3366FF] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                    Learn More <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Slide-over Modal */}
      <AnimatePresence>
        {selectedExpertise && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-[#0F172A]/40 backdrop-blur-sm cursor-pointer"
              onClick={() => setSelectedExpertise(null)}
            />
            <motion.div 
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-2xl h-full bg-white shadow-2xl flex flex-col border-l border-[#E5E7EB] z-10 overflow-hidden"
            >
              <div className="flex items-center justify-between p-6 border-b border-[#E5E7EB]">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${selectedExpertise.color} flex items-center justify-center text-white`}>
                    <selectedExpertise.icon className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold tracking-widest text-[#64748B] uppercase">Capability Detail</div>
                    <h3 className="text-lg font-bold tracking-tight">{selectedExpertise.title}</h3>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedExpertise(null)}
                  className="w-10 h-10 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] flex items-center justify-center text-[#64748B] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 lg:p-12">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-6">
                  {selectedExpertise.title}
                </h2>
                <p className="text-xl text-[#64748B] leading-relaxed mb-12">
                  {selectedExpertise.details.overview}
                </p>

                <div className="grid md:grid-cols-2 gap-12 mb-16">
                  <div>
                    <h4 className="text-sm font-bold tracking-widest text-[#0F172A] uppercase mb-6 flex items-center">
                      <Zap className="w-4 h-4 mr-2 text-[#2563EB]" /> Business Value
                    </h4>
                    <ul className="space-y-4">
                      {selectedExpertise.details.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start">
                          <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 shrink-0" />
                          <span className="text-[#334155] leading-relaxed">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold tracking-widest text-[#0F172A] uppercase mb-6 flex items-center">
                      <X className="w-4 h-4 mr-2 text-rose-500 shrink-0" /> Problems Solved
                    </h4>
                    <ul className="space-y-4">
                      {selectedExpertise.details.problemsSolved.map((problem, i) => (
                        <li key={i} className="flex items-start">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#94A3B8] mr-3 shrink-0 mt-2.5" />
                          <span className="text-[#64748B] leading-relaxed">{problem}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-[#F8FAFC] border border-[#E5E7EB] rounded-2xl p-8 mb-16">
                  <h4 className="text-xs font-bold tracking-widest text-[#64748B] uppercase mb-6">Core Technologies</h4>
                  <div className="flex flex-wrap gap-3">
                    {selectedExpertise.technologies.map(tech => (
                      <span key={tech} className="bg-white border border-[#E5E7EB] px-4 py-2 rounded-xl text-sm font-semibold text-[#0F172A] shadow-sm hover:border-[#2563EB]/40 transition-colors">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-16">
                  <h4 className="text-sm font-bold tracking-widest text-[#0F172A] uppercase mb-6">Featured Case Study & Projects</h4>
                  <div className="group block border border-[#E5E7EB] rounded-2xl p-6 hover:border-[#2563EB] hover:shadow-md transition-all duration-300">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <h5 className="font-bold text-lg mb-2 group-hover:text-[#2563EB] transition-colors text-[#0F172A]">{selectedExpertise.details.caseStudy.name}</h5>
                        <p className="text-[#64748B]">{selectedExpertise.details.caseStudy.result}</p>
                      </div>
                      <Link to={selectedExpertise.details.caseStudy.link} onClick={() => setSelectedExpertise(null)}>
                        <Button variant="secondary" className="shrink-0 bg-white">
                          View Project <ArrowUpRight className="w-4 h-4 ml-2" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-[#E5E7EB] bg-[#FAFAFA] flex flex-col sm:flex-row justify-between items-center gap-4">
                 <p className="text-sm font-medium text-[#64748B]">Ready to implement {selectedExpertise.title.toLowerCase()}?</p>
                 <Link to="/#contact" onClick={() => setSelectedExpertise(null)}>
                   <Button variant="primary">Start a Conversation</Button>
                 </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
