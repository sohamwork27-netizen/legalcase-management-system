import {
  IconCalendarEvent,
  IconChevronLeft,
  IconChevronRight,
  IconGavel,
  IconVideo,
} from "@tabler/icons-react";
import { useMemo, useState } from "react";
import { Link } from "react-router";

import { PageHeader, Section, Panel, Badge, Btn } from "@/components/site/ui";
import { appointments as initial } from "@/data/mock";

const client = "Meera Sharma";
const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function Appointments() {
  const [list, setList] = useState(
    initial.filter((item) => item.client === client),
  );
  const [month, setMonth] = useState(() => new Date(2026, 11, 1));
  const [selectedDay, setSelectedDay] = useState(18);

  const daysInMonth = new Date(
    month.getFullYear(),
    month.getMonth() + 1,
    0,
  ).getDate();
  const startDay = new Date(month.getFullYear(), month.getMonth(), 1).getDay();
  const isMockScheduleMonth =
    month.getFullYear() === 2026 && month.getMonth() === 11;
  const selectedAppointments = useMemo(() => {
    if (!isMockScheduleMonth) return [];
    return list.filter(
      (item) => Number.parseInt(item.date, 10) === selectedDay,
    );
  }, [isMockScheduleMonth, list, selectedDay]);
  const monthLabel = new Intl.DateTimeFormat("en", {
    month: "long",
    year: "numeric",
  }).format(month);

  const changeMonth = (amount: number) => {
    setMonth(
      (current) =>
        new Date(current.getFullYear(), current.getMonth() + amount, 1),
    );
    setSelectedDay(1);
  };

  return (
    <>
      <PageHeader
        title="Hearings & Appointments"
        subtitle="View your case hearings, consultations and legal events."
      >
        <Btn to="/lawyers">
          <IconCalendarEvent size={16} />
          Book an appointment
        </Btn>
      </PageHeader>
      <Section>
        <div className="grid gap-4 lg:grid-cols-[1fr_0.95fr]">
          <Panel className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-primary">
                {monthLabel}
              </h2>
              <div className="flex gap-1">
                <button
                  type="button"
                  aria-label="Previous month"
                  onClick={() => changeMonth(-1)}
                  className="rounded-lg border border-border p-1.5 text-muted-foreground hover:bg-secondary"
                >
                  <IconChevronLeft size={15} />
                </button>
                <button
                  type="button"
                  aria-label="Next month"
                  onClick={() => changeMonth(1)}
                  className="rounded-lg border border-border p-1.5 text-muted-foreground hover:bg-secondary"
                >
                  <IconChevronRight size={15} />
                </button>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-7 gap-y-1 text-center">
              {weekdays.map((day) => (
                <span
                  key={day}
                  className="py-2 text-[10px] font-medium text-muted-foreground"
                >
                  {day}
                </span>
              ))}
              {Array.from({ length: startDay }, (_, index) => (
                <span key={`empty-${index}`} />
              ))}
              {Array.from({ length: daysInMonth }, (_, index) => index + 1).map(
                (day) => {
                  const hasEvent =
                    isMockScheduleMonth &&
                    list.some((item) => Number.parseInt(item.date, 10) === day);
                  return (
                    <button
                      key={day}
                      type="button"
                      aria-label={`${monthLabel} ${day}${hasEvent ? ", events scheduled" : ""}`}
                      aria-pressed={selectedDay === day}
                      onClick={() => setSelectedDay(day)}
                      className={`relative mx-auto grid h-9 w-9 place-items-center rounded-full text-xs transition-colors ${selectedDay === day ? "bg-[#315e49] font-semibold text-white" : "text-[#394b40] hover:bg-[#edf3ef]"}`}
                    >
                      {day}
                      {hasEvent && (
                        <span
                          className={`absolute bottom-1 h-1 w-1 rounded-full ${selectedDay === day ? "bg-white" : "bg-[#4b8a62]"}`}
                        />
                      )}
                    </button>
                  );
                },
              )}
            </div>
          </Panel>

          <Panel className="p-4 sm:p-5">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h2 className="text-sm font-semibold text-primary">
                {selectedDay}{" "}
                {new Intl.DateTimeFormat("en", {
                  month: "long",
                  year: "numeric",
                }).format(month)}
              </h2>
              <span className="text-[10px] text-muted-foreground">
                {selectedAppointments.length}{" "}
                {selectedAppointments.length === 1 ? "event" : "events"}
              </span>
            </div>
            {selectedAppointments.length ? (
              <div className="divide-y divide-border">
                {selectedAppointments.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 py-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#edf4ef] text-[#49775a]">
                      {item.type === "Video" ? (
                        <IconVideo size={18} />
                      ) : (
                        <IconGavel size={18} />
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-primary">
                        {item.status === "Completed"
                          ? "Consultation"
                          : "Appointment"}{" "}
                        · {item.lawyer}
                      </p>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        {item.type} · {item.time}
                      </p>
                    </div>
                    <Badge>{item.status}</Badge>
                    {item.status !== "Completed" && (
                      <button
                        type="button"
                        onClick={() =>
                          setList((current) =>
                            current.filter((entry) => entry.id !== item.id),
                          )
                        }
                        className="text-[10px] font-medium text-muted-foreground hover:text-destructive"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-10 text-center">
                <IconCalendarEvent
                  size={26}
                  className="mx-auto text-[#8ba696]"
                />
                <p className="mt-2 text-xs text-muted-foreground">
                  No events scheduled for this day.
                </p>
                <Link
                  to="/lawyers"
                  className="mt-3 inline-block text-xs font-semibold text-action hover:underline"
                >
                  Find a lawyer
                </Link>
              </div>
            )}
          </Panel>
        </div>
      </Section>
    </>
  );
}
