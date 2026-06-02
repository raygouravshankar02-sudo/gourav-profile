import { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { ArrowLeft } from 'lucide-react';

export function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/admin';

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      console.log('--- LOGIN FLOW START ---');
      console.log('Attempting login with:', { email, passwordLength: password.length });
      
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      
      console.log('Login response:', { success: !!data?.user, error: error?.message });
      
      if (error) {
        setError(error.message);
      } else {
        console.log('Login successful. Redirecting to:', from);
        // We defer navigation slightly to ensure state is clean
        setTimeout(() => {
          navigate(from, { replace: true });
        }, 100);
      }
    } catch (err: any) {
      console.error('Unhandled login exception:', err);
      setError(err?.message || 'An unexpected error occurred');
    } finally {
      console.log('--- LOGIN FLOW FINALLY ---');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAFAFA] font-sans px-4 relative">
      <div className="absolute top-8 left-8">
        <Link 
          to="/" 
          className="flex items-center gap-2 text-sm font-medium text-[#64748B] hover:text-[#2563EB] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Website
        </Link>
      </div>

      <div className="w-full max-w-md bg-white border border-[#E5E7EB] rounded-2xl shadow-sm p-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] mb-2">CMS Admin</h1>
          <p className="text-sm text-[#64748B]">Sign in to manage your portfolio</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-6">
          {error && (
            <div className="p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-lg text-center">
              {error}
            </div>
          )}
          <div className="space-y-2">
            <label className="text-sm font-semibold tracking-tight text-[#0F172A]">Email</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-11 px-4 rounded-lg border border-[#E5E7EB] bg-transparent focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition-shadow"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold tracking-tight text-[#0F172A]">Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-11 px-4 rounded-lg border border-[#E5E7EB] bg-transparent focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition-shadow"
            />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'}
          </Button>
        </form>
      </div>
    </div>
  );
}
