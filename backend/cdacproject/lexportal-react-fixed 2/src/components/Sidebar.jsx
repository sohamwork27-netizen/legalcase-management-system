import { NavLink, Link } from 'react-router-dom';
import { Scale, LayoutDashboard, BriefcaseBusiness, CalendarDays, FileText, MessageSquare, ReceiptText, House, ShieldCheck, LogOut, X } from 'lucide-react';

const navItems = [
  { label: 'Home', to: '/home', icon: House },
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'My cases', to: '/my-cases', icon: BriefcaseBusiness },
  { label: 'Hearing notes', to: '/hearing-notes', icon: CalendarDays },
  { label: 'Invoices', to: '/invoices', icon: ReceiptText },
  { label: 'Messages', to: '/messages', icon: MessageSquare },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      <div className={`fixed inset-0 z-40 bg-slate-950/40 transition lg:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'}`} onClick={onClose} />
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-slate-200 bg-white px-5 py-6 transition-transform duration-200 lg:static lg:z-auto lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="mb-10 flex items-center justify-between">
          <Link to="/dashboard" className="flex items-center gap-3" onClick={onClose}>
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-950 text-white"><Scale size={22} /></span>
            <span><span className="block text-lg font-bold tracking-tight text-slate-900">LexPortal</span><span className="block text-[10px] font-semibold uppercase tracking-[0.19em] text-slate-400">Legal workspace</span></span>
          </Link>
          <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden" onClick={onClose} aria-label="Close navigation"><X size={19} /></button>
        </div>

        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Workspace</p>
        <nav className="space-y-1">
          {navItems.map(({ label, to, icon: Icon }) => (
            <NavLink key={to} to={to} onClick={onClose} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${isActive ? 'bg-emerald-50 text-emerald-900' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}>
              <Icon size={18} strokeWidth={1.8} />{label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-9">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Account</p>
          <NavLink to="/privacy" onClick={onClose} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${isActive ? 'bg-emerald-50 text-emerald-900' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}><ShieldCheck size={18} strokeWidth={1.8} />Privacy</NavLink>
          <NavLink to="/logout" onClick={onClose} className={({ isActive }) => `mt-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${isActive ? 'bg-rose-50 text-rose-700' : 'text-slate-600 hover:bg-rose-50 hover:text-rose-700'}`}><LogOut size={18} strokeWidth={1.8} />Sign out</NavLink>
        </div>

        <div className="mt-auto rounded-2xl bg-[#102f29] p-4 text-white">
          <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white/10"><Scale size={17} /></div>
          <p className="text-sm font-semibold">Need assistance?</p>
          <p className="mt-1 text-xs leading-5 text-emerald-100/70">Contact your legal team administrator for portal support.</p>
          <a href="mailto:support@example.com" className="mt-3 inline-flex text-xs font-semibold text-emerald-200 hover:text-white">Contact support ↗</a>
        </div>
      </aside>
    </>
  );
}
