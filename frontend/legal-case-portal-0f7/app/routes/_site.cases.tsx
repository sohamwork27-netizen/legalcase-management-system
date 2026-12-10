import {
  IconBriefcase,
  IconCalendarEvent,
  IconPlus,
  IconSearch,
} from "@tabler/icons-react";
import { useState } from "react";

import {
  PageHeader,
  Section,
  Panel,
  Badge,
  Field,
  Input,
  Select,
  Btn,
} from "@/components/site/ui";
import { cases as initial, lawyers } from "@/data/mock";

export default function Cases() {
  const [cases, setCases] = useState(
    initial.filter((c) => c.client === "Meera Sharma"),
  );
  const [show, setShow] = useState(false);
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const add = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setCases([
      {
        id: `LC-${1100 + cases.length}`,
        title: String(f.get("title")),
        type: "General",
        lawyer: String(f.get("lawyer")),
        client: "Meera Sharma",
        status: "Pending",
        next: "-",
        court: String(f.get("court") || "TBD"),
      },
      ...cases,
    ]);
    setShow(false);
    e.currentTarget.reset();
  };
  const list = cases.filter((c) => {
    const matchesStatus =
      filter === "All" ||
      c.status === (filter === "In Progress" ? "Active" : filter);
    const search = query.trim().toLowerCase();
    return (
      matchesStatus &&
      (!search ||
        `${c.id} ${c.title} ${c.lawyer}`.toLowerCase().includes(search))
    );
  });
  const filters = [
    ["All", cases.length],
    ["In Progress", cases.filter((item) => item.status === "Active").length],
    ["Pending", cases.filter((item) => item.status === "Pending").length],
    ["Closed", cases.filter((item) => item.status === "Closed").length],
  ] as const;

  return (
    <>
      <PageHeader
        title="My Cases"
        subtitle="Track and manage all your legal cases in one place."
      >
        <Btn onClick={() => setShow(!show)}>
          <IconPlus size={16} />
          {show ? "Cancel" : "New Case"}
        </Btn>
      </PageHeader>
      <Section className="space-y-5">
        {show && (
          <Panel className="mb-6">
            <form onSubmit={add} className="grid gap-4 sm:grid-cols-3">
              <Field label="Case title">
                <Input name="title" required />
              </Field>
              <Field label="Lawyer">
                <Select name="lawyer">
                  {lawyers.map((l) => (
                    <option key={l.id}>{l.name}</option>
                  ))}
                </Select>
              </Field>
              <Field label="Court">
                <Input name="court" />
              </Field>
              <div className="sm:col-span-3">
                <Btn type="submit">Create Case</Btn>
              </div>
            </form>
          </Panel>
        )}
        <label className="relative block">
          <IconSearch
            size={17}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by case ID, title or lawyer..."
            className="h-11 w-full rounded-xl border border-border bg-white pl-11 pr-4 text-sm outline-none transition focus:border-action focus:ring-2 focus:ring-action/15"
          />
        </label>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter cases"
        >
          {filters.map(([label, count]) => (
            <button
              key={label}
              type="button"
              aria-pressed={filter === label}
              onClick={() => setFilter(label)}
              className={`rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${filter === label ? "border-[#315e49] bg-[#315e49] text-white" : "border-border bg-white text-muted-foreground hover:bg-secondary"}`}
            >
              {label}{" "}
              <span
                className={
                  filter === label ? "text-white/75" : "text-muted-foreground"
                }
              >
                ({count})
              </span>
            </button>
          ))}
        </div>
        <div className="space-y-3">
          {list.map((item) => (
            <Panel
              key={item.id}
              className="flex flex-wrap items-center gap-4 p-4 md:p-5"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#edf4ef] text-[#4c765e]">
                <IconBriefcase size={19} />
              </span>
              <div className="min-w-[180px] flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-[10px] font-semibold text-[#6a7c70]">
                    {item.id}
                  </span>
                  <h2 className="text-sm font-semibold text-primary">
                    {item.title}
                  </h2>
                </div>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  Filed by {item.client} · Atty. {item.lawyer}
                </p>
              </div>
              <div className="flex min-w-[120px] items-center gap-2 text-[10px] text-muted-foreground">
                <IconCalendarEvent size={14} className="shrink-0 text-action" />
                {item.next === "-"
                  ? "No hearing scheduled"
                  : `Next: ${item.next}`}
              </div>
              <Badge>
                {item.status === "Active" ? "In Progress" : item.status}
              </Badge>
            </Panel>
          ))}
          {!list.length && (
            <Panel className="py-10 text-center text-sm text-muted-foreground">
              No cases match your search.
            </Panel>
          )}
        </div>
      </Section>
    </>
  );
}
