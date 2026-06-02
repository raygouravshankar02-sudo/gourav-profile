import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { FileText, Users, Activity, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AdminDashboard() {
  const [stats, setStats] = useState({
    totalProjects: 0,
    publishedProjects: 0,
    totalLeads: 0,
    newLeads: 0,
    totalImpactMetrics: 0
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    
    // Total Projects
    const { count: totalProjects } = await supabase
      .from('projects')
      .select('*', { count: 'exact', head: true });

    // Published Projects
    const { count: publishedProjects } = await supabase
      .from('projects')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'published');

    // Total Leads
    const { count: totalLeads } = await supabase
      .from('contact_leads')
      .select('*', { count: 'exact', head: true });

    // New Leads (e.g. past 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const { count: newLeads } = await supabase
      .from('contact_leads')
      .select('*', { count: 'exact', head: true })
      .gte('created_at', sevenDaysAgo.toISOString());

    // Total Impact Metrics
    const { count: totalImpactMetrics } = await supabase
      .from('impact_metrics')
      .select('*', { count: 'exact', head: true });

    setStats({
      totalProjects: totalProjects || 0,
      publishedProjects: publishedProjects || 0,
      totalLeads: totalLeads || 0,
      newLeads: newLeads || 0,
      totalImpactMetrics: totalImpactMetrics || 0
    });
    
    setLoading(false);
  };

  if (loading) return <div>Loading dashboard...</div>;

  return (
    <div className="max-w-6xl w-full">
      <h2 className="text-2xl font-bold tracking-tight mb-8">Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Projects Card */}
        <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 hover:shadow-sm transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-[#0F172A]">Projects</h3>
            <div className="p-2 bg-[#3366FF]/10 text-[#3366FF] rounded-lg">
              <FileText className="w-5 h-5" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl font-bold">{stats.totalProjects}</div>
            <div className="text-sm font-medium text-[#64748B]">
              <span className="text-green-600 font-semibold">{stats.publishedProjects}</span> published
            </div>
          </div>
          <Link to="/admin/projects" className="mt-4 block text-sm font-semibold text-[#3366FF] hover:underline">
            Manage Projects →
          </Link>
        </div>

        {/* Contact Leads Card */}
        <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 hover:shadow-sm transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-[#0F172A]">Contact Leads</h3>
            <div className="p-2 bg-[#3366FF]/10 text-[#3366FF] rounded-lg">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl font-bold">{stats.totalLeads}</div>
            <div className="text-sm font-medium text-[#64748B]">
              <span className="text-[#3366FF] font-semibold">{stats.newLeads}</span> new this week
            </div>
          </div>
          <Link to="/admin/contact-leads" className="mt-4 block text-sm font-semibold text-[#3366FF] hover:underline">
            View Leads →
          </Link>
        </div>

        {/* Impact Metrics Card */}
        <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 hover:shadow-sm transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-[#0F172A]">Impact Metrics</h3>
            <div className="p-2 bg-[#3366FF]/10 text-[#3366FF] rounded-lg">
              <Activity className="w-5 h-5" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl font-bold">{stats.totalImpactMetrics}</div>
            <div className="text-sm font-medium text-[#64748B]">
              Active on frontend
            </div>
          </div>
          <Link to="/admin/impact-metrics" className="mt-4 block text-sm font-semibold text-[#3366FF] hover:underline">
            Manage Metrics →
          </Link>
        </div>

      </div>
    </div>
  );
}
