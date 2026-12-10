import { PageHeader, Section, Panel, Btn } from "@/components/site/ui";

const steps = [
  ["Search", "Browse verified lawyers by practice area, city and rating."],
  ["Book", "Pick a time and consultation type that suits you."],
  ["Manage", "Track your case, hearings and notes from your dashboard."],
];

export default function How() {
  return (
    <>
      <PageHeader title="How It Works" subtitle="Three simple steps." />
      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          {steps.map(([t, d], i) => (
            <Panel key={t}><div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent font-bold text-accent-foreground">{i + 1}</div><h3 className="mt-3 font-semibold">{t}</h3><p className="mt-1 text-sm text-muted-foreground">{d}</p></Panel>
          ))}
        </div>
        <div className="mt-8"><Btn to="/lawyers">Get started</Btn></div>
      </Section>
    </>
  );
}
