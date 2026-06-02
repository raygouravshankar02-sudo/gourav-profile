import { useState, useEffect } from 'react';
import { Outlet, Navigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../lib/useAuth';
import { hasSupabase } from '../../lib/supabase';
import { LayoutDashboard, FileText, Settings, LogOut, AlertCircle, BarChart, Activity, Users, Image as ImageIcon, Menu, X, HardDrive } from 'lucide-react';
import { supabase } from '../../lib/supabase';

export function AdminLayout() {
  const { session, loading } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Close sidebar on route change on mobile
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-[#FAFAFA]">Loading...</div>;

  if (!hasSupabase) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAFAFA] p-6">
        <div className="bg-white p-8 rounded-2xl border border-red-200 shadow-sm max-w-md w-full text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Supabase Required</h2>
          <p className="text-[#64748B] mb-6">
            Please configure your Supabase credentials in the .env file to access the CMS.
          </p>
        </div>
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  const navLinks = [
    { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', exact: true },
    { to: '/admin/projects', icon: FileText, label: 'Projects' },
    { to: '/admin/hero-section', icon: BarChart, label: 'Hero Section' },
    { to: '/admin/impact-metrics', icon: Activity, label: 'Impact Metrics' },
    { to: '/admin/contact-leads', icon: Users, label: 'Contact Leads' },
    { to: '/admin/media-library', icon: ImageIcon, label: 'Media Library' },
    { to: '/admin/storage', icon: HardDrive, label: 'Storage Manager' },
  ];

  return (
    <div className="min-h-screen bg-[#F1F5F9] flex font-sans text-[#0F172A] overflow-hidden w-full relative">
      
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-[#0F172A]/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-[#E5E7EB] flex flex-col transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-16 flex items-center justify-between px-6 border-b border-[#E5E7EB]">
          <span className="font-bold tracking-tight">Gourav CMS</span>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-[#64748B] hover:text-[#0F172A]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navLinks.map((link) => {
            const isActive = link.exact 
              ? location.pathname === link.to
              : location.pathname.startsWith(link.to);
              
            return (
              <Link 
                key={link.to}
                to={link.to} 
                className={`flex items-center px-3 py-2 rounded-lg font-medium transition-colors ${
                  isActive ? 'bg-[#F1F5F9] text-[#2563EB]' : 'text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
                }`}
              >
                <link.icon className="w-5 h-5 mr-3" />
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-[#E5E7EB] space-y-2">
          <a
            href="/"
            className="flex items-center w-full px-3 py-2 rounded-lg font-medium text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#2563EB] transition-colors"
          >
            <span className="w-5 h-5 mr-3 flex items-center justify-center">🌐</span>
            View Website
          </a>
          <button 
            onClick={() => supabase.auth.signOut()}
            className="flex items-center w-full px-3 py-2 rounded-lg font-medium text-[#64748B] hover:bg-red-50 hover:text-red-600 transition-colors"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden min-w-0">
        <header className="h-auto min-h-[64px] flex flex-col sm:flex-row sm:items-center justify-between px-4 sm:px-8 py-3 sm:py-0 bg-white border-b border-[#E5E7EB] gap-3">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-[#64748B] hover:text-[#0F172A]"
            >
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="font-semibold text-lg truncate">{
              location.pathname.includes('/projects') ? 'Projects' : 
              location.pathname.includes('/hero-section') ? 'Hero Section' :
              location.pathname.includes('/impact-metrics') ? 'Impact Metrics' :
              location.pathname.includes('/contact-leads') ? 'Contact Leads' :
              location.pathname.includes('/media-library') ? 'Media Library' :
              location.pathname.includes('/storage') ? 'Storage Manager' :
              'Dashboard'
            }</h1>
          </div>
          
          <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm font-medium text-[#64748B]">
            <div className="flex items-center gap-2 whitespace-nowrap">
              <span className={`w-2 h-2 rounded-full ${session ? 'bg-green-500' : 'bg-red-500'}`}></span>
              <span className="hidden sm:inline">{session ? 'Session Active' : 'Session Expired'}</span>
            </div>
            <div className="px-2 py-1 bg-[#F1F5F9] rounded-md text-[10px] sm:text-xs font-mono whitespace-nowrap">
              Role: {session?.user?.app_metadata?.role || session?.user?.role || 'authenticated'}
            </div>
            <div className="truncate max-w-[150px] sm:max-w-xs">{session?.user?.email}</div>
          </div>
        </header>
        
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-8 w-full">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
