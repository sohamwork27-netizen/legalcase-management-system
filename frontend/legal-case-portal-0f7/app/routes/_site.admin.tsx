import { useState } from "react";
import { IconUsers, IconScale, IconFolder, IconShieldCheck, IconLayoutDashboard, IconCalendarEvent } from "@tabler/icons-react";
import { Section, Panel, Stat, Badge, Btn } from "@/components/site/ui";
import { users as initial, cases, appointments } from "@/data/mock";

const tabs = [
  { key: "overview", label: "Overview", icon: IconLayoutDashboard },
  { key: "verify", label: "Verification queue", icon: IconShieldCheck },
  { key: "users", label: "All users", icon: IconUsers },
  { key: "cases", label: "Platform cases", icon: IconFolder },
] as const;

export default function Admin() {
  const [users, setUsers] = useState(initial);
  const [tab, setTab] = useState<(typeof tabs)[number]["key"]>("overview");
  const verify = (id: number) => setUsers(users.map((x) => (x.id === id ? { ...x, status: "Verified" } : x)));
  const pending = users.filter((u) => u.status.startsWith("Pending"));

  return (
    <>
      <div className="border-b bg-secondary">
        <Section className="py-8">
          <div className="text-xs font-semibold uppercase tracking-widest text-action">Administrator console</div>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-primary">Platform Admin</h1>
          <p className="mt-2 text-sm text-muted-foreground">Platform health, lawyer verification and user management.</p>
        </Section>
      </div>
      <Section className="grid gap-6 md:grid-cols-[220px_1fr]">
        <aside className="h-fit rounded-xl bg-gradient-to-b from-[hsl(234_52%_26%)] to-[hsl(234_45%_18%)] p-3 text-white shadow-sm">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = tab === t.key;
            return (
              <button key={t.key} onClick={() => setTab(t.key)} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors duration-200 ${active ? "bg-action text-action-foreground" : "text-white/75 hover:bg-white/10 hover:text-white"}`}>
                <Icon size={18} />{t.label}
                {t.key === "verify" && pending.length > 0 && <span className="ml-auto rounded-full bg-white px-2 text-xs font-semibold text-primary">{pending.length}</span>}
              </button>
            );
          })}
        </aside>

        <div className="min-w-0">
          {tab === "overview" && (
            <>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <Stat label="Registered clients" value={users.filter((u) => u.role === "Client").length} icon={<IconUsers />} />
                <Stat label="Verified lawyers" value={users.filter((u) => u.role === "Lawyer" && u.status === "Verified").length} icon={<IconScale />} />
                <Stat label="Active cases" value={cases.length} icon={<IconFolder />} />
                <Stat label="Appointments" value={appointments.length} icon={<IconCalendarEvent />} />
              </div>
              <Panel className="mt-6">
                <div className="flex items-center justify-between"><h3 className="font-semibold">Verification queue</h3><Btn variant="outline" onClick={() => setTab("verify")} className="h-8">Open queue</Btn></div>
                {pending.length ? pending.slice(0, 3).map((u) => <div key={u.id} className="flex items-center justify-between border-t py-3 text-sm"><span className="font-medium">{u.name}</span><Badge>{u.status}</Badge></div>) : <p className="mt-3 text-sm text-muted-foreground">No pending verifications.</p>}
              </Panel>
            </>
          )}

          {tab === "verify" && (
            <Panel>
              <h3 className="mb-3 font-semibold">Lawyers awaiting verification</h3>
              {pending.length ? pending.map((u) => (
                <div key={u.id} className="flex items-center justify-between gap-3 border-t py-3 text-sm">
                  <div><div className="font-medium">{u.name}</div><div className="text-muted-foreground">{u.role}</div></div>
                  <div className="flex items-center gap-3"><Badge>{u.status}</Badge><Btn onClick={() => verify(u.id)} className="h-8">Verify</Btn></div>
                </div>
              )) : <p className="text-sm text-muted-foreground">Queue is empty.</p>}
            </Panel>
          )}

          {tab === "users" && (
            <Panel className="overflow-x-auto p-0">
              <table className="w-full text-sm">
                <thead className="bg-secondary text-left text-muted-foreground"><tr>{["Name", "Role", "Status", ""].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr></thead>
                <tbody>{users.map((u) => (
                  <tr key={u.id} className="border-t">
                    <td className="px-4 py-3 font-medium">{u.name}</td><td className="px-4 py-3">{u.role}</td>
                    <td className="px-4 py-3"><Badge>{u.status}</Badge></td>
                    <td className="px-4 py-3 text-right">{u.status.startsWith("Pending") && <Btn onClick={() => verify(u.id)} className="h-8">Verify</Btn>}</td>
                  </tr>
                ))}</tbody>
              </table>
            </Panel>
          )}

          {tab === "cases" && (
            <Panel className="overflow-x-auto p-0">
              <table className="w-full text-sm">
                <thead className="bg-secondary text-left text-muted-foreground"><tr>{["ID", "Case", "Client", "Lawyer", "Status"].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr></thead>
                <tbody>{cases.map((c) => (
                  <tr key={c.id} className="border-t"><td className="px-4 py-3">{c.id}</td><td className="px-4 py-3 font-medium">{c.title}</td><td className="px-4 py-3">{c.client}</td><td className="px-4 py-3">{c.lawyer}</td><td className="px-4 py-3"><Badge>{c.status}</Badge></td></tr>
                ))}</tbody>
              </table>
            </Panel>
          )}
        </div>
      </Section>
    </>
  );
}
