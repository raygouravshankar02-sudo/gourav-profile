import { supabase } from './supabase';

export async function ensureDeleteAccess(): Promise<boolean> {
  const { data: { session } } = await supabase.auth.getSession();
  
  if (!session) {
    alert("Session expired or missing. Redirecting to login...");
    window.location.href = '/admin';
    return false;
  }

  const role = session.user.app_metadata?.role || session.user.role || 'authenticated';
  
  console.log(`[DELETE PRE-CHECK] Session exists: true`);
  console.log(`[DELETE PRE-CHECK] User ID: ${session.user.id}`);
  console.log(`[DELETE PRE-CHECK] Auth Role: ${role}`);
  console.log(`[DELETE PRE-CHECK] Access Token Present: ${!!session.access_token}`);

  if (role !== 'authenticated') {
    alert("Unauthorized role. Re-authentication required.");
    window.location.href = '/admin';
    return false;
  }

  return true;
}
