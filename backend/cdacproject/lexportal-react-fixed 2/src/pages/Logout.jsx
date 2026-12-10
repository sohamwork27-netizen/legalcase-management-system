import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, LogIn, Scale, ShieldCheck } from 'lucide-react';

export default function Logout() {
  useEffect(() => {
    // Clear only the LexPortal demo sign-in markers. Do not clear unrelated app data.
    localStorage.removeItem('lexportal_demo_user');
    sessionStorage.removeItem('lexportal_demo_user');
  }, []);

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-[#f5f7f6] px-4 py-10">
      <div className="pointer-events-none absolute -left-28 -top-28 h-80 w-80 rounded-full bg-emerald-100/70 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-36 -right-24 h-96 w-96 rounded-full bg-emerald-100/60 blur-3xl" />

      <section className="relative w-full max-w-[520px] overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-xl shadow-slate-900/[.06]">
        <div className="h-2 w-full bg-[#102f29]" />
        <div className="px-7 py-10 text-center sm:px-12 sm:py-12">
          <Link to="/" className="mx-auto mb-9 inline-flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-950 text-white shadow-lg shadow-emerald-950/15">
              <Scale size={23} strokeWidth={1.8} />
            </span>
            <span className="text-left">
              <span className="block text-lg font-bold tracking-tight text-slate-900">LexPortal</span>
              <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[.2em] text-slate-400">Legal workspace</span>
            </span>
          </Link>

          <div className="mx-auto grid h-[76px] w-[76px] place-items-center rounded-full bg-emerald-50 ring-8 ring-emerald-50/60">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-emerald-800 text-white shadow-md shadow-emerald-900/15">
              <Check size={27} strokeWidth={2.5} />
            </span>
          </div>

          <p className="mt-8 text-[11px] font-bold uppercase tracking-[.2em] text-emerald-800">Signed out</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-[2.1rem]">You have been logged out</h1>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-500">
            Your LexPortal demo session has ended. Thank you for using your legal workspace. You can sign in again whenever you are ready.
          </p>

          <div className="mt-8 rounded-2xl border border-emerald-100 bg-emerald-50/70 px-4 py-3 text-left">
            <div className="flex items-start gap-3">
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-emerald-800" />
              <p className="text-xs leading-5 text-emerald-950">For your privacy, the local demo sign-in state has been cleared from this browser tab.</p>
            </div>
          </div>

          <Link to="/sign-in" className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-950 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-950/10 transition hover:-translate-y-0.5 hover:bg-emerald-900">
            <LogIn size={17} /> Sign in again <ArrowRight size={16} />
          </Link>
          <Link to="/" className="mt-4 inline-flex min-h-10 items-center justify-center rounded-xl px-4 text-sm font-semibold text-slate-500 transition hover:bg-slate-50 hover:text-emerald-900">
            Return to LexPortal home
          </Link>
        </div>
      </section>

      <p className="relative mt-7 text-center text-[11px] text-slate-400">© {new Date().getFullYear()} LexPortal · Online Legal Case Management</p>
    </main>
  );
}
