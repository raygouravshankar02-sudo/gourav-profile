import { useState, useEffect } from 'react';
import { supabase, Project } from '../../lib/supabase';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { ArrowLeft, Upload, X } from 'lucide-react';

export function AdminProjectForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditing);
  
  const [formData, setFormData] = useState<Partial<Project>>({
    title: '',
    slug: '',
    short_description: '',
    full_description: '',
    cover_image: '',
    gallery_images: [],
    category: '',
    technologies: [],
    live_url: '',
    github_url: '',
    is_featured: false,
    status: 'draft'
  });

  const [techInput, setTechInput] = useState('');

  useEffect(() => {
    if (isEditing) {
      fetchProject();
    }
  }, [id]);

  const fetchProject = async () => {
    const { data, error } = await supabase.from('projects').select('*').eq('id', id).single();
    if (error) {
      alert(error.message);
      navigate('/admin/projects');
    } else {
      setFormData(data);
    }
    setFetching(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const value = e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value;
    setFormData(prev => ({ ...prev, [e.target.name]: value }));
  };

  const addTech = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && techInput.trim()) {
      e.preventDefault();
      setFormData(prev => ({ ...prev, technologies: [...(prev.technologies || []), techInput.trim()] }));
      setTechInput('');
    }
  };

  const removeTech = (index: number) => {
    setFormData(prev => ({ 
      ...prev, 
      technologies: prev.technologies?.filter((_, i) => i !== index)
    }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: 'cover_image' | 'gallery_images') => {
    if (!e.target.files || e.target.files.length === 0) return;
    
    setLoading(true);
    try {
      const file = e.target.files[0];
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `projects/${fileName}`;

      const { error: uploadError } = await supabase.storage.from('project-images').upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from('project-images').getPublicUrl(filePath);

      if (field === 'cover_image') {
        setFormData(prev => ({ ...prev, cover_image: data.publicUrl }));
      } else {
        setFormData(prev => ({ ...prev, gallery_images: [...(prev.gallery_images || []), data.publicUrl] }));
      }
    } catch (error: any) {
      alert(`Error uploading image: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const removeGalleryImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      gallery_images: prev.gallery_images?.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const payload = { ...formData };
    
    // Auto generate slug if empty
    if (!payload.slug && payload.title) {
      payload.slug = payload.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    }

    if (isEditing) {
      const { error } = await supabase.from('projects').update(payload).eq('id', id);
      if (error) alert(error.message);
      else navigate('/admin/projects');
    } else {
      const { error } = await supabase.from('projects').insert([payload]);
      if (error) alert(error.message);
      else navigate('/admin/projects');
    }
    setLoading(false);
  };

  if (fetching) return <div>Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center mb-8">
        <Link to="/admin/projects" className="p-2 mr-4 text-[#64748B] hover:bg-[#E5E7EB] rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h2 className="text-2xl font-bold tracking-tight">{isEditing ? 'Edit Project' : 'New Project'}</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 bg-white border border-[#E5E7EB] rounded-2xl p-8 shadow-sm">
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2 col-span-2 md:col-span-1">
            <label className="text-sm font-semibold tracking-tight">Project Title *</label>
            <input required name="title" value={formData.title || ''} onChange={handleChange} className="w-full h-11 px-4 rounded-lg border border-[#E5E7EB] bg-transparent focus:outline-none focus:ring-2 focus:ring-[#2563EB]" />
          </div>
          
          <div className="space-y-2 col-span-2 md:col-span-1">
            <label className="text-sm font-semibold tracking-tight">Slug</label>
            <input name="slug" value={formData.slug || ''} onChange={handleChange} placeholder="auto-generated-if-empty" className="w-full h-11 px-4 rounded-lg border border-[#E5E7EB] bg-transparent focus:outline-none focus:ring-2 focus:ring-[#2563EB]" />
          </div>

          <div className="space-y-2 col-span-2">
            <label className="text-sm font-semibold tracking-tight">Short Description *</label>
            <input required name="short_description" value={formData.short_description || ''} onChange={handleChange} className="w-full h-11 px-4 rounded-lg border border-[#E5E7EB] bg-transparent focus:outline-none focus:ring-2 focus:ring-[#2563EB]" />
          </div>

          <div className="space-y-2 col-span-2">
            <label className="text-sm font-semibold tracking-tight">Full Description</label>
            <textarea name="full_description" value={formData.full_description || ''} onChange={handleChange} rows={5} className="w-full p-4 rounded-lg border border-[#E5E7EB] bg-transparent focus:outline-none focus:ring-2 focus:ring-[#2563EB] resize-none" />
          </div>

          <div className="space-y-2 col-span-2 md:col-span-1">
            <label className="text-sm font-semibold tracking-tight">Category</label>
            <select name="category" value={formData.category || ''} onChange={handleChange} className="w-full h-11 px-4 rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] focus:outline-none focus:ring-2 focus:ring-[#2563EB]">
              <option value="">Select category...</option>
              <option value="AI Automation">AI Automation</option>
              <option value="Full Stack & AI">Full Stack & AI</option>
              <option value="Workflow Automation">Workflow Automation</option>
              <option value="Digital Systems">Digital Systems</option>
            </select>
          </div>

          <div className="space-y-2 col-span-2 md:col-span-1">
            <label className="text-sm font-semibold tracking-tight">Tech Stack</label>
            <div className="flex border border-[#E5E7EB] rounded-lg px-2 h-11 bg-transparent focus-within:ring-2 focus-within:ring-[#2563EB] overflow-x-auto items-center">
              {formData.technologies?.map((tech, i) => (
                <span key={i} className="flex items-center text-xs font-semibold bg-[#F1F5F9] border border-[#E5E7EB] px-2 py-1 rounded-md mr-2 whitespace-nowrap">
                  {tech}
                  <X className="w-3 h-3 ml-1 cursor-pointer hover:text-red-500" onClick={() => removeTech(i)} />
                </span>
              ))}
              <input type="text" value={techInput} onChange={e => setTechInput(e.target.value)} onKeyDown={addTech} placeholder="Type and press Enter" className="flex-1 min-w-[120px] outline-none text-sm bg-transparent" />
            </div>
          </div>

          <div className="space-y-2 col-span-2 md:col-span-1">
            <label className="text-sm font-semibold tracking-tight">Project URL</label>
            <input type="url" name="live_url" value={formData.live_url || ''} onChange={handleChange} className="w-full h-11 px-4 rounded-lg border border-[#E5E7EB] bg-transparent focus:outline-none focus:ring-2 focus:ring-[#2563EB]" />
          </div>

          <div className="space-y-2 col-span-2 md:col-span-1">
            <label className="text-sm font-semibold tracking-tight">GitHub URL</label>
            <input type="url" name="github_url" value={formData.github_url || ''} onChange={handleChange} className="w-full h-11 px-4 rounded-lg border border-[#E5E7EB] bg-transparent focus:outline-none focus:ring-2 focus:ring-[#2563EB]" />
          </div>

          <div className="col-span-2 border-t border-[#E5E7EB] pt-6 flex gap-8">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input type="checkbox" name="is_featured" checked={formData.is_featured || false} onChange={handleChange} className="w-5 h-5 accent-[#2563EB] rounded" />
              <span className="text-sm font-semibold">Featured Project</span>
            </label>
            <div className="flex items-center space-x-3">
              <span className="text-sm font-semibold">Status:</span>
              <select name="status" value={formData.status || 'draft'} onChange={handleChange} className="h-10 px-3 rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] focus:outline-none focus:ring-2 focus:ring-[#2563EB] text-sm font-bold tracking-tight">
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
          </div>

          {/* Image Uploads */}
          <div className="col-span-2 border-t border-[#E5E7EB] pt-6 space-y-6">
            <h3 className="text-lg font-bold">Media</h3>
            
            <div className="space-y-4">
              <label className="text-sm font-semibold tracking-tight block">Featured Image</label>
              {formData.cover_image && (
                <div className="relative w-48 aspect-video rounded-lg overflow-hidden border border-[#E5E7EB]">
                  <img src={formData.cover_image} className="w-full h-full object-cover" alt="Featured" />
                  <button type="button" onClick={() => setFormData(prev => ({...prev, cover_image: ''}))} className="absolute top-2 right-2 bg-white/80 p-1 rounded-full text-red-600 hover:bg-white"><X className="w-4 h-4" /></button>
                </div>
              )}
              <div className="relative border-2 border-dashed border-[#E5E7EB] rounded-2xl p-6 text-center hover:bg-[#F8FAFC] transition-colors cursor-pointer">
                <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'cover_image')} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                <Upload className="w-8 h-8 text-[#64748B] mx-auto mb-2" />
                <span className="text-sm font-medium text-[#2563EB]">Upload Featured Image</span>
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-semibold tracking-tight block">Gallery Images</label>
              {formData.gallery_images && formData.gallery_images.length > 0 && (
                <div className="flex gap-4 overflow-x-auto pb-4">
                  {formData.gallery_images.map((img, idx) => (
                    <div key={idx} className="relative w-32 aspect-square flex-shrink-0 rounded-lg overflow-hidden border border-[#E5E7EB]">
                      <img src={img} className="w-full h-full object-cover" alt="Gallery" />
                      <button type="button" onClick={() => removeGalleryImage(idx)} className="absolute top-2 right-2 bg-white/80 p-1 rounded-full text-red-600 hover:bg-white"><X className="w-4 h-4" /></button>
                    </div>
                  ))}
                </div>
              )}
              <div className="relative border-2 border-dashed border-[#E5E7EB] rounded-2xl p-6 text-center hover:bg-[#F8FAFC] transition-colors cursor-pointer">
                <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'gallery_images')} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                <Upload className="w-8 h-8 text-[#64748B] mx-auto mb-2" />
                <span className="text-sm font-medium text-[#2563EB]">Add Gallery Image</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[#E5E7EB] flex justify-end">
          <Button variant="secondary" onClick={() => navigate('/admin/projects')} className="mr-4" type="button">Cancel</Button>
          <Button type="submit" variant="primary" disabled={loading}>
            {loading ? 'Saving...' : 'Save Project'}
          </Button>
        </div>
      </form>
    </div>
  );
}
