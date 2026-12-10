import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, Phone, UserRound } from 'lucide-react';
import AuthShell from '../components/AuthShell.jsx';
import { getAuthErrorMessage, signUp } from '../services/authService.js';

const initialForm = { fullName: '', email: '', phone: '', role: 'Client', password: '', confirmPassword: '', acceptTerms: false };

export default function SignUp() {
  const [form, setForm] = useState(initialForm);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const update = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (form.password !== form.confirmPassword) {
      setError('The passwords do not match. Please check and try again.');
      return;
    }
    if (!form.acceptTerms) {
      setError('Please agree to the terms and privacy policy to create an account.');
      return;
    }

    setSubmitting(true);
    try {
      await signUp({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        role: form.role,
        password: form.password,
        confirmPassword: form.confirmPassword,
      });
      setSuccess('Your account registration was submitted. You can now sign in if your backend has activated the account.');
      setForm(initialForm);
    } catch (requestError) {
      setError(getAuthErrorMessage(requestError, 'We could not create your account. Please review your details and try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell mode="signup">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-emerald-700">Get started</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-[2.1rem]">Create your account</h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">Set up your LexPortal profile to manage your legal matters in one place.</p>
      </div>

      {error && <div role="alert" className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-700">{error}</div>}
      {success && <div role="status" className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-6 text-emerald-800">{success} <Link to="/sign-in" className="font-bold underline underline-offset-2">Sign in</Link></div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="signup-name" className="mb-2 block text-xs font-semibold text-slate-700">Full name</label>
          <div className="relative">
            <UserRound size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input id="signup-name" name="fullName" autoComplete="name" required value={form.fullName} onChange={update} placeholder="Enter your full name" className="form-field pl-10" />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="signup-email" className="mb-2 block text-xs font-semibold text-slate-700">Email address</label>
            <div className="relative">
              <Mail size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input id="signup-email" name="email" type="email" autoComplete="email" required value={form.email} onChange={update} placeholder="you@example.com" className="form-field pl-10" />
            </div>
          </div>
          <div>
            <label htmlFor="signup-phone" className="mb-2 block text-xs font-semibold text-slate-700">Phone number</label>
            <div className="relative">
              <Phone size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input id="signup-phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={update} placeholder="Optional" className="form-field pl-10" />
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="signup-role" className="mb-2 block text-xs font-semibold text-slate-700">I am registering as</label>
          <select id="signup-role" name="role" value={form.role} onChange={update} className="form-field">
            <option value="Client">Client</option>
            <option value="Lawyer">Lawyer</option>
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="signup-password" className="mb-2 block text-xs font-semibold text-slate-700">Password</label>
            <div className="relative">
              <LockKeyhole size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input id="signup-password" name="password" type={showPassword ? 'text' : 'password'} autoComplete="new-password" required minLength={8} value={form.password} onChange={update} placeholder="At least 8 characters" className="form-field pl-10 pr-10" />
              <button type="button" onClick={() => setShowPassword((value) => !value)} className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-emerald-800" aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button>
            </div>
          </div>
          <div>
            <label htmlFor="signup-confirm" className="mb-2 block text-xs font-semibold text-slate-700">Confirm password</label>
            <div className="relative">
              <LockKeyhole size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input id="signup-confirm" name="confirmPassword" type={showConfirmPassword ? 'text' : 'password'} autoComplete="new-password" required minLength={8} value={form.confirmPassword} onChange={update} placeholder="Re-enter password" className="form-field pl-10 pr-10" />
              <button type="button" onClick={() => setShowConfirmPassword((value) => !value)} className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-emerald-800" aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}>{showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button>
            </div>
          </div>
        </div>

        <label className="flex cursor-pointer items-start gap-2.5 pt-1 text-xs leading-5 text-slate-500">
          <input type="checkbox" name="acceptTerms" checked={form.acceptTerms} onChange={update} className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-emerald-900" />
          <span>I agree to the <Link to="/privacy" className="font-semibold text-emerald-800 hover:text-emerald-950">privacy policy</Link> and the terms of using LexPortal.</span>
        </label>

        <button type="submit" disabled={submitting} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-950 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-950/10 transition hover:-translate-y-0.5 hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-60">
          {submitting ? 'Creating account…' : 'Create account'} {!submitting && <ArrowRight size={16} />}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">Already have an account? <Link to="/sign-in" className="font-bold text-emerald-800 hover:text-emerald-950">Sign in</Link></p>
    </AuthShell>
  );
}
