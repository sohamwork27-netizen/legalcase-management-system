import { Link } from 'react-router-dom';
import { ArrowLeft, CalendarDays, CheckCircle2, FileCheck2, Scale, ShieldCheck } from 'lucide-react';

const benefits = [
  { icon: FileCheck2, text: 'Keep case details and documents in one organised workspace.' },
  { icon: CalendarDays, text: 'Track hearing dates, notes and important follow-ups.' },
  { icon: ShieldCheck, text: 'Keep your legal work structured and easy to access.' },
];

export default function AuthShell({ children, mode = 'signin' }) {
  const isSignUp = mode === 'signup';

  return (
    <main className="min-h-screen bg-[#f5f7f6] lg:grid lg:grid-cols-[0.94fr_1.06fr]">
      <section className="relative hidden min-h-screen overflow-hidden bg-[#102f29] px-10 py-9 text-white lg:flex lg:flex-col xl:px-14">
        <div className="pointer-events-none absolute -right-36 top-20 h-96 w-96 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-20 top-36 h-64 w-64 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-emerald-400/10 blur-3xl" />

        <Link to="/" className="relative z-10 inline-flex w-fit items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/10 text-white shadow-lg shadow-black/10">
            <Scale size={23} strokeWidth={1.8} />
          </span>
          <span>
            <span className="block text-lg font-bold tracking-tight">LexPortal</span>
            <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[.2em] text-emerald-100/60">Legal workspace</span>
          </span>
        </Link>

        <div className="relative z-10 my-auto max-w-xl py-14">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.07] px-3 py-1.5 text-xs font-semibold text-emerald-100">
            <ShieldCheck size={14} /> A clearer way to manage legal work
          </div>
          <h1 className="max-w-lg text-4xl font-bold leading-[1.12] tracking-tight xl:text-5xl">
            {isSignUp ? 'Build a more organised legal workspace.' : 'Your legal workspace, all in one place.'}
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-7 text-emerald-50/70 xl:text-base">
            Manage matters, prepare for hearings and stay connected with the people who matter to every case.
          </p>

          <div className="mt-9 space-y-4">
            {benefits.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-white/10 text-emerald-100"><Icon size={16} /></span>
                <p className="max-w-md text-sm leading-6 text-emerald-50/80">{text}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid max-w-md grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/[.07] p-4 backdrop-blur-sm">
              <p className="text-[10px] font-semibold uppercase tracking-[.16em] text-emerald-100/55">Workspace</p>
              <p className="mt-2 text-2xl font-bold">One place</p>
              <p className="mt-1 text-[11px] text-emerald-100/60">For every matter</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[.07] p-4 backdrop-blur-sm">
              <p className="text-[10px] font-semibold uppercase tracking-[.16em] text-emerald-100/55">Your workflow</p>
              <p className="mt-2 flex items-center gap-2 text-2xl font-bold"><CheckCircle2 size={20} className="text-emerald-300" /> In sync</p>
              <p className="mt-1 text-[11px] text-emerald-100/60">Cases, dates and files</p>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-[11px] text-emerald-100/45">© {new Date().getFullYear()} LexPortal · Online Legal Case Management</p>
      </section>

      <section className="flex min-h-screen flex-col px-5 py-6 sm:px-8 lg:px-10 xl:px-14">
        <header className="flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 transition hover:text-emerald-900">
            <ArrowLeft size={15} /> Back to website
          </Link>
          <Link to="/" className="flex items-center gap-2 lg:hidden">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-950 text-white"><Scale size={19} /></span>
            <span className="text-base font-bold tracking-tight text-slate-900">LexPortal</span>
          </Link>
        </header>

        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-[460px]">{children}</div>
        </div>

        <footer className="pb-1 text-center text-[11px] text-slate-400">
          Secure access to your legal workspace <span className="mx-1.5">·</span> <Link to="/privacy" className="font-medium text-emerald-800 hover:text-emerald-950">Privacy</Link>
        </footer>
      </section>
    </main>
  );
}
