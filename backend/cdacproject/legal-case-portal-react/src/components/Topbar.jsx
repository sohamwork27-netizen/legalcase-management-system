import { Bell, Menu, Search, ChevronDown } from 'lucide-react';

export default function Topbar({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur md:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button onClick={onMenuClick} className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden" aria-label="Open navigation"><Menu size={21} /></button>
        <div className="hidden h-10 w-[min(34vw,360px)] items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 sm:flex">
          <Search size={17} className="text-slate-400" />
          <input className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400" placeholder="Search cases, clients, documents..." />
          <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] text-slate-400">⌘ K</kbd>
        </div>
      </div>
      <div className="flex items-center gap-3 md:gap-5">
        <button className="relative rounded-xl p-2 text-slate-500 transition hover:bg-slate-100" aria-label="Notifications"><Bell size={19} /><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-rose-500 ring-2 ring-white" /></button>
        <div className="h-8 w-px bg-slate-200" />
        <button className="flex items-center gap-2 rounded-xl p-1.5 pr-2 hover:bg-slate-50">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-900">AK</span>
          <span className="hidden text-left sm:block"><span className="block text-xs font-semibold text-slate-800">Adv. A. Kulkarni</span><span className="block text-[10px] text-slate-400">Legal team</span></span>
          <ChevronDown size={15} className="hidden text-slate-400 sm:block" />
        </button>
      </div>
    </header>
  );
}
