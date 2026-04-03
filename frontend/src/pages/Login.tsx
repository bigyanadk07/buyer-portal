import { useState, FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password.trim()) {
      setError('Email and password are required.');
      return;
    }

    setLoading(true);
    try {
      await login(email.trim(), password);
      navigate('/dashboard', { replace: true });
    } catch (err: unknown) {
      // Extract structured error from backend response
      const axiosError = err as { response?: { data?: { error?: string } } };
      setError(axiosError.response?.data?.error ?? 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-charcoal-950 flex">
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-charcoal-900 border-r border-stone-800">
        <div className="absolute inset-0">
          {/* Geometric grid pattern */}
          <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#d4a82a" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>

          {/* Gold accent orb */}
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full"
               style={{ background: 'radial-gradient(circle, rgba(212,168,42,0.12) 0%, transparent 70%)' }} />
        </div>

        <div className="relative z-10 flex flex-col justify-between p-14 w-full">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-sm bg-gold-400 flex items-center justify-center">
              <span className="text-charcoal-950 text-sm font-bold font-display">B</span>
            </div>
            <span className="font-display text-xl font-semibold text-stone-100">
              Buyer<span className="text-gold-400">Portal</span>
            </span>
          </div>

          {/* Tagline */}
          <div>
            <h1 className="font-display text-5xl font-semibold text-stone-100 leading-tight mb-6">
              Find your<br />
              <span className="text-gold-400">perfect</span><br />
              property.
            </h1>
            <p className="text-stone-500 font-body text-sm leading-relaxed max-w-xs">
              Browse curated listings, save your favourites, and make informed decisions — all in one place.
            </p>
          </div>

        </div>
      </div>

      {/* Right — login form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md animate-fade-up">
          {/* Mobile logo */}
          <div className="flex items-center gap-3 mb-10 lg:hidden">
            <div className="w-7 h-7 rounded-sm bg-gold-400 flex items-center justify-center">
              <span className="text-charcoal-950 text-xs font-bold font-display">B</span>
            </div>
            <span className="font-display text-lg font-semibold text-stone-100">
              Buyer<span className="text-gold-400">Portal</span>
            </span>
          </div>

          <h2 className="font-display text-3xl font-semibold text-stone-100 mb-1">Welcome back</h2>
          <p className="text-stone-500 font-body text-sm mb-10">Sign in to your buyer account</p>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-xs uppercase tracking-widest text-stone-500 font-body mb-2">
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                className="w-full bg-charcoal-800 border border-stone-700 rounded-lg px-4 py-3 text-sm
                           text-stone-100 font-body placeholder-stone-600
                           focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30
                           transition-colors duration-200"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs uppercase tracking-widest text-stone-500 font-body mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                className="w-full bg-charcoal-800 border border-stone-700 rounded-lg px-4 py-3 text-sm
                           text-stone-100 font-body placeholder-stone-600
                           focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30
                           transition-colors duration-200"
              />
            </div>

            {/* Error message */}
            {error && (
              <div className="flex items-start gap-2.5 bg-rose-400/10 border border-rose-400/20 rounded-lg px-4 py-3">
                <svg className="w-4 h-4 text-rose-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                </svg>
                <p className="text-sm text-rose-400 font-body">{error}</p>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gold-400 hover:bg-gold-300 text-charcoal-950 font-body font-semibold
                         py-3 rounded-lg text-sm tracking-wide transition-all duration-200
                         disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-charcoal-950/30 border-t-charcoal-950 rounded-full animate-spin" />
                  Signing in…
                </span>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-stone-600 font-body">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="text-gold-400 hover:text-gold-300 transition-colors duration-200 underline underline-offset-2"
            >
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;