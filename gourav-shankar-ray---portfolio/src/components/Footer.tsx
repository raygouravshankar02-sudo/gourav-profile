import { Github, Linkedin, Twitter, Mail, ArrowUpRight, Phone, Instagram, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number]
    }
  }
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-white pt-24 pb-12 overflow-hidden border-t border-[#E5E7EB]">
      {/* Animated Blue Divider */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#E5E7EB] to-transparent" />
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-7xl mx-auto px-6 lg:px-16"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8 mb-16">
          
          {/* Left: Profile Section */}
          <motion.div variants={itemVariants} className="flex flex-col max-w-sm">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-[#F8FAFC] border border-[#E5E7EB] flex items-center justify-center font-extrabold text-[#0F172A] tracking-tighter text-lg shadow-sm">
                GK
              </div>
              <span className="font-bold tracking-tight text-xl text-[#0F172A]">Gourav Kumar</span>
            </div>
            <p className="text-base font-medium text-[#64748B] leading-relaxed">
              AI Automation & Software Systems Builder
            </p>
          </motion.div>

          {/* Right: Contact & Connect */}
          <motion.div variants={itemVariants} className="w-full">
            <h3 className="text-xs font-extrabold text-[#94A3B8] uppercase tracking-widest mb-6">Contact & Connect</h3>
            
            <div className="flex flex-col space-y-6">
              <a href="mailto:raygouravshankar@gmail.com" className="group flex flex-col items-start w-fit">
                <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider mb-1">Email</span>
                <span className="text-base sm:text-lg font-medium text-[#0F172A] group-hover:text-[#3366FF] transition-colors relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-[1.5px] after:bottom-0 after:left-0 after:bg-[#3366FF] after:origin-bottom-right after:transition-transform after:duration-300 group-hover:after:scale-x-100 group-hover:after:origin-bottom-left inline-block">raygouravshankar@gmail.com</span>
              </a>
              
              <a href="tel:+919229702232" className="group flex flex-col items-start w-fit">
                <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider mb-1">Phone</span>
                <span className="text-base sm:text-lg font-medium text-[#0F172A] group-hover:text-[#3366FF] transition-colors relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-[1.5px] after:bottom-0 after:left-0 after:bg-[#3366FF] after:origin-bottom-right after:transition-transform after:duration-300 group-hover:after:scale-x-100 group-hover:after:origin-bottom-left inline-block">+91 9229702232</span>
              </a>

              <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex items-center justify-center sm:justify-start gap-4 mt-6 pt-6 border-t border-[#E5E7EB]"
              >
                <motion.a variants={itemVariants} href="https://wa.me/919229702232" target="_blank" rel="noopener noreferrer" className="w-[48px] h-[48px] rounded-[14px] bg-white border border-[#E5E7EB] flex items-center justify-center text-[#64748B] hover:text-[#25D366] hover:border-[#25D366]/30 hover:bg-gradient-to-br hover:from-white hover:to-[#25D366]/10 transition-all duration-300 hover:shadow-[0_8px_20px_rgba(37,211,102,0.2)] hover:-translate-y-1 group">
                  <MessageCircle className="w-[22px] h-[22px] group-hover:scale-110 transition-transform duration-300" />
                </motion.a>
                
                <motion.a variants={itemVariants} href="https://www.instagram.com/gourav_kumar_1407" target="_blank" rel="noopener noreferrer" className="w-[48px] h-[48px] rounded-[14px] bg-white border border-[#E5E7EB] flex items-center justify-center text-[#64748B] hover:text-[#E1306C] hover:border-[#E1306C]/30 hover:bg-gradient-to-br hover:from-white hover:to-[#E1306C]/10 transition-all duration-300 hover:shadow-[0_8px_20px_rgba(225,48,108,0.2)] hover:-translate-y-1 group">
                  <Instagram className="w-[22px] h-[22px] group-hover:scale-110 group-hover:rotate-[3deg] transition-transform duration-300" />
                </motion.a>

                <motion.a variants={itemVariants} href="https://www.linkedin.com/in/gourav-kumar-982138407" target="_blank" rel="noopener noreferrer" className="w-[48px] h-[48px] rounded-[14px] bg-white border border-[#E5E7EB] flex items-center justify-center text-[#64748B] hover:text-[#0A66C2] hover:border-[#0A66C2]/30 hover:bg-gradient-to-br hover:from-white hover:to-[#0A66C2]/10 transition-all duration-300 hover:shadow-[0_8px_20px_rgba(10,102,194,0.2)] hover:-translate-y-1 group">
                  <Linkedin className="w-[22px] h-[22px] group-hover:scale-110 transition-transform duration-300" />
                </motion.a>

                <motion.a variants={itemVariants} href="https://x.com/Kumar9461Gourav" target="_blank" rel="noopener noreferrer" className="w-[48px] h-[48px] rounded-[14px] bg-white border border-[#E5E7EB] flex items-center justify-center text-[#64748B] hover:text-[#3366FF] hover:border-[#3366FF]/30 hover:bg-gradient-to-br hover:from-white hover:to-[#3366FF]/5 transition-all duration-300 hover:shadow-[0_8px_20px_rgba(51,102,255,0.2)] hover:-translate-y-1 group">
                  <Twitter className="w-[22px] h-[22px] group-hover:scale-110 transition-transform duration-300" />
                </motion.a>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar Container */}
        <motion.div variants={itemVariants} className="flex flex-col md:flex-row items-center justify-between border-t border-[#E5E7EB] pt-8 space-y-4 md:space-y-0">
          <span className="text-xs font-medium text-[#94A3B8]">
            &copy; {currentYear} Gourav Kumar. All rights reserved.
          </span>
          <Link to="/admin" className="text-xs font-medium text-[#94A3B8] hover:text-[#3366FF] transition-colors">
            Admin Login
          </Link>
        </motion.div>
      </motion.div>
    </footer>
  );
}
