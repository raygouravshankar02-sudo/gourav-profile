import { useState, useEffect } from 'react';
import { supabase, ImpactMetric } from '../../lib/supabase';
import { ensureDeleteAccess } from '../../lib/authChecks';
import { Button } from '../../components/ui/Button';
import { Edit2, Save, X, Plus, Trash2 } from 'lucide-react';
import { ConfirmModal } from '../../components/ui/ConfirmModal';
import { toast } from 'sonner';

type UIEditForm = {
  value: string;
  title: string;
  subtitle: string;
  published: boolean;
  display_order: number;
};

export function AdminImpactMetrics() {
  const [metrics, setMetrics] = useState<ImpactMetric[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<UIEditForm>>({});
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchMetrics();
  }, []);

  const fetchMetrics = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('impact_metrics')
      .select('*')
      .order('display_order', { ascending: true });
      
    if (error) {
      console.error(error);
    } else {
      setMetrics(data as ImpactMetric[] || []);
    }
    setLoading(false);
  };

  const getExtras = (metric: ImpactMetric) => {
    try {
      if (!metric.icon) return { subtitle: '', published: true };
      const parsed = JSON.parse(metric.icon);
      return { 
        subtitle: parsed.subtitle || '', 
        published: parsed.published ?? true 
      };
    } catch {
      return { subtitle: '', published: true };
    }
  };

  const handleEdit = (metric: ImpactMetric) => {
    setEditingId(metric.id);
    const extras = getExtras(metric);
    setEditForm({
      value: metric.metric_value,
      title: metric.metric_label,
      subtitle: extras.subtitle,
      published: extras.published,
      display_order: metric.display_order
    });
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleSave = async (id: string) => {
    const payload = JSON.stringify({
      subtitle: editForm.subtitle,
      published: editForm.published
    });

    const { error } = await supabase
      .from('impact_metrics')
      .update({
        metric_value: editForm.value || '',
        metric_label: editForm.title || '',
        icon: payload,
        display_order: editForm.display_order || 0
      })
      .eq('id', id);

    if (error) {
      alert(`Error updating metric: ${error.message}`);
    } else {
      handleCancel();
      fetchMetrics();
    }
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

    console.log(`[DELETE OP] Starting delete for 'impact_metrics'. ID:`, itemToDelete);
    const response = await supabase.from('impact_metrics').delete().eq('id', itemToDelete).select();
    console.log(`[DELETE OP] Response for 'impact_metrics' (id: ${itemToDelete}):`, response);
    
    if (response.error) {
      toast.error(response.error.message);
    } else {
      toast.success('Impact metric deleted successfully');
      fetchMetrics();
    }
    
    setIsDeleting(false);
    setDeleteModalOpen(false);
    setItemToDelete(null);
  };

  const handleAdd = async () => {
    const payload = JSON.stringify({ subtitle: '', published: false });
    const { error } = await supabase.from('impact_metrics').insert([{
      metric_value: '0',
      metric_label: 'New Metric',
      icon: payload,
      display_order: metrics.length
    }]);
    
    if (error) alert(`Error inserting metric: ${error.message}`);
    else fetchMetrics();
  };

  if (loading) return <div>Loading metrics...</div>;

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <h2 className="text-2xl font-bold tracking-tight">Manage Impact Metrics</h2>
        <Button variant="primary" className="!h-10 w-full sm:w-auto justify-center" onClick={handleAdd}>
          <Plus className="w-4 h-4 mr-2" />
          Add Metric
        </Button>
      </div>

      <>
        {/* Desktop Table View */}
        <div className="hidden lg:block bg-white rounded-xl border border-[#E5E7EB] overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#F8FAFC] border-b border-[#E5E7EB]">
              <th className="px-4 py-4 font-semibold text-sm text-[#475569]">Order</th>
              <th className="px-4 py-4 font-semibold text-sm text-[#475569]">Value</th>
              <th className="px-4 py-4 font-semibold text-sm text-[#475569]">Title</th>
              <th className="px-4 py-4 font-semibold text-sm text-[#475569]">Subtitle</th>
              <th className="px-4 py-4 font-semibold text-sm text-[#475569]">Published</th>
              <th className="px-4 py-4 font-semibold text-sm text-[#475569] text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB]">
            {metrics.map(metric => {
              const extras = getExtras(metric);
              return (
              <tr key={metric.id} className="hover:bg-[#F8FAFC] transition-colors">
                {editingId === metric.id ? (
                  <>
                    <td className="px-4 py-4">
                      <input 
                        type="number" 
                        value={editForm.display_order || 0} 
                        onChange={e => setEditForm({...editForm, display_order: parseInt(e.target.value)})}
                        className="w-16 px-2 py-1 border rounded"
                      />
                    </td>
                    <td className="px-4 py-4">
                      <input 
                        type="text" 
                        value={editForm.value || ''} 
                        onChange={e => setEditForm({...editForm, value: e.target.value})}
                        className="w-24 px-2 py-1 border rounded"
                      />
                    </td>
                    <td className="px-4 py-4">
                      <input 
                        type="text" 
                        value={editForm.title || ''} 
                        onChange={e => setEditForm({...editForm, title: e.target.value})}
                        className="w-full px-2 py-1 border rounded"
                      />
                    </td>
                    <td className="px-4 py-4">
                      <input 
                        type="text" 
                        value={editForm.subtitle || ''} 
                        onChange={e => setEditForm({...editForm, subtitle: e.target.value})}
                        className="w-full px-2 py-1 border rounded"
                      />
                    </td>
                    <td className="px-4 py-4">
                      <input 
                        type="checkbox" 
                        checked={editForm.published || false} 
                        onChange={e => setEditForm({...editForm, published: e.target.checked})}
                        className="w-4 h-4"
                      />
                    </td>
                    <td className="px-4 py-4 text-right space-x-2 whitespace-nowrap">
                       <Button variant="primary" onClick={() => handleSave(metric.id)} className="!px-3 !py-1">
                          <Save className="w-4 h-4" />
                       </Button>
                       <Button variant="outline" onClick={handleCancel} className="!px-3 !py-1">
                          <X className="w-4 h-4" />
                       </Button>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="px-4 py-4 text-sm font-medium">{metric.display_order}</td>
                    <td className="px-4 py-4 font-bold">{metric.metric_value}</td>
                    <td className="px-4 py-4 font-medium">{metric.metric_label}</td>
                    <td className="px-4 py-4 text-sm text-[#64748B]">{extras.subtitle}</td>
                    <td className="px-4 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${extras.published ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                        {extras.published ? 'YES' : 'NO'}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <div className="flex justify-end space-x-2">
                        <button 
                          onClick={() => handleEdit(metric)}
                          className="p-2 text-[#64748B] hover:text-[#3366FF] hover:bg-[#3366FF]/5 rounded-lg transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => requestDelete(metric.id)}
                          className="p-2 text-[#64748B] hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </>
                )}
              </tr>
            )})}
            {metrics.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-[#64748B]">
                  No impact metrics found. Click "Add Metric" to create one.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
        <div className="grid grid-cols-1 gap-4 lg:hidden">
          {metrics.map(metric => {
            const extras = getExtras(metric);
            return (
              <div key={metric.id} className="bg-white border border-[#E5E7EB] rounded-xl p-4 shadow-sm flex flex-col gap-3">
                {editingId === metric.id ? (
                  <div className="flex flex-col gap-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-semibold text-[#64748B] block mb-1">Order</label>
                        <input 
                          type="number" 
                          value={editForm.display_order || 0} 
                          onChange={e => setEditForm({...editForm, display_order: parseInt(e.target.value)})}
                          className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-[#64748B] block mb-1">Value</label>
                        <input 
                          type="text" 
                          value={editForm.value || ''} 
                          onChange={e => setEditForm({...editForm, value: e.target.value})}
                          className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-[#64748B] block mb-1">Title</label>
                      <input 
                        type="text" 
                        value={editForm.title || ''} 
                        onChange={e => setEditForm({...editForm, title: e.target.value})}
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-[#64748B] block mb-1">Subtitle</label>
                      <input 
                        type="text" 
                        value={editForm.subtitle || ''} 
                        onChange={e => setEditForm({...editForm, subtitle: e.target.value})}
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                       <input 
                        type="checkbox" 
                        id={`pub-${metric.id}`}
                        checked={editForm.published || false} 
                        onChange={e => setEditForm({...editForm, published: e.target.checked})}
                        className="w-4 h-4 rounded border-gray-300"
                      />
                      <label htmlFor={`pub-${metric.id}`} className="text-sm font-medium">Published</label>
                    </div>
                    <div className="flex justify-end gap-2 pt-2 border-t mt-1">
                      <Button variant="outline" onClick={handleCancel} className="!px-4 py-2 w-full justify-center">
                        Cancel
                      </Button>
                      <Button variant="primary" onClick={() => handleSave(metric.id)} className="!px-4 py-2 w-full justify-center">
                         Save
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex justify-between items-start">
                      <div className="flex gap-3 items-center">
                        <div className="w-8 h-8 rounded-full bg-[#F1F5F9] flex items-center justify-center font-bold text-xs text-[#64748B]">
                          {metric.display_order}
                        </div>
                        <div>
                          <div className="font-bold text-[#0F172A] text-lg leading-tight">{metric.metric_value}</div>
                          <div className="font-medium text-[#3366FF] text-sm">{metric.metric_label}</div>
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest ${extras.published ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                        {extras.published ? 'Published' : 'Draft'}
                      </span>
                    </div>
                    {extras.subtitle && (
                      <div className="text-sm text-[#64748B] mt-1 pl-11">
                        {extras.subtitle}
                      </div>
                    )}
                    <div className="flex justify-end border-t border-[#E5E7EB] pt-3 mt-1 gap-2">
                      <button 
                        onClick={() => handleEdit(metric)}
                        className="p-2 text-[#64748B] hover:text-[#3366FF] bg-gray-50 hover:bg-[#3366FF]/10 rounded-lg transition-colors flex items-center justify-center"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => requestDelete(metric.id)}
                        className="p-2 text-[#64748B] hover:text-red-500 bg-gray-50 hover:bg-red-50 rounded-lg transition-colors flex items-center justify-center"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            );
          })}
          {metrics.length === 0 && (
             <div className="bg-white border border-[#E5E7EB] rounded-xl p-8 text-center text-[#64748B]">
               No impact metrics found. Click "Add Metric" to create one.
             </div>
          )}
        </div>
      </>

      <ConfirmModal
        isOpen={deleteModalOpen}
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setDeleteModalOpen(false);
          setItemToDelete(null);
        }}
        isLoading={isDeleting}
        title="Delete Impact Metric?"
        description="Are you sure you want to delete this metric? This action cannot be undone."
      />
    </div>
  );
}
