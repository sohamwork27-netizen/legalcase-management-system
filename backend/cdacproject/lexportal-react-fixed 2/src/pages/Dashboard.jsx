import { useEffect, useState } from 'react';
import { ArrowUpRight, BriefcaseBusiness, CalendarDays, CircleDollarSign, FileClock, Plus, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeading from '../components/PageHeading.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import { demoCases, demoHearings, demoInvoices } from '../data/demoData.js';
import { caseService } from '../services/caseService.js';
import { portalService } from '../services/portalService.js';

export default function Dashboard() {
  const [cases, setCases] = useState(demoCases);
  const [hearings, setHearings] = useState(demoHearings);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let active = true;
    Promise.allSettled([caseService.getAll(), portalService.getHearings()]).then(([caseResult, hearingResult]) => {
      if (!active) return;
      if (caseResult.status === 'fulfilled' && Array.isArray(caseResult.value.data)) setCases(caseResult.value.data);
      if (hearingResult.status === 'fulfilled' && Array.isArray(hearingResult.value.data)) setHearings(hearingResult.value.data);
      if (caseResult.status === 'rejected' && hearingResult.status === 'rejected') setNotice('Showing sample data. Connect the API to load your live records.');
    });
    return () => { active = false; };
  }, []);

  const activeCases = cases.filter(item => item.status !== 'Closed').length;
  const stats = [
    {label:'Active cases',value:activeCases.toString().padStart(2,'0'),meta:'Currently being handled',icon:BriefcaseBusiness,iconClass:'bg-emerald-50 text-emerald-800'},
    {label:'Upcoming hearings',value:hearings.length.toString().padStart(2,'0'),meta:'Listed in your calendar',icon:CalendarDays,iconClass:'bg-sky-50 text-sky-700'},
    {label:'Open invoices',value:demoInvoices.filter(item=>item.status!=='Paid').length.toString().padStart(2,'0'),meta:'Awaiting payment',icon:CircleDollarSign,iconClass:'bg-amber-50 text-amber-700'},
    {label:'Needs attention',value:'05',meta:'Documents and follow-ups',icon:FileClock,iconClass:'bg-violet-50 text-violet-700'},
  ];

  return (
    <div>
      <PageHeading eyebrow="Overview" title="Dashboard" description="A clear overview of your cases, hearings and daily priorities." action={<Link to="/my-cases" className="inline-flex items-center gap-2 rounded-xl bg-emerald-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-900"><Plus size={16}/> New case</Link>} />
      {notice && <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">{notice}</div>}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{stats.map(({label,value,meta,icon:Icon,iconClass})=><div key={label} className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-900/[.02]"><div className="flex items-center justify-between"><span className="text-sm font-medium text-slate-500">{label}</span><span className={`grid h-10 w-10 place-items-center rounded-xl ${iconClass}`}><Icon size={19}/></span></div><div className="mt-4 flex items-end justify-between"><span className="text-3xl font-bold tracking-tight text-slate-900">{value}</span><span className="mb-1 text-[11px] text-slate-400">{meta}</span></div></div>)}</div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_.8fr]">
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6"><div className="mb-5 flex items-center justify-between"><div><h2 className="font-bold text-slate-900">Case overview</h2><p className="mt-1 text-xs text-slate-400">Recently updated matters</p></div><Link to="/my-cases" className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800">All cases <ArrowUpRight size={14}/></Link></div><div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left"><thead><tr className="border-b border-slate-100 text-[10px] uppercase tracking-wider text-slate-400"><th className="pb-3 font-semibold">Case</th><th className="pb-3 font-semibold">Client</th><th className="pb-3 font-semibold">Next date</th><th className="pb-3 font-semibold">Status</th></tr></thead><tbody>{cases.slice(0,5).map((item,index)=><tr key={item.id ?? item.caseId ?? index} className="border-b border-slate-50 last:border-0"><td className="py-4 pr-3"><p className="text-sm font-semibold text-slate-800">{item.title ?? item.caseTitle ?? 'Untitled matter'}</p><p className="mt-1 text-[11px] text-slate-400">{item.id ?? item.caseNumber ?? '—'}</p></td><td className="py-4 pr-3 text-xs text-slate-600">{item.client ?? item.clientName ?? '—'}</td><td className="py-4 pr-3 text-xs text-slate-600">{item.nextHearing ?? item.nextHearingDate ?? '—'}</td><td className="py-4"><StatusBadge status={item.status ?? 'In progress'}/></td></tr>)}</tbody></table></div></section>
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6"><div className="mb-5"><h2 className="font-bold text-slate-900">Case status</h2><p className="mt-1 text-xs text-slate-400">Current distribution</p></div><div className="space-y-5">{[['In progress',cases.filter(x=>x.status==='In progress').length,'bg-emerald-500'],['Hearing scheduled',cases.filter(x=>x.status==='Hearing scheduled').length,'bg-sky-500'],['Documents pending',cases.filter(x=>x.status==='Documents pending').length,'bg-amber-500'],['Closed',cases.filter(x=>x.status==='Closed').length,'bg-slate-400']].map(([label,count,color])=><div key={label}><div className="mb-2 flex justify-between text-xs"><span className="font-medium text-slate-600">{label}</span><span className="font-semibold text-slate-800">{count}</span></div><div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${color}`} style={{width:`${cases.length ? Math.max(5,(count/cases.length)*100) : 0}%`}}/></div></div>)}</div><div className="mt-7 rounded-xl bg-[#f5f8f6] p-4"><div className="flex items-center gap-2 text-emerald-800"><TrendingUp size={17}/><span className="text-xs font-bold">Stay on top of your matters</span></div><p className="mt-2 text-xs leading-5 text-slate-500">Review hearing notes and pending documents before your next court date.</p></div></section>
      </div>

      <section className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6"><div className="mb-4 flex items-center justify-between"><div><h2 className="font-bold text-slate-900">Upcoming hearings</h2><p className="mt-1 text-xs text-slate-400">Your next scheduled court dates</p></div><Link to="/hearing-notes" className="text-xs font-semibold text-emerald-800">View calendar</Link></div><div className="grid gap-3 md:grid-cols-3">{hearings.slice(0,3).map((item,index)=><article key={item.id ?? index} className="rounded-xl border border-slate-100 p-4"><div className="flex items-center justify-between"><span className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[11px] font-bold text-emerald-900">{item.date ?? item.hearingDate ?? 'Date pending'}</span><span className="text-[11px] text-slate-400">{item.time ?? ''}</span></div><h3 className="mt-3 text-sm font-semibold text-slate-800">{item.caseTitle ?? item.title ?? 'Hearing'}</h3><p className="mt-1 text-xs text-slate-500">{item.court ?? item.courtName ?? 'Court not specified'}</p><p className="mt-3 line-clamp-2 text-xs leading-5 text-slate-400">{item.note ?? 'Review the hearing file and prepare the required documents.'}</p></article>)}</div></section>
    </div>
  );
}
