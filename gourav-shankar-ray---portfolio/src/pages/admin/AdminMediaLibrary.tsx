import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Button } from '../../components/ui/Button';
import { ConfirmModal } from '../../components/ui/ConfirmModal';
import { Trash2, Copy, Upload, Image as ImageIcon } from 'lucide-react';
import { toast } from 'sonner';

export function AdminMediaLibrary() {
  const [files, setFiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [bucket, setBucket] = useState<'project-images' | 'profile-images'>('project-images');
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchFiles();
  }, [bucket]);

  const fetchFiles = async () => {
    setLoading(true);
    const { data, error } = await supabase.storage.from(bucket).list('', {
      limit: 100,
      offset: 0,
      sortBy: { column: 'created_at', order: 'desc' },
    });
    
    if (error) {
      console.error(error);
    } else {
      // Filter out folder placeholders if any (.emptyFolderPlaceholder)
      setFiles(data?.filter(f => f.name !== '.emptyFolderPlaceholder') || []);
    }
    setLoading(false);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    
    setUploading(true);
    for (const file of Array.from(e.target.files)) {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2, 15)}.${fileExt}`;
      const filePath = `${fileName}`;
      
      const { error } = await supabase.storage.from(bucket).upload(filePath, file);
      if (error) {
        alert(`Error uploading ${file.name}: ${error.message}`);
      }
    }
    setUploading(false);
    fetchFiles();
  };

  const requestDelete = (name: string) => {
    setItemToDelete(name);
    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!itemToDelete) return;
    setIsDeleting(true);
    const { error } = await supabase.storage.from(bucket).remove([itemToDelete]);
    if (error) {
      toast.error(error.message);
    } else {
      toast.success('Image deleted successfully');
      fetchFiles();
    }
    setIsDeleting(false);
    setDeleteModalOpen(false);
    setItemToDelete(null);
  };

  const copyToClipboard = (name: string) => {
    const { data } = supabase.storage.from(bucket).getPublicUrl(name);
    navigator.clipboard.writeText(data.publicUrl);
    toast.success('Image URL copied to clipboard!');
  };

  const getPublicUrl = (name: string) => {
    return supabase.storage.from(bucket).getPublicUrl(name).data.publicUrl;
  };

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <h2 className="text-2xl font-bold tracking-tight">Media Library</h2>
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <select 
            value={bucket}
            onChange={(e) => setBucket(e.target.value as any)}
            className="w-full sm:w-auto px-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3366FF]/20 focus:border-[#3366FF] bg-white transition-all"
          >
            <option value="project-images">Project Images</option>
            <option value="profile-images">Profile Images</option>
          </select>
          <div className="relative w-full sm:w-auto">
            <Button variant="primary" className="!h-10 w-full justify-center" disabled={uploading}>
              <Upload className="w-4 h-4 mr-2" />
              {uploading ? 'Uploading...' : 'Upload Image'}
            </Button>
            <input 
              type="file" 
              multiple 
              accept="image/*" 
              onChange={handleUpload}
              disabled={uploading}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {loading ? (
        <div>Loading images...</div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {files.map(file => (
            <div key={file.id} className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden group">
              <div className="aspect-square bg-[#F8FAFC] relative overflow-hidden flex items-center justify-center">
                <img 
                  src={getPublicUrl(file.name)} 
                  alt={file.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
                  <button onClick={() => copyToClipboard(file.name)} className="p-2 bg-white text-[#0F172A] rounded-full hover:bg-[#3366FF] hover:text-white transition-colors" title="Copy URL">
                    <Copy className="w-4 h-4" />
                  </button>
                  <button onClick={() => requestDelete(file.name)} className="p-2 bg-white text-red-500 rounded-full hover:bg-red-500 hover:text-white transition-colors" title="Delete">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="p-3">
                <p className="text-xs font-medium text-[#0F172A] truncate" title={file.name}>{file.name}</p>
                <p className="text-[10px] text-[#64748B]">{file.metadata?.size ? (file.metadata.size / 1024).toFixed(1) + ' KB' : 'Unknown size'}</p>
              </div>
            </div>
          ))}
          
          {files.length === 0 && (
            <div className="col-span-full bg-white rounded-xl border border-[#E5E7EB] py-16 flex flex-col items-center justify-center text-[#64748B]">
              <ImageIcon className="w-12 h-12 mb-4 text-[#CBD5E1]" />
              <p>No images found in this bucket.</p>
            </div>
          )}
        </div>
      )}

      <ConfirmModal
        isOpen={deleteModalOpen}
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setDeleteModalOpen(false);
          setItemToDelete(null);
        }}
        isLoading={isDeleting}
        title="Delete Image?"
        description="Are you sure you want to delete this image? This action cannot be undone."
      />
    </div>
  );
}
