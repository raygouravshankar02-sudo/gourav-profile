import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/Button';
import { supabase } from '../lib/supabase';
import { Send, CheckCircle2, AlertCircle, Clock, CalendarDays, ChevronDown } from 'lucide-react';

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error' | 'validation_error'>('idle');
  const [phoneError, setPhoneError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneError('');
    
    // Indian phone number validation
    const digits = formData.phone.replace(/\D/g, '');
    const isValidIndianNumber = digits.length === 10 || (digits.length === 12 && digits.startsWith('91'));
    
    if (!isValidIndianNumber) {
      setPhoneError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    
    setIsSubmitting(true);
    setStatus('idle');

    try {
      if (import.meta.env.VITE_SUPABASE_URL) {
        const submissionData = {
          name: formData.name,
          email: formData.email || 'Not provided',
          project_type: formData.projectType,
          message: formData.phone ? `Phone: ${formData.phone}\n\n${formData.message}` : formData.message
        };
        const { error } = await supabase
          .from('contact_leads')
          .insert([submissionData]);
          
        if (error) throw error;
      } else {
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log("Mock Submission:", formData);
      }
      
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', projectType: '', message: '' });
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="px-6 mx-auto w-full lg:px-16 pt-16 pb-32 bg-gray-50/50">
      <div className="max-w-7xl mx-auto border-t border-[#E5E7EB] pt-16">
        
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Left Side: Booking Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col"
          >
            <div className="inline-flex items-center space-x-2 mb-6 px-3 py-1 text-[11px] font-extrabold tracking-[0.2em] text-[#0F172A] uppercase bg-white rounded-full border border-[#E5E7EB] w-fit shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3366FF]" />
              <span>CONTACT</span>
            </div>
            
            <h2 className="text-5xl md:text-[64px] font-extrabold tracking-tighter mb-8 leading-[1]">
              Let's Build Something <br/>
              <span className="text-[#3366FF]">Extraordinary.</span>
            </h2>
            
            <p className="text-lg md:text-xl text-[#64748B] font-medium leading-relaxed mb-12 max-w-lg">
              I am currently accepting select new clients for AI automation pipelines, complex full-stack applications, and system architecture consulting.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <div className="flex items-center space-x-3 bg-white border border-[#E5E7EB] px-4 py-3 rounded-2xl shadow-sm">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[#3366FF]">
                  <CalendarDays className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider">Availability</div>
                  <div className="text-sm font-extrabold text-[#0F172A]">Accepting Projects</div>
                </div>
              </div>

              <div className="flex items-center space-x-3 bg-white border border-[#E5E7EB] px-4 py-3 rounded-2xl shadow-sm">
                <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider">Response Time</div>
                  <div className="text-sm font-extrabold text-[#0F172A]">Within 24 Hours</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Enhanced Form */}
          <motion.div
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ duration: 0.6, delay: 0.2 }}
             className="bg-white border border-[#E5E7EB] rounded-[32px] p-8 md:p-10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] relative"
          >
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="w-20 h-20 bg-blue-50 text-[#3366FF] rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-3xl font-extrabold tracking-tight mb-3">Request Received</h3>
                  <p className="text-[#64748B] text-lg mb-8 max-w-sm">Thank you for reaching out. I'll review your details and get back to you shortly.</p>
                  <Button onClick={() => setStatus('idle')} variant="outline" className="hover:border-[#3366FF]/30 hover:text-[#3366FF] transition-all">Submit Another Request</Button>
                </motion.div>
              ) : (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit} 
                  className="space-y-6"
                >
                  {status === 'error' && (
                    <div className="p-4 bg-red-50/50 border border-red-200 text-red-600 rounded-2xl flex items-center text-sm font-medium mb-6">
                      <AlertCircle className="w-5 h-5 mr-3 shrink-0" />
                      Something went wrong. Please try again or email me directly.
                    </div>
                  )}
                  
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-xs font-extrabold uppercase tracking-widest text-[#94A3B8]">Name *</label>
                      <input 
                        id="name"
                        name="name"
                        type="text" 
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full h-14 px-4 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:border-[#3366FF] focus:ring-4 focus:ring-[#3366FF]/10 transition-all font-medium text-[#0F172A]"
                        placeholder="Enter your name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-xs font-extrabold uppercase tracking-widest text-[#94A3B8]">Email *</label>
                      <input 
                        id="email"
                        name="email"
                        type="email" 
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full h-14 px-4 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:border-[#3366FF] focus:ring-4 focus:ring-[#3366FF]/10 transition-all font-medium text-[#0F172A]"
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-xs font-extrabold uppercase tracking-widest text-[#94A3B8]">Phone Number *</label>
                    <input 
                      id="phone"
                      name="phone"
                      type="tel"
                      required 
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full h-14 px-4 rounded-xl border ${phoneError ? 'border-red-500' : 'border-[#E5E7EB]'} bg-[#F8FAFC] focus:bg-white focus:outline-none focus:border-[#3366FF] focus:ring-4 focus:ring-[#3366FF]/10 transition-all font-medium text-[#0F172A]`}
                      placeholder="+91 98765 43210"
                    />
                    {phoneError && <p className="text-sm text-red-500 mt-1">{phoneError}</p>}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="projectType" className="text-xs font-extrabold uppercase tracking-widest text-[#94A3B8]">Project Type *</label>
                    <div className="relative">
                      <select 
                        id="projectType"
                        name="projectType"
                        required
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full h-14 px-4 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:border-[#3366FF] focus:ring-4 focus:ring-[#3366FF]/10 transition-all appearance-none font-medium text-[#0F172A]"
                      >
                        <option value="" disabled>Select Project Type</option>
                        <option value="AI Automation">AI Automation</option>
                        <option value="AI Agent Development">AI Agent Development</option>
                        <option value="Web Application">Web Application</option>
                        <option value="SaaS Platform">SaaS Platform</option>
                        <option value="Portfolio Website">Portfolio Website</option>
                        <option value="E-commerce Website">E-commerce Website</option>
                        <option value="Dashboard & Admin Panel">Dashboard & Admin Panel</option>
                        <option value="Mobile Application">Mobile Application</option>
                        <option value="API Development">API Development</option>
                        <option value="Business Automation">Business Automation</option>
                        <option value="Consulting">Consulting</option>
                        <option value="Other">Other</option>
                      </select>
                      <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-[#64748B]">
                        <ChevronDown className="w-5 h-5" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-xs font-extrabold uppercase tracking-widest text-[#94A3B8]">Project Details *</label>
                    <textarea 
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full p-4 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:border-[#3366FF] focus:ring-4 focus:ring-[#3366FF]/10 transition-all resize-none font-medium text-[#0F172A]"
                      placeholder="Describe your project requirements, goals, timeline, and any specific features you need..."
                    />
                  </div>

                  <Button type="submit" className="w-full !h-14 font-bold bg-[#0F172A] hover:bg-[#3366FF] transition-colors rounded-xl mt-4" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <span className="flex items-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                        Sending Request...
                      </span>
                    ) : (
                      <span className="flex items-center">
                        Submit Request <Send className="w-5 h-5 ml-2" />
                      </span>
                    )}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
