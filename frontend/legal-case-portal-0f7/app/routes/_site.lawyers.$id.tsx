import {
  IconBriefcase,
  IconMapPin,
  IconCertificate,
  IconChevronLeft,
  IconCheck,
} from "@tabler/icons-react";
import { useState } from "react";
import { useParams } from "react-router";
import { Link } from "react-router";

import {
  PageHeader,
  Section,
  Panel,
  Avatar,
  Rating,
  Btn,
} from "@/components/site/ui";
import { lawyers } from "@/data/mock";

export default function LawyerProfile() {
  const { id } = useParams();
  const l = lawyers.find((x) => String(x.id) === id);
  const [tab, setTab] = useState("Overview");
  const tabs = ["Overview", "Experience", "Practice"];
  if (!l) return <Section>Lawyer not found.</Section>;

  return (
    <>
      <PageHeader title={l.name} subtitle={`${l.area} Law · ${l.city}`}>
        <Btn to={`/book/${l.id}`}>Book Appointment</Btn>
      </PageHeader>
      <Section>
        <Link
          to="/lawyers"
          className="mb-4 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary"
        >
          <IconChevronLeft size={14} />
          Back to search
        </Link>
        <Panel className="overflow-hidden p-0">
          <div className="flex flex-wrap items-center gap-4 border-b border-border bg-white p-5 md:p-7">
            <Avatar name={l.name} size={76} />
            <div className="min-w-[180px] flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-semibold text-primary">{l.name}</h2>
                <span
                  aria-label="Verified profile"
                  title="Verified profile"
                  className="grid h-5 w-5 place-items-center rounded-full bg-[#e6f2e9] text-[#3c8059]"
                >
                  <IconCheck size={13} />
                </span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {l.area} lawyer · {l.exp} years experience
              </p>
              <div className="mt-2 flex items-center gap-3">
                <Rating v={l.rating} />
                <span className="text-[10px] text-muted-foreground">
                  {l.cases} cases handled
                </span>
              </div>
            </div>
            <div className="flex w-full gap-2 sm:w-auto">
              <Btn to={`/book/${l.id}`} className="flex-1 sm:flex-none">
                Book Appointment
              </Btn>
            </div>
          </div>

          <div
            className="flex gap-1 overflow-x-auto border-b border-border px-4 pt-2"
            role="tablist"
            aria-label="Lawyer profile"
          >
            {tabs.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={tab === item}
                onClick={() => setTab(item)}
                className={`shrink-0 rounded-t-lg px-4 py-2.5 text-xs font-semibold ${tab === item ? "border-b-2 border-action text-primary" : "text-muted-foreground hover:text-primary"}`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="grid gap-4 p-4 md:grid-cols-[1.4fr_0.8fr] md:p-6">
            <div className="rounded-xl border border-border bg-white p-5">
              {tab === "Overview" && (
                <>
                  <h3 className="text-sm font-semibold text-primary">About</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {l.bio}
                  </p>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <Info
                      icon={<IconMapPin size={16} />}
                      label="Location"
                      value={l.city}
                    />
                    <Info
                      icon={<IconBriefcase size={16} />}
                      label="Experience"
                      value={`${l.exp} years`}
                    />
                  </div>
                </>
              )}
              {tab === "Experience" && (
                <>
                  <h3 className="text-sm font-semibold text-primary">
                    Professional experience
                  </h3>
                  <div className="mt-4 flex items-start gap-3 rounded-xl bg-[#f3f7f4] p-4">
                    <IconCertificate size={18} className="mt-0.5 text-action" />
                    <div>
                      <p className="text-sm font-semibold text-primary">
                        {l.exp} years in practice
                      </p>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">
                        {l.cases} cases handled in {l.area.toLowerCase()} law.
                      </p>
                    </div>
                  </div>
                </>
              )}
              {tab === "Practice" && (
                <>
                  <h3 className="text-sm font-semibold text-primary">
                    Areas of expertise
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#edf4ef] px-3 py-1.5 text-xs font-medium text-[#42684f]">
                      {l.area} Law
                    </span>
                  </div>
                  <p className="mt-4 text-sm text-muted-foreground">
                    Based in {l.city}, serving clients in {l.area.toLowerCase()}{" "}
                    matters.
                  </p>
                </>
              )}
            </div>
            <Panel className="h-fit">
              <h3 className="text-sm font-semibold text-primary">
                Consultation
              </h3>
              <p className="mt-3 text-2xl font-semibold text-primary">
                ₹{l.fee.toLocaleString("en-IN")}
                <span className="ml-1 text-xs font-normal text-muted-foreground">
                  / session
                </span>
              </p>
              <div className="mt-4 space-y-3 border-t border-border pt-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <IconMapPin size={14} className="text-action" />
                  {l.city}
                </div>
                <div className="flex items-center gap-2">
                  <IconBriefcase size={14} className="text-action" />
                  {l.exp} years experience
                </div>
              </div>
              <Btn to={`/book/${l.id}`} className="mt-5 w-full">
                Book Appointment
              </Btn>
            </Panel>
          </div>
        </Panel>
      </Section>
    </>
  );
}

function Info({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2 rounded-lg bg-[#f3f7f4] p-3 text-xs">
      <span className="text-action">{icon}</span>
      <span className="text-muted-foreground">{label}:</span>
      <span className="font-medium text-primary">{value}</span>
    </div>
  );
}
