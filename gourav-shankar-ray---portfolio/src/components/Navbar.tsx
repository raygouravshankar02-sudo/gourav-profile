import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { Button } from './ui/Button';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Default to light aesthetic per Professional Polish theme
    document.documentElement.classList.remove('dark');
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['about', 'expertise', 'projects', 'process', 'impact', 'contact'];
      let currentSection = '';
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            currentSection = section;
          }
        }
      }
      setActiveSection(currentSection);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  // Handle cross-page scrolling seamlessly
  useEffect(() => {
    if (location.hash) {
      setTimeout(() => {
        const id = location.hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location.pathname, location.hash]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/#about', sectionId: 'about' },
    { name: 'Capabilities', href: '/#expertise', sectionId: 'expertise' },
    { name: 'Projects', href: '/#projects', sectionId: 'projects' },
    { name: 'Process', href: '/#process', sectionId: 'process' },
    { name: 'Impact', href: '/#impact', sectionId: 'impact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    
    if (href === '/') {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (location.pathname === '/' && href.startsWith('/#')) {
      const id = href.replace('/#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        // Update URL hash without jumping
        window.history.pushState(null, '', href);
      }
    } else {
      navigate(href);
    }
  };

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled 
          ? "bg-[#FAFAFA]/90 backdrop-blur-md border-b border-[#E5E7EB]/50 py-3 shadow-sm" 
          : "bg-transparent border-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-16 flex items-center justify-between">
        <Link to="/" className="text-lg font-bold tracking-tighter uppercase text-[#0F172A]" onClick={(e) => handleNavClick(e, '/')}>
          Gourav Kumar
        </Link>
        
        <nav className="hidden md:flex items-center space-x-10 text-sm font-medium text-[#64748B]">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={cn(
                "transition-colors",
                activeSection === link.sectionId || (link.name === 'Home' && location.pathname === '/' && !location.hash && activeSection === '')
                  ? "text-[#2563EB] font-semibold" 
                  : "hover:text-[#0F172A]"
              )}
            >
              {link.name}
            </a>
          ))}
          <a
            href="/#contact"
            onClick={(e) => handleNavClick(e, '/#contact')}
            className={cn(
              "font-semibold underline underline-offset-4 transition-colors",
              activeSection === 'contact' ? "text-[#0F172A]" : "text-[#2563EB] hover:text-[#0F172A]"
            )}
          >
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-4 md:hidden">
          <button 
            className="w-9 h-9 flex items-center justify-center text-[#0F172A]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-[#FAFAFA] border-b border-[#E5E7EB] p-6 shadow-xl flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={cn(
                  "text-lg font-medium py-2 border-b border-transparent hover:border-[#E5E7EB]",
                  activeSection === link.sectionId || (link.name === 'Home' && location.pathname === '/' && !location.hash && activeSection === '')
                    ? "text-[#2563EB]"
                    : "text-[#0F172A]"
                )}
              >
                {link.name}
              </a>
            ))}
            <a href="/#contact" onClick={(e) => handleNavClick(e, '/#contact')}>
              <Button variant="primary" className="w-full mt-4">Contact</Button>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
