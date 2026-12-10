import { Link } from "react-router";
import { IconSearch, IconGavel, IconCalendarEvent, IconShieldCheck, IconFolder, IconUsers } from "@tabler/icons-react";
import { Btn, Section, Panel, Avatar, Rating } from "@/components/site/ui";
import { lawyers, practiceAreas } from "@/data/mock";

export function meta() { return [{ title: "Legal Case Portal" }]; }

const features = [
  [IconShieldCheck, "Verified lawyers", "Every lawyer is vetted by our admin team before joining."],
  [IconFolder, "Case management", "Track status, hearings and notes for each case."],
  [IconCalendarEvent, "Easy appointments", "Book video, phone or in-person consultations."],
  [IconGavel, "Hearing notes", "Never lose track of what happened in court."],
  [IconUsers, "Client & lawyer tools", "Dedicated dashboards for every role."],
  [IconSearch, "Smart search", "Filter by specialisation, city and rating."],
] as const;

export default function Home() {
  return (
    <>
      <div className="border-b bg-secondary">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-2">
          <div>
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">Verified lawyers. Transparent cases.</span>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight md:text-5xl">Find the right lawyer and manage your case in one place</h1>
            <p className="mt-4 text-lg text-muted-foreground">Book consultations, track hearings and keep every document and note organised.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn to="/lawyers"><IconSearch size={18} />Find a Lawyer</Btn>
              <Btn to="/register" variant="outline">Create Account</Btn>
            </div>
          </div>
          <div className="space-y-3">
            {lawyers.slice(0, 3).map((l) => (
              <div key={l.id} className="flex items-center gap-4 rounded-xl border bg-card p-4 shadow-sm">
                <Avatar name={l.name} />
                <div className="flex-1"><div className="font-semibold text-primary">{l.name}</div><div className="text-sm text-muted-foreground">{l.area} · {l.city}</div></div>
                <Rating v={l.rating} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <Section>
        <h2 className="text-2xl font-bold text-primary">Practice areas</h2>
        <div className="mt-5 flex flex-wrap gap-3">
          {practiceAreas.map((a) => <Link key={a} to={`/lawyers?area=${encodeURIComponent(a)}`} className="rounded-full border bg-card px-4 py-2 text-sm font-medium shadow-sm transition-colors duration-200 hover:border-action hover:text-action">{a}</Link>)}
        </div>
      </Section>
      <Section className="pt-0">
        <h2 className="text-2xl font-bold text-primary">Everything you need</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {features.map(([I, t, d]) => (
            <Panel key={t}><I className="text-action" size={28} /><h3 className="mt-3 font-semibold">{t}</h3><p className="mt-1 text-sm text-muted-foreground">{d}</p></Panel>
          ))}
        </div>
      </Section>
    </>
  );
}
