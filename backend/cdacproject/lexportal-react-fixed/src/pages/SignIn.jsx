import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react';
import AuthShell from '../components/AuthShell.jsx';

// Demo-only credentials. Replace or remove before production use.
const DEMO_CREDENTIALS = {
  email: 'admin@lexportal.com',
  password: 'LexPortal@123',
};

export default function SignIn() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '', rememberMe: true });
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const update = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    const emailMatches = form.email.trim().toLowerCase() === DEMO_CREDENTIALS.email;
    const passwordMatches = form.password === DEMO_CREDENTIALS.password;

    if (emailMatches && passwordMatches) {
      // Demo-only flag for the frontend. This is not secure authentication.
      if (form.rememberMe) {
        localStorage.setItem('lexportal_demo_user', JSON.stringify({ email: DEMO_CREDENTIALS.email }));
      } else {
        sessionStorage.setItem('lexportal_demo_user', JSON.stringify({ email: DEMO_CREDENTIALS.email }));
      }
      navigate('/dashboard', { replace: true });
    } else {
      setError('Incorrect email or password. Use the demo credentials shown below.');
      setSubmitting(false);
    }
  };

  return (
    <AuthShell mode="signin">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-emerald-700">Welcome back</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-[2.1rem]">Sign in to LexPortal</h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">Enter your account details to continue to your legal workspace.</p>
      </div>

      {error && <div role="alert" className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-700">{error}</div>}

      <div className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-950">
        <p className="font-semibold">Demo login credentials</p>
        <p className="mt-1 text-xs text-emerald-900">Email: <span className="font-semibold">admin@lexportal.com</span></p>
        <p className="text-xs text-emerald-900">Password: <span className="font-semibold">LexPortal@123</span></p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="signin-email" className="mb-2 block text-xs font-semibold text-slate-700">Email address</label>
          <div className="relative">
            <Mail size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input id="signin-email" name="email" type="email" autoComplete="email" required value={form.email} onChange={update} placeholder="you@example.com" className="form-field pl-10" />
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label htmlFor="signin-password" className="block text-xs font-semibold text-slate-700">Password</label>
            <span className="text-[11px] text-slate-400">Forgot password? Contact your administrator.</span>
          </div>
          <div className="relative">
            <LockKeyhole size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input id="signin-password" name="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" required value={form.password} onChange={update} placeholder="Enter your password" className="form-field pl-10 pr-12" />
            <button type="button" onClick={() => setShowPassword((value) => !value)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:text-emerald-800" aria-label={showPassword ? 'Hide password' : 'Show password'}>
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </div>

        <label className="flex cursor-pointer items-center gap-2.5 text-xs text-slate-600">
          <input type="checkbox" name="rememberMe" checked={form.rememberMe} onChange={update} className="h-4 w-4 rounded border-slate-300 accent-emerald-900" />
          Keep me signed in
        </label>

        <button type="submit" disabled={submitting} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-950 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-950/10 transition hover:-translate-y-0.5 hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-60">
          {submitting ? 'Signing in…' : 'Sign in'} {!submitting && <ArrowRight size={16} />}
        </button>
      </form>

      <div className="my-7 flex items-center gap-3"><span className="h-px flex-1 bg-slate-200" /><span className="text-[10px] font-medium uppercase tracking-[.16em] text-slate-400">New to LexPortal?</span><span className="h-px flex-1 bg-slate-200" /></div>
      <Link to="/sign-up" className="flex min-h-11 w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50/60 hover:text-emerald-900">Create an account</Link>
      <p className="mt-6 text-center text-[11px] leading-5 text-slate-400">By signing in, you agree to use this portal in accordance with your organisation's access and security policies.</p>
    </AuthShell>
  );
}
