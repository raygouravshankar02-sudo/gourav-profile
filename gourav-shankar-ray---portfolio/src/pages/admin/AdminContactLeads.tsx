import { useState, useEffect } from 'react';
import { supabase, ContactLead } from '../../lib/supabase';
import { ensureDeleteAccess } from '../../lib/authChecks';
import { Trash2, Search, CheckCircle } from 'lucide-react';
import { ConfirmModal } from '../../components/ui/ConfirmModal';
import { toast } from 'sonner';

export function AdminContactLeads() {
  const [leads, setLeads] = useState<ContactLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('contact_leads')
      .select('*')
      .order('created_at', { ascending: false });
      
    if (error) {
      console.error(error);
    } else {
      setLeads(data || []);
    }
    setLoading(false);
  };

  const requestDelete = (id: string) => {
    setItemToDelete(id);
    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!itemToDelete) return;
    setIsDeleting(true);
    if (!(await ensureDeleteAccess())) {
      setIsDeleting(false);
      return;
    }

    console.log(`[DELETE OP] Starting delete for 'contact_leads'. ID:`, itemToDelete);
    const response = await supabase.from('contact_leads').delete().eq('id', itemToDelete).select();
    console.log(`[DELETE OP] Response for 'contact_leads' (id: ${itemToDelete}):`, response);
    
    if (response.error) {
      toast.error(response.error.message);
    } else {
      toast.success('Contact lead deleted successfully');
      fetchLeads();
    }
    
    setIsDeleting(false);
    setDeleteModalOpen(false);
    setItemToDelete(null);
  };

  const handleMarkStatus = async (id: string, status: string) => {
    const { error } = await supabase.from('contact_leads').update({ status }).eq('id', id);
    if (error) alert(error.message);
    else fetchLeads();
  };

  const filteredLeads = leads.filter(lead => 
    lead.name.toLowerCase().includes(search.toLowerCase()) || 
    lead.email.toLowerCase().includes(search.toLowerCase()) ||
    lead.message.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <h2 className="text-2xl font-bold tracking-tight">Contact Leads</h2>
        <div className="relative w-full sm:w-auto">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
          <input 
            type="text" 
            placeholder="Search leads..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3366FF]/20 focus:border-[#3366FF] transition-all"
          />
        </div>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div>Loading leads...</div>
        ) : filteredLeads.length > 0 ? (
          filteredLeads.map(lead => (
            <div key={lead.id} className={`bg-white rounded-xl border p-4 sm:p-6 transition-all ${lead.status === 'new' ? 'border-[#3366FF]/30 shadow-sm' : 'border-[#E5E7EB]'}`}>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4 gap-3">
                <div className="order-2 sm:order-1">
                  <h3 className="text-lg font-bold flex items-center gap-2 flex-wrap mb-1">
                    <span>{lead.name}</span>
                    {lead.status === 'new' && (
                      <span className="px-2 py-0.5 rounded font-semibold bg-blue-100 text-blue-700 text-xs">NEW</span>
                    )}
                  </h3>
                  <a href={`mailto:${lead.email}`} className="text-[#3366FF] hover:underline text-sm truncate block">{lead.email}</a>
                </div>
                <div className="flex items-center justify-between sm:justify-start w-full sm:w-auto order-1 sm:order-2 border-b sm:border-0 pb-3 sm:pb-0 border-[#E5E7EB]">
                  <span className="text-xs text-[#94A3B8] sm:mr-4">{new Date(lead.created_at).toLocaleDateString()}</span>
                  <div className="flex space-x-1 sm:space-x-2">
                    <button 
                      onClick={() => handleMarkStatus(lead.id, lead.status === 'new' ? 'completed' : 'new')}
                      className={`p-2 rounded-lg transition-colors ${lead.status === 'new' ? 'text-[#64748B] hover:text-green-600 hover:bg-green-50' : 'text-green-600 bg-green-50'}`}
                      title="Toggle Read Status"
                    >
                      <CheckCircle className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => requestDelete(lead.id)}
                      className="p-2 text-[#64748B] hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
              <div className="mb-4">
                <span className="text-xs font-semibold tracking-wider text-[#64748B] uppercase">Project Type:</span>
                <span className="ml-2 text-sm text-[#0F172A] break-words">{lead.project_type || 'N/A'}</span>
              </div>
              <div className="bg-[#F8FAFC] p-4 rounded-lg text-[#334155] border border-[#E5E7EB] text-sm break-words whitespace-pre-wrap">
                {lead.message}
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-12 text-center text-[#64748B]">
            No contact leads found.
          </div>
        )}
      </div>

      <ConfirmModal
        isOpen={deleteModalOpen}
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setDeleteModalOpen(false);
          setItemToDelete(null);
        }}
        isLoading={isDeleting}
        title="Delete Contact Lead?"
        description="Are you sure you want to delete this contact lead? This action cannot be undone."
      />
    </div>
  );
}
