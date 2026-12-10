import { IconScale, IconMenu2, IconX } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";

import { Btn } from "./ui";

export type SiteAccountRole = "client" | "lawyer";
export type SiteLayoutOutletContext = {
  completeLogin: (role: SiteAccountRole) => void;
};

const demoRoleStorageKey = "lawflow-demo-role";

const links = [
  { to: "/dashboard", label: "Home" },
  { to: "/cases", label: "My Cases" },
  { to: "/hearing-notes", label: "Hearing Notes" },
  { to: "/appointments", label: "Calendar" },
  { to: "/lawyers", label: "Find a Lawyer" },
];

const foot = "block opacity-70 hover:opacity-100";

export default function SiteLayout() {
  const [open, setOpen] = useState(false);
  const [signedInRole, setSignedInRole] = useState<SiteAccountRole | null>(
    null,
  );
  const location = useLocation();
  const isAppView = ["/dashboard", "/lawyer-dashboard", "/admin"].includes(
    location.pathname,
  );
  const isLoginView = location.pathname === "/login";
  const hideSiteChrome = isAppView || isLoginView;

  useEffect(() => {
    const storedRole = window.sessionStorage.getItem(demoRoleStorageKey);
    if (storedRole === "client" || storedRole === "lawyer") {
      setSignedInRole(storedRole);
    }
  }, []);

  const completeLogin = (role: SiteAccountRole) => {
    window.sessionStorage.setItem(demoRoleStorageKey, role);
    setSignedInRole(role);
  };

  const signOut = () => {
    window.sessionStorage.removeItem(demoRoleStorageKey);
    setSignedInRole(null);
  };

  return (
    <div className="site-shell flex min-h-full flex-col bg-background">
      {!hideSiteChrome && (
        <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
          <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-4 py-2">
            <Link
              to="/"
              className="flex shrink-0 items-center gap-2 text-lg font-bold text-primary"
            >
              <span className="rounded-lg bg-primary p-1.5 text-primary-foreground">
                <IconScale size={20} />
              </span>
              LawFlow
            </Link>
            <nav className="hidden items-center gap-5 lg:flex">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end
                  className={({ isActive }) =>
                    `whitespace-nowrap text-xs font-semibold ${isActive ? "text-action" : "text-muted-foreground hover:text-primary"} transition-colors duration-200`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </nav>
            {signedInRole ? (
              <div className="hidden shrink-0 items-center gap-3 md:flex">
                <span className="rounded-full bg-secondary px-3 py-2 text-xs font-medium text-primary">
                  Signed in · {signedInRole === "client" ? "Client" : "Lawyer"}
                </span>
                <button
                  type="button"
                  onClick={signOut}
                  className="text-xs font-medium text-muted-foreground hover:text-primary"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <div className="hidden shrink-0 items-center gap-2 md:flex">
                <Btn to="/login" variant="outline" className="h-9 px-4">
                  Login
                </Btn>
                <Btn to="/register" className="h-9 px-4">
                  Register
                </Btn>
              </div>
            )}
            <button
              className="rounded-lg border border-border p-2 text-primary transition-colors hover:bg-secondary lg:hidden"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <IconX size={19} /> : <IconMenu2 size={19} />}
            </button>
          </div>
          {open && (
            <div className="space-y-1 border-t border-border bg-background px-4 py-3 lg:hidden">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-2 text-sm font-medium ${isActive ? "bg-secondary text-primary" : "text-muted-foreground hover:bg-secondary hover:text-primary"}`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              {signedInRole ? (
                <button
                  type="button"
                  onClick={signOut}
                  className="w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-primary"
                >
                  Sign out
                </button>
              ) : (
                <div className="flex gap-2 pt-2">
                  <Btn to="/login" variant="outline">
                    Login
                  </Btn>
                  <Btn to="/register">Register</Btn>
                </div>
              )}
            </div>
          )}
        </header>
      )}
      <main className="flex-1">
        <Outlet context={{ completeLogin }} />
      </main>
      {!hideSiteChrome && (
        <footer className="bg-primary text-primary-foreground">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
            <div>
              <div className="flex items-center gap-2 font-bold">
                <IconScale /> LawFlow
              </div>
              <p className="mt-3 text-sm opacity-70">
                Connecting clients with verified lawyers and keeping every case
                in one place.
              </p>
            </div>
            <div className="space-y-2 text-sm">
              <div className="font-semibold">Platform</div>
              <Link className={foot} to="/lawyers">
                Find a Lawyer
              </Link>
              <Link className={foot} to="/cases">
                My Cases
              </Link>
              <Link className={foot} to="/lawyer-register">
                For Lawyers
              </Link>
            </div>
            <div className="space-y-2 text-sm">
              <div className="font-semibold">Company</div>
              <Link className={foot} to="/about">
                About Us
              </Link>
              <Link className={foot} to="/contact">
                Contact Us
              </Link>
            </div>
          </div>
          <div className="border-t border-white/10 py-4 text-center text-xs opacity-60">
            © 2026 Legal Case Portal. All rights reserved.
          </div>
        </footer>
      )}
    </div>
  );
}
