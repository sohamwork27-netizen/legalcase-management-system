import { ShieldCheck, LockKeyhole, Eye, FileLock2 } from 'lucide-react';
import PageHeading from '../components/PageHeading.jsx';

const principles = [
  {icon:LockKeyhole,title:'Access control',text:'Only users with the required account permissions should be able to view matter and client information.'},
  {icon:Eye,title:'Purposeful use',text:'Information in the portal should be used only for legitimate case-management and communication activities.'},
  {icon:FileLock2,title:'Document handling',text:'Sensitive case files should be stored and shared through approved, access-controlled workflows.'},
];

export default function Privacy() {
  return <div>
    <PageHeading eyebrow="Account and information" title="Privacy" description="Understand the basic privacy principles for using this legal workspace."/>
    <div className="rounded-2xl bg-[#102f29] p-6 text-white sm:p-8"><div className="flex items-start gap-4"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10"><ShieldCheck size={24}/></span><div><p className="text-xs font-bold uppercase tracking-[.18em] text-emerald-200">Your information matters</p><h2 className="mt-2 text-xl font-bold">Keep legal information protected.</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-emerald-50/70">This page is a frontend information screen. Actual privacy, authentication, data-retention and access-control guarantees must be implemented and enforced by the ASP.NET backend and hosting environment.</p></div></div></div>
    <div className="mt-6 grid gap-4 md:grid-cols-3">{principles.map(({icon:Icon,title,text})=><article key={title} className="rounded-2xl border border-slate-200/80 bg-white p-5"><span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald-800"><Icon size={19}/></span><h3 className="mt-4 text-sm font-bold text-slate-900">{title}</h3><p className="mt-2 text-xs leading-6 text-slate-500">{text}</p></article>)}</div>
    <section className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-6"><h2 className="font-bold text-slate-900">Implementation note</h2><p className="mt-2 max-w-3xl text-sm leading-7 text-slate-500">Do not place passwords, secret keys or database credentials in React code. The frontend should call secured ASP.NET endpoints over HTTPS. The backend should authenticate users, validate permissions for every protected resource and apply appropriate safeguards to uploaded legal documents.</p></section>
  </div>;
}
