import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router';
import { Eye, EyeOff, Lock, ShieldCheck, UserPlus, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { BrandLogo } from '../../components/common/BrandLogo';

export function LoginPage({ defaultMode = 'signin' }) {
  const { user, isAdmin, loading, login, registerCustomer } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [mode, setMode] = useState(defaultMode); // 'signin' | 'signup'
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Sign In fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Customer Sign Up fields
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  if (!loading && user) {
    return <Navigate to={isAdmin ? '/admin' : '/'} replace />;
  }

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const result = await login(email, password);
      if (result.isAdmin) {
        toast.success('Welcome back! Opening Tawakkal Engineering Admin Dashboard.');
        navigate('/admin', { replace: true });
      } else {
        toast.success(`Welcome back, ${result.profile?.name || 'Customer'}!`);
        const from = location.state?.from?.pathname;
        navigate(from && !from.startsWith('/admin') ? from : '/', { replace: true });
      }
    } catch (err) {
      const msg =
        err.code === 'auth/invalid-credential' ||
        err.code === 'auth/wrong-password' ||
        err.code === 'auth/user-not-found'
          ? 'Invalid email or password. New customers should sign up first.'
          : err.message || 'Unable to sign in. Please try again.';
      setError(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCustomerSignUp = async (e) => {
    e.preventDefault();
    setError('');

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await registerCustomer({
        name: fullName,
        email,
        phone,
        companyName,
        password,
      });
      toast.success(
        `Account created! Welcome to Tawakkal Engineering, ${result.profile?.name || fullName}.`
      );
      navigate('/', { replace: true });
    } catch (err) {
      const msg =
        err.code === 'auth/email-already-in-use'
          ? 'An account with this email already exists. Please sign in instead.'
          : err.code === 'auth/weak-password'
            ? 'Please choose a stronger password (at least 6 characters).'
            : err.message || 'Sign up failed. Please try again.';
      setError(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div dir="ltr" className="min-h-screen bg-[#F6F1EB] lg:grid lg:grid-cols-12">
      {/* Left Architectural Showcase Panel */}
      <div className="relative hidden overflow-hidden bg-[#141210] lg:col-span-5 lg:flex lg:flex-col lg:justify-between lg:p-12">
        <img
          src="https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797188792/tawakkal-engineering/site/hero-architecture.jpg"
          alt="Tawakkal Engineering Karachi"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#091622]/85 via-[#181410]/65 to-[#091622]/95" />

        <div className="relative z-10">
          <BrandLogo surface="dark" imgClassName="h-8 w-auto" />
        </div>

        <div className="relative z-10 max-w-md">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-200 backdrop-blur-md">
            Karachi, Pakistan · Client & Admin Portal
          </span>
          <h2 className="mt-5 text-4xl font-bold leading-tight text-white">
            Building{' '}
            <span className="font-editorial-italic font-normal text-sky-200">
              Infrastructure.
            </span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-stone-300">
            Customers can create a free account to submit inquiries faster and track project
            responses. Authorized Tawakkal Engineering administrators sign in directly to manage
            services, projects, gallery, team, and client requests.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/15 pt-6 text-xs text-stone-300">
            <div>
              <p className="font-bold text-white">Customers</p>
              <p className="mt-1 text-stone-400">Sign up once, stay logged in, track inquiries.</p>
            </div>
            <div>
              <p className="font-bold text-white">Administrators</p>
              <p className="mt-1 text-stone-400">Direct sign-in routes to the protected CMS.</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-stone-400">
          © {new Date().getFullYear()} Tawakkal Engineering — Powering Progress.
        </div>
      </div>

      {/* Right Auth Form Panel */}
      <div className="flex min-h-screen flex-col justify-center px-5 py-10 sm:px-10 lg:col-span-7">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-6 flex items-center justify-between">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#6E4F37] transition hover:text-[#0167C1]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Website</span>
            </Link>
            <div className="lg:hidden">
              <BrandLogo imgClassName="h-7 w-auto" />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="rounded-3xl border border-[#DFD5C9] bg-[#FBF8F4] p-7 shadow-sm sm:p-9"
          >
            {/* Mode Switcher Tabs */}
            <div className="grid grid-cols-2 rounded-full border border-[#DFD5C9] bg-[#F6F1EB] p-1">
              <button
                type="button"
                onClick={() => {
                  setMode('signin');
                  setError('');
                }}
                className={`rounded-full py-2.5 text-xs font-bold transition ${
                  mode === 'signin'
                    ? 'bg-[#091622] text-white shadow-xs'
                    : 'text-[#6E4F37] hover:text-[#101E2B]'
                }`}
              >
                Sign In (Client & Admin)
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setError('');
                }}
                className={`rounded-full py-2.5 text-xs font-bold transition ${
                  mode === 'signup'
                    ? 'bg-[#0167C1] text-white shadow-xs'
                    : 'text-[#6E4F37] hover:text-[#101E2B]'
                }`}
              >
                Customer Sign Up
              </button>
            </div>

            <div className="mt-6">
              <h1 className="text-2xl font-bold text-[#101E2B]">
                {mode === 'signin' ? 'Welcome Back' : 'Create Customer Account'}
              </h1>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {mode === 'signin'
                  ? 'Sign in with your customer or administrator credentials. Admins are routed directly to the Admin Dashboard.'
                  : 'New customers register here and are logged in automatically. Administrator accounts are pre-provisioned and sign in directly.'}
              </p>
            </div>

            {error && (
              <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                {error}
              </div>
            )}

            {mode === 'signin' ? (
              <form onSubmit={handleSignIn} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#101E2B]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[#DFD5C9] bg-white px-4 py-3 text-sm text-[#101E2B] focus:border-[#0167C1] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#101E2B]">
                    Password
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-xl border border-[#DFD5C9] bg-white px-4 py-3 pr-11 text-sm text-[#101E2B] focus:border-[#0167C1] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((p) => !p)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#0167C1] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0875CE] disabled:opacity-60"
                >
                  <Lock className="h-4 w-4" />
                  <span>{submitting ? 'Signing In...' : 'Sign In'}</span>
                </button>

                <p className="pt-2 text-center text-xs text-slate-600">
                  New customer?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('signup');
                      setError('');
                    }}
                    className="font-bold text-[#0167C1] hover:underline"
                  >
                    Create an account
                  </button>
                </p>
              </form>
            ) : (
              <form onSubmit={handleCustomerSignUp} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#101E2B]">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g., Bilal Ahmed"
                    className="mt-1.5 w-full rounded-xl border border-[#DFD5C9] bg-white px-4 py-2.5 text-sm text-[#101E2B] focus:border-[#0167C1] focus:outline-none"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#101E2B]">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+92 300 0000000"
                      className="mt-1.5 w-full rounded-xl border border-[#DFD5C9] bg-white px-4 py-2.5 text-sm text-[#101E2B] focus:border-[#0167C1] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#101E2B]">
                      Company (Optional)
                    </label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Organization name"
                      className="mt-1.5 w-full rounded-xl border border-[#DFD5C9] bg-white px-4 py-2.5 text-sm text-[#101E2B] focus:border-[#0167C1] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#101E2B]">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[#DFD5C9] bg-white px-4 py-2.5 text-sm text-[#101E2B] focus:border-[#0167C1] focus:outline-none"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#101E2B]">
                      Password *
                    </label>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Min 6 characters"
                      className="mt-1.5 w-full rounded-xl border border-[#DFD5C9] bg-white px-4 py-2.5 text-sm text-[#101E2B] focus:border-[#0167C1] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#101E2B]">
                      Confirm Password *
                    </label>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter password"
                      className="mt-1.5 w-full rounded-xl border border-[#DFD5C9] bg-white px-4 py-2.5 text-sm text-[#101E2B] focus:border-[#0167C1] focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#0167C1] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0875CE] disabled:opacity-60"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>{submitting ? 'Creating Account...' : 'Create Account & Continue'}</span>
                </button>

                <div className="flex items-center justify-center gap-1.5 pt-2 text-[11px] text-slate-500">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#6E4F37]" />
                  <span>Admin accounts cannot register here — use Sign In instead.</span>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
