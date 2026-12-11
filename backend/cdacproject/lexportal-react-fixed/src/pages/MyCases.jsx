import { useEffect, useMemo, useState } from 'react';
import { FilePlus2, Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import PageHeading from '../components/PageHeading.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import { demoCases } from '../data/demoData.js';
import { caseService } from '../services/caseService.js';

const emptyForm = { title:'', client:'', type:'Civil litigation', court:'', nextHearing:'', status:'In progress', lawyer:'' };

export default function MyCases() {
  const [cases, setCases] = useState(demoCases);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    let active = true;
    caseService.getAll().then(({data}) => { if (active && Array.isArray(data)) setCases(data); }).catch(() => { if (active) setMessage('Showing sample cases until the cases API is connected.'); });
    return () => { active = false; };
  }, []);

  const filtered = useMemo(() => cases.filter(item => {
    const title = item.title ?? item.caseTitle ?? '';
    const id = item.id ?? item.caseNumber ?? '';
    const client = item.client ?? item.clientName ?? '';
    const matchesText = `${title} ${id} ${client}`.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
    return matchesText && matchesStatus;
  }), [cases, search, statusFilter]);

  function openCreate() { setEditingId(null); setForm(emptyForm); setModalOpen(true); }
  function openEdit(item) {
    setEditingId(item.id ?? item.caseId);
    setForm({title:item.title ?? item.caseTitle ?? '', client:item.client ?? item.clientName ?? '', type:item.type ?? item.caseType ?? 'Civil litigation', court:item.court ?? item.courtName ?? '', nextHearing:item.nextHearing ?? item.nextHearingDate ?? '', status:item.status ?? 'In progress', lawyer:item.lawyer ?? item.lawyerName ?? ''});
    setModalOpen(true);
  }
  async function handleSubmit(event) {
    event.preventDefault(); setSaving(true); setMessage('');
    const payload = {...form};
    try {
      if (editingId) {
        const response = await caseService.update(editingId, payload);
        const updated = response.data ?? {...payload, id:editingId};
        setCases(old => old.map(item => (item.id ?? item.caseId) === editingId ? {...item,...updated} : item));
      } else {
        const response = await caseService.create(payload);
        const created = response.data ?? {...payload, id:`LOCAL-${Date.now()}`};
        setCases(old => [created,...old]);
      }
      setModalOpen(false);
    } catch (error) {
      // Keep the interface usable while the API is under development.
      if (editingId) setCases(old => old.map(item => (item.id ?? item.caseId) === editingId ? {...item,...payload} : item));
      else setCases(old => [{...payload,id:`LOCAL-${Date.now()}`},...old]);
      setModalOpen(false);
      setMessage('Saved in this preview only. The backend did not confirm the change.');
    } finally { setSaving(false); }
  }
  async function handleDelete(item) {
    const id = item.id ?? item.caseId;
    if (!window.confirm(`Delete ${item.title ?? item.caseTitle ?? 'this case'}?`)) return;
    try { await caseService.remove(id); setCases(old => old.filter(row => (row.id ?? row.caseId) !== id)); }
    catch { setMessage('The delete request could not be confirmed by the backend. The case was not removed.'); }
  }

  return (
    <div>
      <PageHeading eyebrow="Case management" title="My cases" description="Create, review and keep track of the matters assigned to your legal team." action={<button onClick={openCreate} className="inline-flex items-center gap-2 rounded-xl bg-emerald-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-900"><Plus size={16}/> Add new case</button>} />
      {message && <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">{message}</div>}
      <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 sm:flex-row sm:items-center"><label className="relative flex-1"><Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by case name, number or client..." className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-3 text-sm outline-none transition focus:border-emerald-400 focus:bg-white"/></label><select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)} className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-600 outline-none focus:border-emerald-400"><option>All</option><option>In progress</option><option>Hearing scheduled</option><option>Documents pending</option><option>Closed</option></select><span className="text-xs text-slate-400">{filtered.length} results</span></div>

      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white"><div className="overflow-x-auto"><table className="w-full min-w-[850px] text-left"><thead className="bg-slate-50/80"><tr className="text-[10px] uppercase tracking-wider text-slate-400"><th className="px-5 py-4 font-semibold">Case details</th><th className="px-4 py-4 font-semibold">Client</th><th className="px-4 py-4 font-semibold">Case type</th><th className="px-4 py-4 font-semibold">Next hearing</th><th className="px-4 py-4 font-semibold">Status</th><th className="px-5 py-4 text-right font-semibold">Actions</th></tr></thead><tbody>{filtered.map((item,index)=><tr key={item.id ?? item.caseId ?? index} className="border-t border-slate-100 hover:bg-slate-50/60"><td className="px-5 py-4"><p className="text-sm font-semibold text-slate-800">{item.title ?? item.caseTitle ?? 'Untitled case'}</p><p className="mt-1 text-[11px] text-slate-400">{item.id ?? item.caseNumber ?? '—'} · {item.court ?? 'Court not set'}</p></td><td className="px-4 py-4 text-xs text-slate-600">{item.client ?? item.clientName ?? '—'}</td><td className="px-4 py-4 text-xs text-slate-600">{item.type ?? item.caseType ?? '—'}</td><td className="px-4 py-4 text-xs text-slate-600">{item.nextHearing ?? item.nextHearingDate ?? '—'}</td><td className="px-4 py-4"><StatusBadge status={item.status ?? 'In progress'}/></td><td className="px-5 py-4"><div className="flex justify-end gap-1"><button onClick={()=>openEdit(item)} className="rounded-lg p-2 text-slate-500 hover:bg-emerald-50 hover:text-emerald-800" aria-label="Edit case"><Pencil size={15}/></button><button onClick={()=>handleDelete(item)} className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-700" aria-label="Delete case"><Trash2 size={15}/></button></div></td></tr>)}</tbody></table>{filtered.length===0&&<div className="px-5 py-14 text-center"><FilePlus2 size={26} className="mx-auto text-slate-300"/><p className="mt-3 text-sm font-semibold text-slate-700">No cases found</p><p className="mt-1 text-xs text-slate-400">Try a different search or create a new case.</p></div>}</div></div>

      {modalOpen && <div className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/45 p-4" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setModalOpen(false);}}><section role="dialog" aria-modal="true" aria-labelledby="case-modal-title" className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-7"><div className="mb-6 flex items-start justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-emerald-700">Case details</p><h2 id="case-modal-title" className="mt-1 text-xl font-bold text-slate-900">{editingId?'Edit case':'Add new case'}</h2></div><button onClick={()=>setModalOpen(false)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100" aria-label="Close"><X size={19}/></button></div><form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2"><label className="sm:col-span-2"><span className="mb-1.5 block text-xs font-semibold text-slate-600">Case title *</span><input required value={form.title} onChange={e=>setForm({...form,title:e.target.value})} className="form-field" placeholder="e.g. Sharma vs. Northstar Developers"/></label><label><span className="mb-1.5 block text-xs font-semibold text-slate-600">Client name *</span><input required value={form.client} onChange={e=>setForm({...form,client:e.target.value})} className="form-field" placeholder="Client name"/></label><label><span className="mb-1.5 block text-xs font-semibold text-slate-600">Case type</span><select value={form.type} onChange={e=>setForm({...form,type:e.target.value})} className="form-field"><option>Civil litigation</option><option>Property dispute</option><option>Family law</option><option>Criminal law</option><option>Commercial</option><option>Succession</option><option>Other</option></select></label><label><span className="mb-1.5 block text-xs font-semibold text-slate-600">Court</span><input value={form.court} onChange={e=>setForm({...form,court:e.target.value})} className="form-field" placeholder="Court name"/></label><label><span className="mb-1.5 block text-xs font-semibold text-slate-600">Next hearing</span><input type="date" value={form.nextHearing} onChange={e=>setForm({...form,nextHearing:e.target.value})} className="form-field"/></label><label><span className="mb-1.5 block text-xs font-semibold text-slate-600">Assigned lawyer</span><input value={form.lawyer} onChange={e=>setForm({...form,lawyer:e.target.value})} className="form-field" placeholder="Lawyer name"/></label><label><span className="mb-1.5 block text-xs font-semibold text-slate-600">Status</span><select value={form.status} onChange={e=>setForm({...form,status:e.target.value})} className="form-field"><option>In progress</option><option>Hearing scheduled</option><option>Documents pending</option><option>Closed</option></select></label><div className="mt-3 flex justify-end gap-2 border-t border-slate-100 pt-5 sm:col-span-2"><button type="button" onClick={()=>setModalOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">Cancel</button><button disabled={saving} className="rounded-xl bg-emerald-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-900 disabled:opacity-60">{saving?'Saving...':editingId?'Save changes':'Create case'}</button></div></form></section></div>}
    </div>
  );
}
