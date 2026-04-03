import { useState, FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      setError('All fields are required.');
      return;
    }

    if (name.trim().length < 2) {
      setError('Name must be at least 2 characters.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    // Confirm password is validated client-side only — the backend has no concept of it
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      await register(name.trim(), email.trim(), password);
      navigate('/dashboard', { replace: true });
    } catch (err: unknown) {
      const axiosError = err as { response?: { data?: { error?: string } } };
      setError(axiosError.response?.data?.error ?? 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-charcoal-950 flex">
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-charcoal-900 border-r border-stone-800">
        <div className="absolute inset-0">
          <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#d4a82a" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
          <div
            className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(212,168,42,0.12) 0%, transparent 70%)' }}
          />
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
              Your journey<br />
              starts<br />
              <span className="text-gold-400">here.</span>
            </h1>
            <p className="text-stone-500 font-body text-sm leading-relaxed max-w-xs">
              Create your buyer account and get instant access to curated property listings tailored to you.
            </p>
          </div>

        </div>
      </div>

      {/* Right — registration form */}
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

          <h2 className="font-display text-3xl font-semibold text-stone-100 mb-1">Create account</h2>
          <p className="text-stone-500 font-body text-sm mb-10">
            Already have an account?{' '}
            <Link
              to="/login"
              className="text-gold-400 hover:text-gold-300 transition-colors duration-200 underline underline-offset-2"
            >
              Sign in
            </Link>
          </p>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Full name */}
            <div>
              <label className="block text-xs uppercase tracking-widest text-stone-500 font-body mb-2">
                Full name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Buyer"
                autoComplete="name"
                className="w-full bg-charcoal-800 border border-stone-700 rounded-lg px-4 py-3 text-sm
                           text-stone-100 font-body placeholder-stone-600
                           focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30
                           transition-colors duration-200"
              />
            </div>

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
                placeholder="Min. 6 characters"
                autoComplete="new-password"
                className="w-full bg-charcoal-800 border border-stone-700 rounded-lg px-4 py-3 text-sm
                           text-stone-100 font-body placeholder-stone-600
                           focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30
                           transition-colors duration-200"
              />
            </div>

            {/* Confirm password */}
            <div>
              <label className="block text-xs uppercase tracking-widest text-stone-500 font-body mb-2">
                Confirm password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repeat your password"
                autoComplete="new-password"
                className="w-full bg-charcoal-800 border border-stone-700 rounded-lg px-4 py-3 text-sm
                           text-stone-100 font-body placeholder-stone-600
                           focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30
                           transition-colors duration-200"
              />
            </div>

            {/* Error message */}
            {error && (
              <div className="flex items-start gap-2.5 bg-rose-400/10 border border-rose-400/20 rounded-lg px-4 py-3">
                <svg
                  className="w-4 h-4 text-rose-400 mt-0.5 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
                  />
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
                  Creating account…
                </span>
              ) : (
                'Create Account'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;