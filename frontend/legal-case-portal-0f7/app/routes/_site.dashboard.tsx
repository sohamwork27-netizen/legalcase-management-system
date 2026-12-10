import {
  IconBell,
  IconCalendarEvent,
  IconChevronRight,
  IconFileText,
  IconFolder,
  IconPlus,
  IconScale,
} from "@tabler/icons-react";
import { Link } from "react-router";

import { appointments, cases, hearingNotes } from "@/data/mock";

const client = "Meera Sharma";

const navigation = [
  { label: "Home", to: "/dashboard" },
  { label: "Cases", to: "/cases" },
  { label: "Lawyers", to: "/lawyers" },
  { label: "Hearing Notes", to: "/hearing-notes" },
  { label: "Calendar", to: "/appointments" },
];

export default function ClientDashboard() {
  const myCases = cases.filter((item) => item.client === client);
  const myAppointments = appointments.filter(
    (item) => item.client === client && item.status !== "Completed",
  );
  const upcomingHearings = myCases.filter(
    (item) => item.next !== "-" && item.status !== "Closed",
  );
  const activeCases = myCases.filter((item) => item.status === "Active").length;
  const progress = myCases.length
    ? Math.round((activeCases / myCases.length) * 100)
    : 0;
  const activities = [
    ...upcomingHearings.map((item) => ({
      title: `Hearing · ${item.id}`,
      detail: item.title,
      date: item.next,
      time: item.court,
      to: "/cases",
      icon: <IconScale size={17} />,
    })),
    ...myAppointments.map((item) => ({
      title: `Consultation · ${item.lawyer}`,
      detail: item.type,
      date: item.date,
      time: item.time,
      to: "/appointments",
      icon: <IconCalendarEvent size={17} />,
    })),
  ].slice(0, 3);

  const stats = [
    {
      label: "My Cases",
      value: myCases.length,
      note: "View all cases",
      to: "/cases",
      icon: <IconFolder size={17} />,
    },
    {
      label: "Upcoming Hearings",
      value: upcomingHearings.length,
      note: "Next: " + (upcomingHearings[0]?.next ?? "None"),
      to: "/cases",
      icon: <IconScale size={17} />,
    },
    {
      label: "Appointments",
      value: myAppointments.length,
      note: "Upcoming consultations",
      to: "/appointments",
      icon: <IconCalendarEvent size={17} />,
    },
    {
      label: "Hearing Notes",
      value: hearingNotes.length,
      note: "Review case notes",
      to: "/hearing-notes",
      icon: <IconFileText size={17} />,
    },
  ];

  return (
    <div className="min-h-full bg-[#f2f6f3] px-3 py-3 sm:px-5 sm:py-5">
      <div className="mx-auto max-w-[1180px]">
        <section className="relative overflow-hidden rounded-3xl border border-[#dce8df] bg-[#e7f0eb] px-5 pb-6 pt-4 sm:px-8 sm:pb-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-56 h-[420px] w-[420px] rounded-full border-[34px] border-[#203b31]/90"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-5 top-16 h-[240px] w-[240px] rounded-full border-[22px] border-white/75 shadow-[0_0_0_12px_rgba(32,54,47,0.10)]"
          />
          <nav className="relative z-10 flex min-h-10 items-center gap-5">
            <Link
              to="/"
              className="flex shrink-0 items-center gap-2 text-sm font-bold text-[#1d3028]"
            >
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#203b31] text-white">
                <IconScale size={16} />
              </span>
              LawFlow
            </Link>
            <div className="ml-auto hidden items-center gap-5 text-[11px] font-semibold text-[#3d5147] md:flex">
              {navigation.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={item.to === "/dashboard" ? "page" : undefined}
                  className={`whitespace-nowrap rounded-md px-2 py-1.5 transition-colors hover:bg-white/70 ${item.to === "/dashboard" ? "bg-[#315e49] text-white hover:bg-[#315e49]" : ""}`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="ml-auto flex items-center gap-2 md:ml-0">
              <Link
                to="/cases"
                aria-label="Create a case"
                title="Create a case"
                className="grid h-8 w-8 place-items-center rounded-full border border-[#d4dfd8] bg-white/80 text-[#294336] hover:bg-white"
              >
                <IconPlus size={15} />
              </Link>
              <Link
                to="/appointments"
                aria-label="View appointments"
                title="View appointments"
                className="grid h-8 w-8 place-items-center rounded-full border border-[#d4dfd8] bg-white/80 text-[#294336] hover:bg-white"
              >
                <IconBell size={15} />
              </Link>
              <span
                className="grid h-8 w-8 place-items-center rounded-full bg-[#203b31] text-[10px] font-semibold text-white"
                aria-label={`${client}, client`}
              >
                MS
              </span>
            </div>
          </nav>
          <nav
            aria-label="Dashboard navigation"
            className="relative z-10 mt-3 flex gap-2 overflow-x-auto pb-2 text-[10px] font-semibold text-[#3d5147] md:hidden"
          >
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`shrink-0 rounded-md px-2.5 py-1.5 ${item.to === "/dashboard" ? "bg-[#315e49] text-white" : "bg-white/70"}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="relative z-10 mt-9 max-w-md sm:mt-12">
            <h1 className="text-[34px] font-medium leading-[1.05] tracking-[-0.05em] text-[#17231d] sm:text-[44px]">
              Welcome back,
              <br />
              {client.split(" ")[0]}
            </h1>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#52665a]">
              Manage your cases, appointments and legal documents in one place.
            </p>
          </div>
        </section>

        <section
          aria-label="Your legal overview"
          className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <Link
              key={stat.label}
              to={stat.to}
              className="rounded-2xl border border-[#e0e9e3] bg-white p-4 shadow-[0_5px_16px_rgba(31,53,43,0.04)] transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <span className="flex items-center justify-between text-[11px] font-semibold text-[#54665c]">
                {stat.label}
                <span className="text-[#4d8063]">{stat.icon}</span>
              </span>
              <span className="mt-2 block text-[26px] font-semibold leading-none text-[#1e3328]">
                {stat.value}
              </span>
              <span className="mt-2 block truncate text-[9px] text-[#7b8980]">
                {stat.note}
              </span>
            </Link>
          ))}
        </section>

        <section className="mt-3 grid gap-3 lg:grid-cols-[0.9fr_1.1fr]">
          <article className="rounded-2xl border border-[#e0e9e3] bg-white p-5 shadow-[0_5px_16px_rgba(31,53,43,0.04)]">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#25392e]">
                Case Progress
              </h2>
              <Link
                to="/cases"
                aria-label="View cases"
                className="rounded-full p-1 text-[#547260] hover:bg-[#edf3ef]"
              >
                <IconChevronRight size={16} />
              </Link>
            </div>
            <div className="mt-5 flex items-center gap-5">
              <div
                className="grid h-24 w-24 shrink-0 place-items-center rounded-full"
                style={{
                  background: `conic-gradient(#4b9670 ${progress}%, #e8efea ${progress}% 100%)`,
                }}
              >
                <div className="grid h-[72px] w-[72px] place-items-center rounded-full bg-white text-lg font-semibold text-[#263e30]">
                  {progress}%
                </div>
              </div>
              <div className="min-w-0 flex-1 space-y-3">
                {[
                  ["Active", activeCases, "bg-[#4b9670]"],
                  [
                    "Pending",
                    myCases.filter((item) => item.status === "Pending").length,
                    "bg-[#d6a64f]",
                  ],
                  [
                    "Closed",
                    myCases.filter((item) => item.status === "Closed").length,
                    "bg-[#a7b5ac]",
                  ],
                ].map(([label, count, color]) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 text-[11px]"
                  >
                    <span className={`h-2 w-2 rounded-full ${color}`} />
                    <span className="flex-1 text-[#64746a]">{label}</span>
                    <span className="font-semibold text-[#2d3e33]">
                      {count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </article>

          <article className="rounded-2xl border border-[#e0e9e3] bg-white p-5 shadow-[0_5px_16px_rgba(31,53,43,0.04)]">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#25392e]">
                Upcoming Activities
              </h2>
              <Link
                to="/appointments"
                className="text-[10px] font-semibold text-[#4c765e] hover:underline"
              >
                View calendar
              </Link>
            </div>
            <div className="mt-3 divide-y divide-[#edf1ee]">
              {activities.length ? (
                activities.map((activity) => (
                  <Link
                    key={`${activity.title}-${activity.date}`}
                    to={activity.to}
                    className="flex items-center gap-3 py-3 first:pt-1 last:pb-0 hover:bg-[#fbfcfb]"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#edf4ef] text-[#4a7b5c]">
                      {activity.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[11px] font-semibold text-[#2b3c31]">
                        {activity.title}
                      </span>
                      <span className="mt-0.5 block truncate text-[9px] text-[#77847b]">
                        {activity.detail} · {activity.time}
                      </span>
                    </span>
                    <span className="shrink-0 text-right text-[9px] text-[#6e7c72]">
                      {activity.date}
                      <IconChevronRight size={13} className="ml-1 inline" />
                    </span>
                  </Link>
                ))
              ) : (
                <p className="py-6 text-sm text-muted-foreground">
                  No upcoming activities.
                </p>
              )}
            </div>
          </article>
        </section>
      </div>
    </div>
  );
}
