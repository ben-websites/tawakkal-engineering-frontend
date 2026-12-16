import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Lock, Mail, Phone, User } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { cloudinarySitePhoto } from '../../services/cloudinaryService';
import { usePageSeo } from '../../utils/seo';

function mapFirebaseAuthError(err) {
  const code = err?.code || '';
  if (code === 'auth/email-already-in-use') {
    return 'An account with this email already exists. Please sign in instead.';
  }
  if (
    code === 'auth/invalid-credential' ||
    code === 'auth/wrong-password' ||
    code === 'auth/user-not-found'
  ) {
    return 'Invalid email or password. Please check your credentials.';
  }
  if (code === 'auth/weak-password') {
    return 'Password should be at least 6 characters long.';
  }
  if (code === 'auth/invalid-email') {
    return 'Please enter a valid email address.';
  }
  if (code === 'auth/too-many-requests') {
    return 'Too many login attempts. Please wait a moment and try again.';
  }
  return err?.message || 'Authentication failed. Please try again.';
}

export function LoginPage() {
  const { i18n } = useTranslation();
  const lang = i18n.language;
  const navigate = useNavigate();
  const { user, isAdmin, registerCustomer, loginWithEmail } = useAuth();

  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  usePageSeo({
    title: lang === 'ur' ? 'اکاؤنٹ لاگ ان / سائن اپ' : 'Sign In / Sign Up',
    description: 'Sign in or create your Tawakkal Engineering client account.',
  });

  useEffect(() => {
    if (user) {
      navigate(isAdmin ? '/admin' : '/', { replace: true });
    }
  }, [user, isAdmin, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (mode === 'signup') {
        if (name.trim().length < 2) {
          toast.error('Please enter your full name.');
          setSubmitting(false);
          return;
        }
        const profile = await registerCustomer({ name, phone, email, password });
        toast.success(
          lang === 'ur'
            ? `اکاؤنٹ بن گیا! خوش آمدید، ${profile.name}`
            : `Account created! Welcome, ${profile.name}`
        );
        navigate('/', { replace: true });
      } else {
        const profile = await loginWithEmail({ email, password });
        toast.success(
          lang === 'ur'
            ? `خوش آمدید، ${profile.name}`
            : `Welcome back, ${profile.name}`
        );
        navigate(profile.isAdmin ? '/admin' : '/', { replace: true });
      }
    } catch (err) {
      toast.error(mapFirebaseAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F1EB] pb-20 pt-28 sm:pt-36">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid overflow-hidden rounded-3xl border border-[#DFD5C9] bg-[#FBF8F4] shadow-lg lg:grid-cols-12">
          {/* Left Real-Photo Architectural Panel */}
          <div className="relative hidden flex-col justify-between overflow-hidden bg-[#091622] p-10 text-white lg:col-span-5 lg:flex">
            <img
              src={cloudinarySitePhoto('petrol-taj-arafat-night')}
              alt="Tawakkal Engineering"
              className="absolute inset-0 h-full w-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#091622]/85 via-[#141210]/65 to-[#091622]/92" />

            <div className="relative z-10">
              <div className="inline-flex items-center rounded-2xl bg-[#FBF8F4]/95 px-3.5 py-2 shadow-sm">
                <img
                  src="/tawakkal-engineering-logo.svg"
                  alt="Tawakkal Engineering"
                  className="h-7 w-auto"
                />
              </div>
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                {lang === 'ur' ? 'توکل انجینئرنگ کمپنی' : 'Tawakkal Engineering Company'}
              </p>
              <h1 className="mt-3 text-3xl font-bold leading-tight">
                {lang === 'ur'
                  ? 'کراچی کی قابلِ اعتماد تعمیراتی اور انجینئرنگ کمپنی'
                  : 'Building Infrastructure. Powering Progress.'}
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-stone-300">
                {lang === 'ur'
                  ? 'اپنا اکاؤنٹ بنا کر سائٹ سروے، تحریری BOQ تخمینہ اور سولر اقساط کی سہولت حاصل کریں۔'
                  : 'Sign in or create your client account to request itemized BOQ quotes, schedule site visits, and submit project inquiries across Karachi & Sindh.'}
              </p>
            </div>

            <div className="relative z-10 space-y-2 border-t border-white/15 pt-6 text-xs text-stone-300">
              <p className="font-semibold text-white">
                {lang === 'ur' ? 'براہِ راست رابطہ:' : 'Direct Karachi Support:'}
              </p>
              <p dir="ltr" className="text-sky-300">
                +92 336 2443915 · +92 300 0591813
              </p>
            </div>
          </div>

          {/* Right Clean Unified Auth Panel (Zero Admin Hints) */}
          <div className="p-7 sm:p-10 lg:col-span-7">
            <div className="inline-flex w-full rounded-2xl border border-[#DFD5C9] bg-[#F6F1EB] p-1.5">
              <button
                type="button"
                onClick={() => setMode('signin')}
                className={`flex-1 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                  mode === 'signin'
                    ? 'bg-[#091622] text-white shadow-sm'
                    : 'text-stone-600 hover:text-[#101E2B]'
                }`}
              >
                {lang === 'ur' ? 'سائن ان (لاگ ان)' : 'Sign In'}
              </button>
              <button
                type="button"
                onClick={() => setMode('signup')}
                className={`flex-1 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                  mode === 'signup'
                    ? 'bg-[#0167C1] text-white shadow-sm'
                    : 'text-stone-600 hover:text-[#101E2B]'
                }`}
              >
                {lang === 'ur' ? 'نیا اکاؤنٹ بنائیں' : 'Create Account'}
              </button>
            </div>

            <div className="mt-7">
              <h2 className="text-2xl font-bold text-[#101E2B]">
                {mode === 'signup'
                  ? lang === 'ur'
                    ? 'نیا اکاؤنٹ بنائیں'
                    : 'Create Your Account'
                  : lang === 'ur'
                    ? 'اپنے اکاؤنٹ میں لاگ ان کریں'
                    : 'Welcome Back'}
              </h2>
              <p className="mt-1.5 text-sm text-stone-600">
                {mode === 'signup'
                  ? lang === 'ur'
                    ? 'سائن اپ کے فوراً بعد آپ خودکار طور پر لاگ ان ہو جائیں گے۔'
                    : 'Register once and you will be signed in automatically.'
                  : lang === 'ur'
                    ? 'جاری رکھنے کے لیے اپنا ای میل اور پاس ورڈ درج کریں۔'
                    : 'Enter your email address and password to continue.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              {mode === 'signup' && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">
                      {lang === 'ur' ? 'مکمل نام *' : 'Full Name *'}
                    </label>
                    <div className="relative mt-1.5">
                      <User className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={lang === 'ur' ? 'مثلاً: بلال احمد' : 'e.g. Bilal Ahmed'}
                        className="w-full rounded-xl border border-[#DFD5C9] bg-white py-3 pe-4 ps-10 text-sm text-[#101E2B] focus:border-[#0167C1] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700">
                      {lang === 'ur' ? 'فون / واٹس ایپ' : 'Phone / WhatsApp'}
                    </label>
                    <div className="relative mt-1.5">
                      <Phone className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                      <input
                        type="tel"
                        dir="ltr"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+92 336 2443915"
                        className="w-full rounded-xl border border-[#DFD5C9] bg-white py-3 pe-4 ps-10 text-sm text-[#101E2B] focus:border-[#0167C1] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-stone-700">
                  {lang === 'ur' ? 'ای میل ایڈریس *' : 'Email Address *'}
                </label>
                <div className="relative mt-1.5">
                  <Mail className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                  <input
                    type="email"
                    dir="ltr"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#DFD5C9] bg-white py-3 pe-4 ps-10 text-sm text-[#101E2B] focus:border-[#0167C1] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700">
                  {lang === 'ur' ? 'پاس ورڈ *' : 'Password *'}
                </label>
                <div className="relative mt-1.5">
                  <Lock className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                  <input
                    type="password"
                    dir="ltr"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-[#DFD5C9] bg-white py-3 pe-4 ps-10 text-sm text-[#101E2B] focus:border-[#0167C1] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0167C1] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#091622] disabled:opacity-60"
              >
                <span>
                  {submitting
                    ? lang === 'ur'
                      ? 'برائے مہربانی انتظار کریں...'
                      : 'Please wait...'
                    : mode === 'signup'
                      ? lang === 'ur'
                        ? 'اکاؤنٹ بنائیں اور لاگ ان ہوں'
                        : 'Sign Up & Continue'
                      : lang === 'ur'
                        ? 'سائن ان کریں'
                        : 'Sign In'}
                </span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </button>
            </form>

            <div className="mt-6 flex items-center justify-between border-t border-[#E7DED3] pt-5 text-xs text-stone-500">
              <Link to="/" className="font-semibold text-[#6E4F37] hover:text-[#0167C1]">
                ← {lang === 'ur' ? 'ہوم پیج پر واپس جائیں' : 'Back to Home'}
              </Link>
              <Link to="/contact" className="font-semibold text-[#0167C1] hover:underline">
                {lang === 'ur' ? 'رابطہ فارم پر جائیں' : 'Go to Contact Form →'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
