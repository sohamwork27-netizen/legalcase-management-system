import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[#f5f7f6] lg:flex">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="min-w-0 flex-1">
        <Topbar onMenuClick={() => setSidebarOpen(true)} />
        <main className="mx-auto w-full max-w-[1440px] px-4 py-7 md:px-8 md:py-9">
          <Outlet />
          <footer className="mt-12 border-t border-slate-200 py-5 text-center text-[11px] text-slate-400">© 2026 LexPortal · Online Legal Case Management</footer>
        </main>
      </div>
    </div>
  );
}
