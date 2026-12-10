export default function StatusBadge({ status }) {
  const styles = {
    'Hearing scheduled': 'bg-sky-50 text-sky-700 ring-sky-600/10',
    'In progress': 'bg-emerald-50 text-emerald-700 ring-emerald-600/10',
    'Documents pending': 'bg-amber-50 text-amber-700 ring-amber-600/10',
    'Closed': 'bg-slate-100 text-slate-600 ring-slate-500/10',
    'Upcoming': 'bg-sky-50 text-sky-700 ring-sky-600/10',
    'Paid': 'bg-emerald-50 text-emerald-700 ring-emerald-600/10',
    'Due': 'bg-amber-50 text-amber-700 ring-amber-600/10',
    'Overdue': 'bg-rose-50 text-rose-700 ring-rose-600/10',
  };
  return <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${styles[status] || 'bg-slate-100 text-slate-600 ring-slate-500/10'}`}>{status}</span>;
}
