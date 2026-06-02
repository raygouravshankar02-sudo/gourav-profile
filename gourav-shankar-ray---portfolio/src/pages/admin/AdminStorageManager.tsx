import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Button } from '../../components/ui/Button';
import { Trash2, RefreshCw, HardDrive, Filter, ScanLine, FileText } from 'lucide-react';

type StorageFile = {
  id: string;
  name: string;
  bucket: string;
  size: number;
  created_at: string;
  isOrphaned: boolean;
};

const BUCKETS = ['project-images', 'profile-images', 'content-media'];

export function AdminStorageManager() {
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [files, setFiles] = useState<StorageFile[]>([]);
  const [scanned, setScanned] = useState(false);
  const [filter, setFilter] = useState<'all' | 'orphaned'>('orphaned');

  const scanStorage = async () => {
    setLoading(true);
    try {
      // 1. Fetch all data from tables that might contain image references
      const [projectsRes, heroRes, metricsRes] = await Promise.all([
        supabase.from('projects').select('*'),
        supabase.from('hero_section').select('*'),
        supabase.from('impact_metrics').select('*')
      ]);

      // Combine all data into a big string dump for easy searching
      const allDbContent = JSON.stringify({
        projects: projectsRes.data || [],
        hero: heroRes.data || [],
        metrics: metricsRes.data || []
      });

      // 2. Fetch all files from all buckets
      let allFiles: StorageFile[] = [];

      for (const bucket of BUCKETS) {
        const { data: bucketFiles, error } = await supabase.storage.from(bucket).list('');
        if (error) {
          console.error(`Error fetching bucket ${bucket}:`, error);
          continue;
        }

        if (bucketFiles) {
          // Filter out the .emptyFolderPlaceholder if it exists
          const validFiles = bucketFiles.filter(f => f.name !== '.emptyFolderPlaceholder');
          
          for (const f of validFiles) {
            // A file is orphaned if its name doesn't appear ANYWHERE in the DB content dump
            // We can also check if the public URL is in the dump, but checking the name is simpler and usually accurate
            // To be safer, we can check if the encoded name is in the dump too
            const encodedName = encodeURIComponent(f.name);
            const isOrphaned = !allDbContent.includes(f.name) && !allDbContent.includes(encodedName);

            allFiles.push({
              id: f.id || `${bucket}-${f.name}`,
              name: f.name,
              bucket: bucket,
              size: f.metadata?.size || 0,
              created_at: f.created_at,
              isOrphaned
            });
          }
        }
      }

      // Sort files: orphaned first, then by date descending
      allFiles.sort((a, b) => {
        if (a.isOrphaned && !b.isOrphaned) return -1;
        if (!a.isOrphaned && b.isOrphaned) return 1;
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      });

      setFiles(allFiles);
      setScanned(true);
    } catch (error) {
      console.error('Error scanning storage:', error);
      alert('Failed to scan storage.');
    } finally {
      setLoading(false);
    }
  };

  const deleteFile = async (bucket: string, name: string) => {
    if (!window.confirm(`Are you sure you want to delete ${name}? This cannot be undone.`)) return;
    
    try {
      const { error } = await supabase.storage.from(bucket).remove([name]);
      if (error) throw error;
      
      setFiles(files.filter(f => !(f.bucket === bucket && f.name === name)));
    } catch (error: any) {
      alert(error.message);
    }
  };

  const cleanupAllOrphaned = async () => {
    const orphanedFiles = files.filter(f => f.isOrphaned);
    if (orphanedFiles.length === 0) return;
    
    if (!window.confirm(`Are you sure you want to delete ${orphanedFiles.length} orphaned files? This cannot be undone.`)) return;
    
    setDeleting(true);
    try {
      let successCount = 0;
      let failCount = 0;
      
      // Delete in batches by bucket
      for (const bucket of BUCKETS) {
        const bucketOrphans = orphanedFiles.filter(f => f.bucket === bucket).map(f => f.name);
        if (bucketOrphans.length > 0) {
          const { error } = await supabase.storage.from(bucket).remove(bucketOrphans);
          if (error) {
            console.error(`Error deleting from ${bucket}:`, error);
            failCount += bucketOrphans.length;
          } else {
            successCount += bucketOrphans.length;
          }
        }
      }
      
      alert(`Cleanup completed. Deleted ${successCount} files. ${failCount > 0 ? `Failed to delete ${failCount} files.` : ''}`);
      await scanStorage();
    } catch (error: any) {
      alert('An error occurred during cleanup: ' + error.message);
    } finally {
      setDeleting(false);
    }
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const displayedFiles = filter === 'orphaned' ? files.filter(f => f.isOrphaned) : files;
  const orphanedCount = files.filter(f => f.isOrphaned).length;
  const totalOrphanedSize = files.filter(f => f.isOrphaned).reduce((sum, f) => sum + f.size, 0);

  return (
    <div className="w-full max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight mb-1">Storage Manager</h2>
          <p className="text-sm text-[#64748B]">Scan and clean up unreferenced images to save space.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Button variant="outline" className="!h-10 w-full sm:w-auto justify-center" onClick={scanStorage} disabled={loading || deleting}>
            <ScanLine className="w-4 h-4 mr-2" />
            {loading ? 'Scanning...' : (scanned ? 'Rescan Storage' : 'Scan Storage')}
          </Button>
          {scanned && orphanedCount > 0 && (
            <Button variant="primary" className="!h-10 w-full sm:w-auto justify-center bg-red-600 hover:bg-red-700" onClick={cleanupAllOrphaned} disabled={deleting}>
              <Trash2 className="w-4 h-4 mr-2" />
              {deleting ? 'Cleaning...' : 'Cleanup All Orphaned'}
            </Button>
          )}
        </div>
      </div>

      {!scanned && !loading ? (
        <div className="bg-white rounded-xl border border-[#E5E7EB] p-12 text-center">
          <HardDrive className="w-12 h-12 text-[#94A3B8] mx-auto mb-4" />
          <h3 className="text-lg font-bold text-[#0F172A] mb-2">Storage Scanner</h3>
          <p className="text-[#64748B] max-w-md mx-auto mb-6">
            Scan your Supabase storage buckets to find files that are no longer referenced in your database.
          </p>
          <Button variant="primary" onClick={scanStorage}>
            Start Scan
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-6 rounded-xl border border-[#E5E7EB] shadow-sm">
              <div className="text-sm font-semibold text-[#64748B] mb-1">Total Files</div>
              <div className="text-2xl font-bold text-[#0F172A]">{loading ? '-' : files.length}</div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-amber-200 bg-amber-50 shadow-sm">
              <div className="text-sm font-semibold text-amber-700 mb-1">Orphaned Files</div>
              <div className="text-2xl font-bold text-amber-900">{loading ? '-' : orphanedCount}</div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-[#E5E7EB] shadow-sm">
              <div className="text-sm font-semibold text-[#64748B] mb-1">Wasted Space</div>
              <div className="text-2xl font-bold text-[#0F172A]">{loading ? '-' : formatBytes(totalOrphanedSize)}</div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden shadow-sm">
            <div className="p-4 border-b border-[#E5E7EB] flex sm:items-center justify-between bg-[#F8FAFC]">
              <h3 className="font-bold text-[#0F172A]">Scan Results</h3>
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-[#64748B]" />
                <select 
                  value={filter}
                  onChange={(e) => setFilter(e.target.value as 'all' | 'orphaned')}
                  className="text-sm border-none bg-transparent outline-none font-medium text-[#0F172A]"
                >
                  <option value="all">Show All Files</option>
                  <option value="orphaned">Orphaned Only</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="p-8 text-center text-[#64748B]">Scanning storage buckets...</div>
            ) : displayedFiles.length === 0 ? (
              <div className="p-8 text-center text-[#64748B]">
                {filter === 'orphaned' ? 'Great news! No orphaned files found.' : 'No files found in storage.'}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] text-xs uppercase tracking-widest text-[#64748B]">
                      <th className="p-4 font-semibold">File Info</th>
                      <th className="p-4 font-semibold hidden md:table-cell">Bucket</th>
                      <th className="p-4 font-semibold hidden sm:table-cell">Size</th>
                      <th className="p-4 font-semibold hidden lg:table-cell">Uploaded</th>
                      <th className="p-4 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {displayedFiles.map((file) => (
                      <tr key={file.id} className={`border-b border-[#E5E7EB] last:border-0 hover:bg-[#F8FAFC] transition-colors ${file.isOrphaned ? 'bg-amber-50/30' : ''}`}>
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded border border-[#E5E7EB] bg-white flex items-center justify-center overflow-hidden shrink-0">
                               {file.name.match(/\.(jpeg|jpg|gif|png|webp|svg)$/i) ? (
                                  <img 
                                    src={supabase.storage.from(file.bucket).getPublicUrl(file.name).data.publicUrl} 
                                    alt={file.name}
                                    className="w-full h-full object-cover"
                                  />
                               ) : (
                                 <FileText className="w-5 h-5 text-[#94A3B8]" />
                               )}
                            </div>
                            <div className="min-w-0">
                              <div className="font-bold text-[#0F172A] truncate max-w-[200px] md:max-w-xs" title={file.name}>
                                {file.name}
                              </div>
                              <div className="flex items-center gap-2 mt-1">
                                {file.isOrphaned ? (
                                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest bg-amber-100 text-amber-700">Orphaned</span>
                                ) : (
                                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest bg-green-100 text-green-700">In Use</span>
                                )}
                                <span className="text-xs text-[#64748B] md:hidden truncate">{file.bucket}</span>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 hidden md:table-cell font-medium text-[#64748B]">{file.bucket}</td>
                        <td className="p-4 hidden sm:table-cell font-medium text-[#64748B] whitespace-nowrap">{formatBytes(file.size)}</td>
                        <td className="p-4 hidden lg:table-cell text-sm text-[#64748B] whitespace-nowrap">
                          {new Date(file.created_at).toLocaleDateString()}
                        </td>
                        <td className="p-4">
                          <div className="flex justify-end gap-2">
                             <a 
                               href={supabase.storage.from(file.bucket).getPublicUrl(file.name).data.publicUrl}
                               target="_blank"
                               rel="noopener noreferrer"
                               className="px-3 py-1.5 text-xs font-semibold bg-white border border-[#E5E7EB] text-[#0F172A] rounded-lg hover:bg-[#F8FAFC] transition-colors whitespace-nowrap"
                             >
                               View
                             </a>
                            {file.isOrphaned && (
                              <button 
                                onClick={() => deleteFile(file.bucket, file.name)}
                                className="p-1.5 text-[#64748B] hover:text-red-600 bg-white hover:bg-red-50 border border-[#E5E7EB] hover:border-red-200 rounded-lg transition-colors"
                                title="Delete File"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
