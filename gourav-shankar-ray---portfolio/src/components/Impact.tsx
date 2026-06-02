import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { supabase, ImpactMetric } from '../lib/supabase';
import { Activity } from 'lucide-react';

function parseValueString(valStr: string) {
  const match = valStr.match(/^([^\d]*)(\d+(?:\.\d+)?)([^\d]*)$/);
  if (match) {
    return {
      prefix: match[1],
      value: parseFloat(match[2]),
      suffix: match[3]
    };
  }
  return { prefix: '', value: 0, suffix: valStr, isStringOnly: true };
}

function Counter({ valStr, duration = 2 }: { valStr: string, duration?: number }) {
  const { prefix, value, suffix, isStringOnly } = parseValueString(valStr);
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px" });

  useEffect(() => {
    if (isStringOnly) return;
    if (!isInView) return;
    
    let startTime: number;
    let animationFrame: number;

    const updateCounter = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      
      if (progress < duration * 1000) {
        const nextValue = Math.min(0 + (value - 0) * (progress / (duration * 1000)), value);
        setCount(nextValue);
        animationFrame = requestAnimationFrame(updateCounter);
      } else {
        setCount(value);
      }
    };

    animationFrame = requestAnimationFrame(updateCounter);
    
    return () => cancelAnimationFrame(animationFrame);
  }, [value, duration, isInView, isStringOnly]);

  if (isStringOnly) {
    return (
      <span ref={ref} className="font-extrabold tracking-tighter text-[#0F172A] tabular-nums">
        {valStr}
      </span>
    );
  }

  // format slightly to prevent long decimals unless needed
  const displayCount = count % 1 !== 0 ? count.toFixed(1) : Math.round(count).toString();

  return (
    <span ref={ref} className="font-extrabold tracking-tighter text-[#0F172A] tabular-nums">
      {prefix}{displayCount}{suffix}
    </span>
  );
}

export function Impact() {
  const [metrics, setMetrics] = useState<ImpactMetric[]>([]);

  useEffect(() => {
    const fetchMetrics = async () => {
      const { data, error } = await supabase
        .from('impact_metrics')
        .select('*')
        .order('display_order', { ascending: true });
        
      if (!error && data) {
        const publishedMetrics = (data as ImpactMetric[]).filter(m => {
          try {
            if (!m.icon) return true;
            return JSON.parse(m.icon).published !== false;
          } catch {
            return true;
          }
        });
        setMetrics(publishedMetrics);
      }
    };
    fetchMetrics();
  }, []);

  if (metrics.length === 0) return null;

  return (
    <section id="impact" className="px-6 lg:px-16 py-24 bg-[#FAFAFA] relative overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#E5E7EB_1px,transparent_1px),linear-gradient(to_bottom,#E5E7EB_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_20%,transparent_100%)] opacity-[0.08]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#3366FF]/[0.02] blur-[120px] rounded-full pointer-events-none" />
      </div>
      
      <div className="max-w-7xl mx-auto border-t border-[#E5E7EB] pt-16 relative z-10">
        <div className="mb-20 relative">
          <div className="relative inline-block mb-6 pt-2">
            <div className="absolute inset-0 bg-[#3366FF]/20 blur-md rounded-full pointer-events-none transform scale-110" />
            <div className="relative inline-flex items-center space-x-2 px-3 py-1 text-[11px] font-extrabold tracking-[0.2em] text-[#0F172A] uppercase bg-white/90 backdrop-blur-sm rounded-full border border-[#E5E7EB] shadow-[0_2px_10px_rgba(0,0,0,0.02)] w-fit z-10">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3366FF]" />
              <span>IMPACT</span>
            </div>
          </div>
          
          <div className="relative">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter mb-6 max-w-3xl text-[#0F172A] leading-[1.05]">
              Building systems that create <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3366FF] to-[#0F172A] pb-[0.1em] mb-[-0.1em] inline-block">measurable outcomes.</span>
            </h2>
            <motion.div 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="h-[2px] bg-gradient-to-r from-[#3366FF] to-transparent origin-left w-32 mt-2"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%]" />
          
          {metrics.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white/80 backdrop-blur-xl border border-[#E5E7EB] rounded-[24px] p-8 flex flex-col justify-center items-center text-center shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_60px_-15px_rgba(51,102,255,0.15)] hover:border-[#3366FF]/30 transition-all duration-500 hover:scale-[1.03] hover:-translate-y-1 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#3366FF]/0 to-[#3366FF]/[0.04] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-[2px] bg-gradient-to-r from-transparent via-[#3366FF]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="mb-6 p-4 rounded-xl bg-[#F8FAFC] border border-[#E5E7EB]/50 group-hover:bg-white group-hover:border-[#3366FF]/20 group-hover:shadow-[0_0_20px_rgba(51,102,255,0.12)] transition-all duration-500 relative z-10">
                <Activity className="w-7 h-7 text-[#64748B] group-hover:text-[#3366FF] transition-colors duration-500 relative z-10" />
                <div className="absolute inset-0 bg-[#3366FF]/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl z-0" />
              </div>
              
              <div className="text-4xl md:text-[42px] font-extrabold mb-3 group-hover:text-[#3366FF] transition-colors duration-500 leading-none">
                <Counter valStr={stat.metric_value} duration={2} />
              </div>
              
              <div className="h-1 w-8 bg-[#E5E7EB] rounded-full mb-5 group-hover:bg-[#3366FF] group-hover:w-16 transition-all duration-500" />
              
              <p className="text-[#0F172A] font-bold text-sm tracking-wide relative z-10 mb-1">
                {stat.metric_label}
              </p>
              {stat.icon && JSON.parse(stat.icon || '{}').subtitle && (
                <p className="text-[#64748B] font-medium text-xs relative z-10">
                  {JSON.parse(stat.icon || '{}').subtitle}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
