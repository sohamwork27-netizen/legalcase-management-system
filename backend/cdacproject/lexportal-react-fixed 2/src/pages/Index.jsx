import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, FileCheck2, LockKeyhole, Scale, ShieldCheck, Users } from 'lucide-react';

const features = [
  { icon: FileCheck2, title: 'Case workspace', text: 'Keep matter details, updates and important documents together.' },
  { icon: CalendarDays, title: 'Hearing calendar', text: 'Stay prepared with upcoming dates, notes and reminders.' },
  { icon: Users, title: 'Client communication', text: 'Keep conversations and client information organised.' },
];

export default function Index() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#f7f9f7] text-slate-900">
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <Link to="/" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-950 text-white shadow-lg shadow-emerald-950/15"><Scale size={23} /></span>
          <span><span className="block text-lg font-bold tracking-tight">NyaySathi</span><span className="block text-[10px] font-semibold uppercase tracking-[.2em] text-slate-400">Legal workspace</span></span>
        </Link>
        <div className="flex items-center gap-2">
          <Link to="/privacy" className="hidden rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-white sm:inline-flex">Privacy</Link>
          <Link to="/sign-in" className="rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-white sm:px-4">Sign in</Link>
          <Link to="/sign-up" className="inline-flex items-center gap-2 rounded-xl bg-emerald-950 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-950/15 transition hover:bg-emerald-900">Create account <ArrowRight size={16} /></Link>
        </div>
      </header>

      <main>
        <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-12 sm:px-8 md:grid-cols-[1.05fr_.95fr] md:pb-28 md:pt-20">
          <div className="absolute -left-28 top-10 h-72 w-72 rounded-full bg-emerald-100/70 blur-3xl" />
          <div className="relative">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-800 shadow-sm"><ShieldCheck size={14} /> A clearer way to manage legal work</div>
            <h1 className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">Every case. Every detail. <span className="text-emerald-800">In one place.</span></h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">A simple workspace for tracking cases, preparing for hearings, managing documents and staying connected with clients.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/sign-up" className="inline-flex items-center gap-2 rounded-xl bg-emerald-950 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-950/15 transition hover:-translate-y-0.5 hover:bg-emerald-900">Get started <ArrowRight size={17} /></Link>
              <Link to="/sign-in" className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50">Sign in to your workspace</Link>
            </div>
            <div className="mt-10 flex items-center gap-3 text-xs text-slate-500"><LockKeyhole size={15} className="text-emerald-700" /> Organised access to your legal workspace</div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-amber-100 blur-2xl" />
            <div className="relative rounded-[2rem] border border-white bg-white p-4 shadow-[0_28px_90px_-35px_rgba(16,47,41,.35)] sm:p-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4"><div><p className="text-xs font-semibold text-slate-400">YOUR WORKSPACE</p><p className="mt-1 text-lg font-bold text-slate-900">Matter overview</p></div><span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-800">Live workspace</span></div>
              <div className="grid grid-cols-2 gap-3 py-5">
                {[['Active matters','24','+3 this month'],['Upcoming hearings','08','Next: 18 Dec']].map(([label,value,note]) => <div key={label} className="rounded-2xl bg-[#f6f8f6] p-4"><p className="text-xs text-slate-500">{label}</p><p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">{value}</p><p className="mt-1 text-[11px] font-medium text-emerald-700">{note}</p></div>)}
              </div>
              <div className="rounded-2xl border border-slate-100 p-4">
                <div className="mb-4 flex items-center justify-between"><p className="text-sm font-bold text-slate-800">Recent activity</p><span className="text-xs text-slate-400">This week</span></div>
                {[['Sharma vs. Northstar Developers','Hearing scheduled','18 Dec 2026'],['Patel Family Trust','Document updated','Yesterday'],['Brightline Technologies','Invoice generated','Monday']].map(([title,status,date],i) => <div key={title} className="flex items-center gap-3 border-t border-slate-100 py-3 first:border-0 first:pt-0 last:pb-0"><span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${i===0?'bg-sky-50 text-sky-700':i===1?'bg-violet-50 text-violet-700':'bg-amber-50 text-amber-700'}`}><FileCheck2 size={17}/></span><div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold text-slate-800">{title}</p><p className="mt-1 text-[11px] text-slate-400">{status}</p></div><span className="whitespace-nowrap text-[10px] text-slate-400">{date}</span></div>)}
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-100 bg-white py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8"><div className="max-w-xl"><p className="text-xs font-bold uppercase tracking-[.2em] text-emerald-700">Built for focused work</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">The essentials, working together.</h2></div><div className="mt-9 grid gap-4 md:grid-cols-3">{features.map(({icon:Icon,title,text})=><article key={title} className="rounded-2xl border border-slate-100 bg-[#fbfcfb] p-6 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/5"><span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-800"><Icon size={21}/></span><h3 className="mt-5 text-base font-bold text-slate-900">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{text}</p></article>)}</div></div>
        </section>
      </main>
      <footer className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-7 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-8"><span>© {new Date().getFullYear()} NyaySathi · Online Legal Case Management</span><span>Designed for a more organised legal workflow</span></footer>
    </div>
  );
}
