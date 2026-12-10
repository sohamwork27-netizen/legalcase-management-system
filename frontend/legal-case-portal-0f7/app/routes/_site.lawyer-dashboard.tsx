import { useState } from "react";
import { IconFolder, IconCalendarEvent, IconUsers, IconCircleCheck } from "@tabler/icons-react";
import { PageHeader, Section, Panel, Stat, Badge, Btn } from "@/components/site/ui";
import { cases, appointments } from "@/data/mock";

const initialRequests = [
  { id: 1, client: "Meera Sharma", date: "2026-12-15", time: "10:00 AM", type: "Video Call", matter: "Property dispute", status: "Pending" },
  { id: 2, client: "Rahul Verma", date: "2026-12-16", time: "02:00 PM", type: "In Person", matter: "Employment contract review", status: "Pending" },
  { id: 3, client: "Kavya Nair", date: "2026-12-18", time: "04:00 PM", type: "Phone", matter: "Divorce consultation", status: "Pending" },
];

export default function LawyerDashboard() {
  const mine = cases.filter((c) => c.lawyer === "Priya Sharma" || c.lawyer === "Ananya Iyer");
  const [requests, setRequests] = useState(initialRequests);
  const approve = (id: number) => setRequests((rs) => rs.map((r) => (r.id === id ? { ...r, status: "Approved" } : r)));
  return (
    <>
      <PageHeader title="Lawyer Dashboard" subtitle="Your caseload and consultations at a glance." />
      <Section>
        <div className="grid gap-4 sm:grid-cols-3">
          <Stat label="Open cases" value={mine.length} icon={<IconFolder />} />
          <Stat label="Appointments" value={appointments.length} icon={<IconCalendarEvent />} />
          <Stat label="Clients" value={2} icon={<IconUsers />} />
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Panel><h3 className="mb-3 font-semibold">Cases</h3>{mine.map((c) => <div key={c.id} className="flex items-center justify-between border-t py-3 text-sm"><div><div className="font-medium">{c.title}</div><div className="text-muted-foreground">{c.client} · next {c.next}</div></div><Badge>{c.status}</Badge></div>)}</Panel>
          <Panel>
            <h3 className="mb-3 font-semibold">Client requests</h3>
            {requests.map((r) => (
              <div key={r.id} className="border-t py-3 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <div><div className="font-medium">{r.client}</div><div className="text-muted-foreground">{r.date} · {r.time} · {r.type}</div><div className="text-muted-foreground">{r.matter}</div></div>
                  <Badge>{r.status}</Badge>
                </div>
                {r.status === "Pending" ? (
                  <Btn className="mt-3" onClick={() => approve(r.id)}>Approve request</Btn>
                ) : (
                  <div className="mt-3 flex items-center gap-1 text-emerald-600"><IconCircleCheck size={16} />Approved</div>
                )}
              </div>
            ))}
          </Panel>
        </div>
      </Section>
    </>
  );
}
