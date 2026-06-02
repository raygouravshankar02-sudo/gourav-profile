import { supabase } from './supabase';

export async function deleteProjectAndAssets(projectId: string) {
  console.log(`[PROJECT DELETE] Starting for Project ID: ${projectId}`);

  // 1. Fetch project data
  const { data: project, error: fetchError } = await supabase
    .from('projects')
    .select('*')
    .eq('id', projectId)
    .single();

  if (fetchError || !project) {
    console.error(`[PROJECT DELETE] Failed to fetch project:`, fetchError);
    return { success: false, error: fetchError || new Error('Project not found') };
  }

  const imageUrls: string[] = [];
  
  // Extract from all possible image fields
  if (project.cover_image) imageUrls.push(project.cover_image);
  if (project.featured_image) imageUrls.push(project.featured_image);
  if (project.image_url) imageUrls.push(project.image_url);
  if (project.thumbnail) imageUrls.push(project.thumbnail);
  
  if (project.gallery_images && Array.isArray(project.gallery_images)) {
    imageUrls.push(...project.gallery_images);
  }

  console.log(`[STORAGE DELETE] Found files:`, imageUrls.length);

  type FileToDelete = { bucket: string; path: string };
  const filesToDelete: FileToDelete[] = [];

  for (const url of imageUrls) {
    try {
      const urlObj = new URL(url);
      const parts = urlObj.pathname.split('/');
      const publicIndex = parts.indexOf('public');
      if (publicIndex !== -1 && parts.length > publicIndex + 2) {
        const bucket = parts[publicIndex + 1];
        const path = parts.slice(publicIndex + 2).map(decodeURIComponent).join('/');
        filesToDelete.push({ bucket, path });
        console.log(`[STORAGE DELETE] File path identified: bucket: ${bucket}, path: ${path}`);
      } else {
         console.warn(`[STORAGE DELETE] Could not parse URL: ${url}`);
      }
    } catch (e) {
      console.warn(`[STORAGE DELETE] Invalid URL: ${url}`);
    }
  }

  // Delete storage files
  for (const file of filesToDelete) {
    const { error: deleteError } = await supabase.storage.from(file.bucket).remove([file.path]);
    if (deleteError) {
      console.error(`[STORAGE DELETE] Failed for ${file.path}:`, deleteError);
      return { success: false, error: new Error(`Failed to delete storage file: ${file.path}`) };
    } else {
      console.log(`[STORAGE DELETE] Success for ${file.path}`);
    }
  }

  // Now delete the DB record
  console.log(`[DB DELETE] Starting`);
  const { error: dbDeleteError, count } = await supabase
    .from('projects')
    .delete()
    .eq('id', projectId);

  if (dbDeleteError) {
    console.error(`[DB DELETE] Failed:`, dbDeleteError);
    return { success: false, error: dbDeleteError };
  }
  
  console.log(`[DB DELETE] Success, deleted project ${projectId}`);
  
  return { 
    success: true, 
    report: {
      imageFieldsFound: imageUrls.length,
      bucketsUsed: [...new Set(filesToDelete.map(f => f.bucket))],
      filesDeleted: filesToDelete.map(f => f.path)
    }
  };
}
