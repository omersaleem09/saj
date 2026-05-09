'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { Lock, Mail, ArrowLeft, Loader2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      toast.error(error.message || 'Login failed');
      setLoading(false);
      return;
    }

    toast.success('Welcome back');
    router.push('/admin/dashboard');
    router.refresh();
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-ink-900 via-ink-800 to-ink-900" />
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-gold-600/10 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md">
        {/* Back to site */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-silver-400 hover:text-gold-400 transition-colors uppercase tracking-widest mb-8"
        >
          <ArrowLeft size={14} /> Back to site
        </Link>

        <div className="relative">
          {/* Corners */}
          <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-gold-500" />
          <div className="absolute -top-2 -right-2 w-8 h-8 border-t-2 border-r-2 border-gold-500" />
          <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-2 border-l-2 border-gold-500" />
          <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-gold-500" />

          <div className="bg-ink-800/80 backdrop-blur-md border border-gold-500/20 p-10">
            <div className="text-center mb-10">
              <div className="inline-flex w-16 h-16 border border-gold-500 rotate-45 items-center justify-center mb-6">
                <Lock className="text-gold-500 -rotate-45" size={20} />
              </div>
              <p className="section-eyebrow mb-3">Admin Portal</p>
              <h1 className="font-serif text-3xl text-gold-gradient">
                Secure Access
              </h1>
              <p className="mt-3 text-sm text-silver-400">
                Sign in to manage your collection
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="label-luxe">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-500" size={16} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@yourbusiness.com"
                    className="input-luxe pl-11"
                  />
                </div>
              </div>

              <div>
                <label className="label-luxe">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-500" size={16} />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="input-luxe pl-11"
                  />
                </div>
              </div>

              <button type="submit" disabled={loading} className="btn-gold w-full disabled:opacity-50">
                {loading ? <Loader2 className="animate-spin" size={18} /> : 'Sign In'}
              </button>
            </form>

            <p className="mt-6 text-xs text-silver-500 text-center">
              Need an account? Create one in your Supabase dashboard
              under Authentication → Users.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
