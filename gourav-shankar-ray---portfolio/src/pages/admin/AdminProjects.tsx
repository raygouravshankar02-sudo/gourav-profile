import { useState, useEffect } from 'react';
import { supabase, Project } from '../../lib/supabase';
import { ensureDeleteAccess } from '../../lib/authChecks';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Plus, Edit2, Trash2, ExternalLink } from 'lucide-react';
import { ConfirmModal } from '../../components/ui/ConfirmModal';
import { toast } from 'sonner';

import { deleteProjectAndAssets } from '../../lib/project-utils';

export function AdminProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });
      
    if (error) {
      console.error(error);
    } else {
      setProjects(data || []);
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
    
    const result = await deleteProjectAndAssets(itemToDelete);

    if (!result.success) {
      toast.error(`Error deleting project: ${result.error?.message || 'Unknown error'}`);
    } else {
      toast.success('Project and associated assets deleted successfully');
      console.log('[DELETE REPORT]', result.report);
      fetchProjects();
    }
    
    setIsDeleting(false);
    setDeleteModalOpen(false);
    setItemToDelete(null);
  };

  const togglePublish = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'draft' ? 'published' : 'draft';
    const { error } = await supabase.from('projects').update({ status: newStatus }).eq('id', id);
    if (error) {
      alert(error.message);
    } else {
      fetchProjects();
    }
  };

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <h2 className="text-2xl font-bold tracking-tight">Manage Projects</h2>
        <Link to="/admin/projects/new" className="w-full sm:w-auto">
          <Button variant="primary" className="!h-10 w-full sm:w-auto justify-center">
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </Link>
      </div>

      {loading ? (
        <div>Loading projects...</div>
      ) : projects.length === 0 ? (
        <div className="bg-white border border-[#E5E7EB] rounded-2xl p-12 text-center text-[#64748B]">
          No projects found. Create your first project to get started.
        </div>
      ) : (
        <>
          <div className="hidden lg:block bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#F1F5F9] text-xs font-bold tracking-wider text-[#64748B] uppercase">
                  <th className="p-4">Project</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Category</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project.id} className="border-b border-[#E5E7EB] hover:bg-[#F8FAFC] transition-colors">
                    <td className="p-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-[#0F172A]">{project.title}</span>
                        <span className="text-sm text-[#64748B]">{project.slug} {project.is_featured && <span className="ml-2 text-xs bg-blue-100 text-blue-800 px-2 rounded-full">Featured</span>}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <button 
                        onClick={() => togglePublish(project.id, project.status)}
                        className={`text-xs px-2.5 py-1 font-bold rounded-full uppercase tracking-widest ${project.status === 'published' ? 'bg-green-100 text-green-800' : 'bg-[#E2E8F0] text-[#64748B]'}`}
                      >
                        {project.status}
                      </button>
                    </td>
                    <td className="p-4 text-sm text-[#0F172A]">{project.category || '—'}</td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <Link to={`/admin/projects/${project.id}/edit`}>
                          <button className="p-2 text-[#64748B] hover:text-[#2563EB] hover:bg-blue-50 rounded-lg transition-colors">
                            <Edit2 className="w-4 h-4" />
                          </button>
                        </Link>
                        <button 
                          onClick={() => requestDelete(project.id)}
                          className="p-2 text-[#64748B] hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:hidden">
            {projects.map((project) => (
              <div key={project.id} className="bg-white border border-[#E5E7EB] rounded-xl p-4 shadow-sm flex flex-col gap-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-[#0F172A]">{project.title}</h3>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      {project.slug} {project.is_featured && <span className="ml-2 bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">Featured</span>}
                    </p>
                  </div>
                  <button 
                    onClick={() => togglePublish(project.id, project.status)}
                    className={`text-[10px] px-2 py-1 font-bold rounded-full uppercase tracking-widest ${project.status === 'published' ? 'bg-green-100 text-green-800' : 'bg-[#E2E8F0] text-[#64748B]'}`}
                  >
                    {project.status}
                  </button>
                </div>
                {project.category && (
                  <div className="text-sm font-medium text-[#0F172A]">
                    Category: <span className="font-normal text-[#64748B]">{project.category}</span>
                  </div>
                )}
                <div className="flex justify-end border-t border-[#E5E7EB] pt-3 mt-1 gap-2">
                  <Link to={`/admin/projects/${project.id}/edit`}>
                    <button className="p-2 text-[#64748B] hover:text-[#2563EB] bg-gray-50 hover:bg-blue-50 rounded-lg transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                  </Link>
                  <button 
                    onClick={() => requestDelete(project.id)}
                    className="p-2 text-[#64748B] hover:text-red-600 bg-gray-50 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <ConfirmModal
        isOpen={deleteModalOpen}
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setDeleteModalOpen(false);
          setItemToDelete(null);
        }}
        isLoading={isDeleting}
        title="Delete Project?"
        description="Are you sure you want to delete this project? All associated media links will be broken. This action cannot be undone."
      />
    </div>
  );
}
