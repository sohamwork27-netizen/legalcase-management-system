import { Link } from 'react-router-dom';
import { ArrowUpRight, BriefcaseBusiness, CalendarDays, FileText, MessageSquare, ReceiptText, Users } from 'lucide-react';
import PageHeading from '../components/PageHeading.jsx';
import { demoCases, demoHearings } from '../data/demoData.js';
import StatusBadge from '../components/StatusBadge.jsx';

const shortcuts = [
  { to: '/my-cases', label: 'My cases', detail: 'Review your active matters', icon: BriefcaseBusiness },
  { to: '/hearing-notes', label: 'Hearing notes', detail: 'Prepare for the next hearing', icon: CalendarDays },
  { to: '/invoices', label: 'Invoices', detail: 'Check billing and payments', icon: ReceiptText },
  { to: '/messages', label: 'Messages', detail: 'View client conversations', icon: MessageSquare },
];

export default function Home() {
  return (
    <div>
      <PageHeading eyebrow="Your legal workspace" title="Good afternoon, Adv. Kulkarni" description="Here is a quick look at what is happening across your matters." action={<Link to="/my-cases" className="inline-flex items-center gap-2 rounded-xl bg-emerald-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-900">View all cases <ArrowUpRight size={16}/></Link>} />
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {label:'Active cases',value:'24',note:'Across 4 practice areas',icon:BriefcaseBusiness,style:'bg-emerald-50 text-emerald-800'},
          {label:'Upcoming hearings',value:'08',note:'Next 30 days',icon:CalendarDays,style:'bg-sky-50 text-sky-700'},
          {label:'Pending documents',value:'05',note:'Need your attention',icon:FileText,style:'bg-amber-50 text-amber-700'},
          {label:'Unread messages',value:'03',note:'From clients and team',icon:MessageSquare,style:'bg-violet-50 text-violet-700'},
        ].map(({label,value,note,icon:Icon,style})=><article key={label} className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-900/[.02]"><div className="flex items-center justify-between"><span className="text-sm font-medium text-slate-500">{label}</span><span className={`grid h-10 w-10 place-items-center rounded-xl ${style}`}><Icon size={19}/></span></div><p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">{value}</p><p className="mt-1 text-xs text-slate-400">{note}</p></article>)}
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-[1.35fr_.85fr]">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between"><div><h2 className="font-bold text-slate-900">Recent cases</h2><p className="mt-1 text-xs text-slate-400">A snapshot of your latest matters</p></div><Link to="/my-cases" className="text-xs font-semibold text-emerald-800 hover:text-emerald-950">See all</Link></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[600px] text-left"><thead><tr className="border-b border-slate-100 text-[10px] uppercase tracking-wider text-slate-400"><th className="pb-3 font-semibold">Matter</th><th className="pb-3 font-semibold">Client</th><th className="pb-3 font-semibold">Next hearing</th><th className="pb-3 font-semibold">Status</th></tr></thead><tbody>{demoCases.slice(0,4).map(item=><tr key={item.id} className="border-b border-slate-50 last:border-0"><td className="py-4 pr-4"><p className="text-sm font-semibold text-slate-800">{item.title}</p><p className="mt-1 text-[11px] text-slate-400">{item.id}</p></td><td className="py-4 pr-4 text-xs text-slate-600">{item.client}</td><td className="py-4 pr-4 text-xs text-slate-600">{item.nextHearing}</td><td className="py-4"><StatusBadge status={item.status}/></td></tr>)}</tbody></table></div>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6"><div className="mb-5"><h2 className="font-bold text-slate-900">Upcoming hearings</h2><p className="mt-1 text-xs text-slate-400">Keep your next dates in view</p></div><div className="space-y-4">{demoHearings.map(item=><div key={item.id} className="flex gap-3"><div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-emerald-50 text-emerald-900"><span className="text-[9px] font-bold uppercase">{item.date.split(' ')[1]}</span><span className="text-lg font-bold leading-5">{item.date.split(' ')[0]}</span></div><div className="min-w-0 flex-1 border-b border-slate-100 pb-4"><p className="truncate text-sm font-semibold text-slate-800">{item.caseTitle}</p><p className="mt-1 text-xs text-slate-400">{item.time} · {item.court}</p><p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-500">{item.note}</p></div></div>)}</div><Link to="/hearing-notes" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-emerald-800">Open hearing notes <ArrowUpRight size={14}/></Link></div>
      </section>

      <section className="mt-8"><div className="mb-4"><h2 className="font-bold text-slate-900">Quick access</h2><p className="mt-1 text-xs text-slate-400">Jump to a section of your workspace</p></div><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{shortcuts.map(({to,label,detail,icon:Icon})=><Link key={to} to={to} className="group flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-50 text-slate-600 group-hover:bg-emerald-50 group-hover:text-emerald-800"><Icon size={19}/></span><span className="min-w-0 flex-1"><span className="block text-sm font-semibold text-slate-800">{label}</span><span className="mt-1 block truncate text-[11px] text-slate-400">{detail}</span></span><ArrowUpRight size={15} className="text-slate-300 group-hover:text-emerald-800"/></Link>)}</div></section>
    </div>
  );
}
