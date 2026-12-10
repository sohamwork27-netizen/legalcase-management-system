import { useEffect, useMemo, useState } from 'react';
import { Download, Plus, ReceiptText, Search } from 'lucide-react';
import PageHeading from '../components/PageHeading.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import { demoInvoices } from '../data/demoData.js';
import { portalService } from '../services/portalService.js';

export default function Invoices() {
  const [invoices,setInvoices] = useState(demoInvoices);
  const [search,setSearch] = useState('');
  const [filter,setFilter] = useState('All');
  const [notice,setNotice] = useState('');
  useEffect(()=>{let active=true;portalService.getInvoices().then(({data})=>{if(active&&Array.isArray(data))setInvoices(data);}).catch(()=>{if(active)setNotice('Showing sample invoices. Connect the invoices API to load live billing records.');});return()=>{active=false;};},[]);
  const filtered = useMemo(()=>invoices.filter(item=>{
    const query=`${item.id??item.invoiceNumber??''} ${item.client??item.clientName??''} ${item.matter??item.description??''}`.toLowerCase();
    return query.includes(search.toLowerCase())&&(filter==='All'||item.status===filter);
  }),[invoices,search,filter]);
  const totalDue = invoices.filter(x=>x.status!=='Paid').length;
  function printInvoice(item){
    const content = `Invoice: ${item.id??item.invoiceNumber??'—'}\nClient: ${item.client??item.clientName??'—'}\nMatter: ${item.matter??item.description??'—'}\nAmount: ${item.amount??item.total??'—'}\nStatus: ${item.status??'—'}`;
    const blob = new Blob([content],{type:'text/plain'});
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a'); anchor.href=url; anchor.download=`${item.id??'invoice'}.txt`; anchor.click(); URL.revokeObjectURL(url);
  }
  return <div>
    <PageHeading eyebrow="Billing" title="Invoices" description="Review client billing, payment status and outstanding invoices." action={<button onClick={()=>setNotice('Invoice creation will be enabled after the invoice API is defined.')} className="inline-flex items-center gap-2 rounded-xl bg-emerald-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-900"><Plus size={16}/> Create invoice</button>}/>
    {notice&&<div className="mb-5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600">{notice}</div>}
    <div className="mb-6 grid gap-4 sm:grid-cols-3"><div className="rounded-2xl border border-slate-200/80 bg-white p-5"><p className="text-xs text-slate-500">Total invoices</p><p className="mt-2 text-3xl font-bold text-slate-900">{invoices.length.toString().padStart(2,'0')}</p></div><div className="rounded-2xl border border-slate-200/80 bg-white p-5"><p className="text-xs text-slate-500">Awaiting payment</p><p className="mt-2 text-3xl font-bold text-amber-700">{totalDue.toString().padStart(2,'0')}</p></div><div className="rounded-2xl border border-slate-200/80 bg-white p-5"><p className="text-xs text-slate-500">Paid invoices</p><p className="mt-2 text-3xl font-bold text-emerald-800">{invoices.filter(x=>x.status==='Paid').length.toString().padStart(2,'0')}</p></div></div>
    <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white"><div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="font-bold text-slate-900">All invoices</h2><p className="mt-1 text-xs text-slate-400">{filtered.length} records found</p></div><div className="flex flex-col gap-2 sm:flex-row"><label className="relative"><Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search invoices..." className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 text-xs outline-none focus:border-emerald-400 sm:w-56"/></label><select value={filter} onChange={e=>setFilter(e.target.value)} className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-600 outline-none focus:border-emerald-400"><option>All</option><option>Due</option><option>Overdue</option><option>Paid</option></select></div></div>
      <div className="overflow-x-auto"><table className="w-full min-w-[780px] text-left"><thead className="bg-slate-50/80"><tr className="text-[10px] uppercase tracking-wider text-slate-400"><th className="px-5 py-4 font-semibold">Invoice</th><th className="px-4 py-4 font-semibold">Client / matter</th><th className="px-4 py-4 font-semibold">Issue date</th><th className="px-4 py-4 font-semibold">Due date</th><th className="px-4 py-4 font-semibold">Amount</th><th className="px-4 py-4 font-semibold">Status</th><th className="px-5 py-4 text-right font-semibold">File</th></tr></thead><tbody>{filtered.map((item,index)=><tr key={item.id??item.invoiceNumber??index} className="border-t border-slate-100 hover:bg-slate-50/60"><td className="px-5 py-4"><span className="text-sm font-semibold text-slate-800">{item.id??item.invoiceNumber??'—'}</span></td><td className="px-4 py-4"><p className="text-xs font-semibold text-slate-700">{item.client??item.clientName??'—'}</p><p className="mt-1 text-[11px] text-slate-400">{item.matter??item.description??'—'}</p></td><td className="px-4 py-4 text-xs text-slate-500">{item.issueDate??'—'}</td><td className="px-4 py-4 text-xs text-slate-500">{item.dueDate??'—'}</td><td className="px-4 py-4 text-sm font-bold text-slate-800">{item.amount??item.total??'—'}</td><td className="px-4 py-4"><StatusBadge status={item.status??'Due'}/></td><td className="px-5 py-4 text-right"><button onClick={()=>printInvoice(item)} title="Download invoice details" className="rounded-lg p-2 text-slate-400 hover:bg-emerald-50 hover:text-emerald-800"><Download size={16}/></button></td></tr>)}</tbody></table>{filtered.length===0&&<div className="py-12 text-center"><ReceiptText size={26} className="mx-auto text-slate-300"/><p className="mt-2 text-sm font-semibold text-slate-700">No invoices found</p><p className="mt-1 text-xs text-slate-400">Try changing your search or filter.</p></div>}</div>
    </section>
  </div>;
}
