import { useState } from "react";
import { PageHeader, Section, Panel, Field, Input, Select, Textarea, Btn } from "@/components/site/ui";
import { hearingNotes, cases } from "@/data/mock";

export default function HearingNotes() {
  const [notes, setNotes] = useState(hearingNotes);
  const add = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    setNotes([{ id: Date.now(), caseId: String(f.get("caseId")), date: String(f.get("date")), title: String(f.get("title")), note: String(f.get("note")) }, ...notes]);
    form.reset();
  };
  return (
    <>
      <PageHeader title="Hearing Notes" subtitle="Record what happened at every hearing." />
      <Section className="grid gap-6 md:grid-cols-3">
        <Panel className="h-fit"><h3 className="mb-4 font-semibold">Add note</h3><form onSubmit={add} className="space-y-3">
          <Field label="Case"><Select name="caseId">{cases.map((c) => <option key={c.id} value={c.id}>{c.id} – {c.title}</option>)}</Select></Field>
          <Field label="Date"><Input name="date" type="date" required /></Field>
          <Field label="Title"><Input name="title" required /></Field>
          <Field label="Notes"><Textarea name="note" rows={4} required /></Field>
          <Btn type="submit" className="w-full">Save Note</Btn></form></Panel>
        <div className="space-y-4 md:col-span-2">{notes.map((n) => <Panel key={n.id}><div className="flex justify-between text-xs text-muted-foreground"><span>{n.caseId}</span><span>{n.date}</span></div><h4 className="mt-1 font-semibold">{n.title}</h4><p className="mt-1 text-sm text-muted-foreground">{n.note}</p></Panel>)}</div>
      </Section>
    </>
  );
}
