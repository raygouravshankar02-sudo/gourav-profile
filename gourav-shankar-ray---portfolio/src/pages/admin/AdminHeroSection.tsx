import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Button } from '../../components/ui/Button';
import { Save } from 'lucide-react';

export function AdminHeroSection() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [id, setId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title_line_1: '',
    highlighted_text: '',
    title_line_2: '',
    subtitle: ''
  });

  useEffect(() => {
    fetchHero();
  }, []);

  const fetchHero = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('hero_section')
      .select('*')
      .limit(1)
      .single();
      
    if (error && error.code !== 'PGRST116') {
      console.error(error);
    } else if (data) {
      setId(data.id);
      setFormData({
        title_line_1: data.title_line_1 || '',
        highlighted_text: data.highlighted_text || '',
        title_line_2: data.title_line_2 || '',
        subtitle: data.subtitle || ''
      });
    }
    setLoading(false);
  };

  const handleSave = async () => {
    setSaving(true);
    let error;
    if (id) {
      const { error: updateError } = await supabase
        .from('hero_section')
        .update(formData)
        .eq('id', id);
      error = updateError;
    } else {
      const { data, error: insertError } = await supabase
        .from('hero_section')
        .insert([formData])
        .select()
        .single();
      error = insertError;
      if (data) setId(data.id);
    }

    if (error) {
      alert(error.message);
    } else {
      alert('Saved successfully');
    }
    setSaving(false);
  };

  if (loading) return <div>Loading hero section...</div>;

  return (
    <div className="max-w-2xl w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <h2 className="text-2xl font-bold tracking-tight">Manage Hero Section</h2>
        <Button variant="primary" className="!h-10 w-full sm:w-auto justify-center" onClick={handleSave} disabled={saving}>
          <Save className="w-4 h-4 mr-2" />
          {saving ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden p-6 space-y-6">
        <div>
          <label className="block text-sm font-semibold mb-2">Title Line 1</label>
          <input 
            type="text" 
            value={formData.title_line_1}
            onChange={e => setFormData({...formData, title_line_1: e.target.value})}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3366FF]"
            placeholder="e.g. Building"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-2">Highlighted Text (Keyword)</label>
          <input 
            type="text" 
            value={formData.highlighted_text}
            onChange={e => setFormData({...formData, highlighted_text: e.target.value})}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3366FF]"
            placeholder="e.g. High-Performance"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-2">Title Line 2</label>
          <input 
            type="text" 
            value={formData.title_line_2}
            onChange={e => setFormData({...formData, title_line_2: e.target.value})}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3366FF]"
            placeholder="e.g. Digital Systems."
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-2">Subtitle / Description</label>
          <textarea 
            value={formData.subtitle}
            onChange={e => setFormData({...formData, subtitle: e.target.value})}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3366FF] min-h-[100px]"
          />
        </div>
      </div>
    </div>
  );
}
