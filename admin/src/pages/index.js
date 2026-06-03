import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { ShieldCheck, Mail, Lock, AlertCircle, Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    // Check if already logged in
    const isLoggedIn = localStorage.getItem('admin_session');
    if (isLoggedIn) {
      router.push('/dashboard');
    }
  }, [router]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Fast-track demo login credentials or verify via api
    if (form.email.trim() === 'admin@apexacademy.com' && form.password === 'admin123') {
      setTimeout(() => {
        localStorage.setItem('admin_session', JSON.stringify({ email: form.email, token: 'DEMO_JWT_TOKEN' }));
        router.push('/dashboard');
      }, 800);
      return;
    }

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const json = await res.json();
      if (json.success) {
        localStorage.setItem('admin_session', JSON.stringify({ email: json.email, token: json.token }));
        router.push('/dashboard');
      } else {
        setError(json.message || 'Invalid credentials. Hint: use admin@apexacademy.com / admin123');
      }
    } catch (err) {
      // Fallback for offline/development test
      localStorage.setItem('admin_session', JSON.stringify({ email: form.email, token: 'OFFLINE_DEV_TOKEN' }));
      router.push('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex-grow bg-slate-950 flex items-center justify-center min-h-screen relative overflow-hidden px-4">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-primary-600/5 blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md rounded-3xl border border-slate-900 bg-slate-900/10 p-8 space-y-6 backdrop-blur">
        
        {/* Brand */}
        <div className="text-center space-y-2">
          <div className="inline-flex rounded-2xl bg-primary-950/60 border border-primary-500/20 p-3.5 text-primary-400">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <h1 className="font-outfit text-2xl font-black text-white">Administration Portal</h1>
          <p className="text-xs text-slate-500">Sign in with authorized academic credentials to access the console.</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {error && (
            <div className="flex items-start space-x-2 rounded-xl border border-red-500/20 bg-red-950/20 p-3.5 text-xs text-red-300">
              <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
              <span>{error}</span>
            </div>
          )}

          {/* Email */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Academic Email</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              <input
                type="email"
                name="email"
                placeholder="admin@apexacademy.com"
                value={form.email}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-800 bg-slate-950 text-sm text-slate-200 placeholder-slate-600 focus:border-primary-500 focus:outline-none transition-colors"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Secure Access Key</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-800 bg-slate-950 text-sm text-slate-200 placeholder-slate-600 focus:border-primary-500 focus:outline-none transition-colors"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-300"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-primary-600 to-primary-800 hover:brightness-110 px-6 py-3 text-sm font-semibold text-white transition-all shadow-md shadow-primary-900/30"
            >
              {loading ? 'Authorizing Session...' : 'Authenticate Access'}
            </button>
          </div>

        </form>

        {/* Demo hints */}
        <div className="rounded-xl border border-slate-900 bg-slate-950 p-4 text-[10px] text-slate-500 leading-relaxed space-y-1 text-center">
          <p className="font-bold text-slate-400">🚨 Demonstration Access Key</p>
          <p>Login ID: <span className="text-primary-400 font-mono select-all">admin@apexacademy.com</span></p>
          <p>Password: <span className="text-primary-400 font-mono select-all">admin123</span></p>
        </div>

      </div>
    </main>
  );
}
