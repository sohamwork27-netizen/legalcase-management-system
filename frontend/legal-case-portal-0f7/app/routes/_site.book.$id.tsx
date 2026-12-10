import {
  IconCalendarEvent,
  IconCircleCheck,
  IconClock,
  IconMapPin,
} from "@tabler/icons-react";
import { useState } from "react";
import { useParams } from "react-router";

import {
  PageHeader,
  Section,
  Panel,
  Field,
  Input,
  Select,
  Textarea,
  Btn,
  Avatar,
} from "@/components/site/ui";
import { lawyers } from "@/data/mock";

export default function Book() {
  const { id } = useParams();
  const l = lawyers.find((x) => String(x.id) === id) ?? lawyers[0]!;
  const [step, setStep] = useState(0);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [type, setType] = useState("Video");
  const [matter, setMatter] = useState("");
  const times = [
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
    "05:00 PM",
  ];

  return (
    <>
      <PageHeader
        title="Book Appointment"
        subtitle={`Schedule a consultation with ${l.name}.`}
      />
      <Section>
        <div className="mx-auto grid max-w-5xl items-start gap-4 lg:grid-cols-[1fr_290px]">
          <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-6">
            <ol
              aria-label="Booking steps"
              className="mb-6 grid grid-cols-3 gap-2"
            >
              {["Choose a time", "Confirm details", "Success"].map(
                (label, index) => (
                  <li
                    key={label}
                    className={`flex items-center gap-2 border-b-2 pb-2 text-[10px] font-medium ${index === step ? "border-action text-primary" : index < step ? "border-[#9cc8a9] text-[#49775a]" : "border-border text-muted-foreground"}`}
                  >
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-secondary text-[9px]">
                      {index + 1}
                    </span>
                    <span className="hidden sm:inline">{label}</span>
                  </li>
                ),
              )}
            </ol>

            {step === 0 && (
              <>
                <div className="grid gap-5 md:grid-cols-[1fr_190px]">
                  <div>
                    <Field label="Select date">
                      <Input
                        type="date"
                        value={date}
                        onChange={(event) => setDate(event.target.value)}
                      />
                    </Field>
                    <div className="mt-5">
                      <h2 className="mb-3 text-xs font-semibold text-primary">
                        Available time slots
                      </h2>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {times.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            aria-pressed={time === slot}
                            onClick={() => setTime(slot)}
                            className={`rounded-lg border px-2 py-2.5 text-xs font-medium transition-colors ${time === slot ? "border-[#315e49] bg-[#315e49] text-white" : "border-border text-primary hover:bg-secondary"}`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div>
                    <Field label="Consultation type">
                      <Select
                        value={type}
                        onChange={(event) => setType(event.target.value)}
                      >
                        <option value="Video">Video call</option>
                        <option value="Phone">Phone</option>
                        <option value="In Person">In person</option>
                      </Select>
                    </Field>
                    <div className="mt-4 rounded-xl bg-[#f3f7f4] p-3 text-xs">
                      <div className="font-semibold text-primary">Duration</div>
                      <div className="mt-1 text-muted-foreground">
                        30 minutes
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-6 flex justify-end border-t border-border pt-4">
                  <Btn disabled={!date || !time} onClick={() => setStep(1)}>
                    Continue
                  </Btn>
                </div>
              </>
            )}

            {step === 1 && (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  setStep(2);
                }}
              >
                <h2 className="text-base font-semibold text-primary">
                  Confirm your appointment
                </h2>
                <div className="mt-4 grid gap-3 rounded-xl bg-[#f3f7f4] p-4 text-xs sm:grid-cols-2">
                  <div>
                    <span className="text-muted-foreground">Date</span>
                    <p className="mt-1 font-semibold text-primary">{date}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Time</span>
                    <p className="mt-1 font-semibold text-primary">{time}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Consultation</span>
                    <p className="mt-1 font-semibold text-primary">{type}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Fee</span>
                    <p className="mt-1 font-semibold text-primary">
                      ₹{l.fee.toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
                <div className="mt-4">
                  <Field label="Describe your matter">
                    <Textarea
                      rows={3}
                      value={matter}
                      onChange={(event) => setMatter(event.target.value)}
                    />
                  </Field>
                </div>
                <div className="mt-6 flex justify-between border-t border-border pt-4">
                  <Btn variant="outline" onClick={() => setStep(0)}>
                    Back
                  </Btn>
                  <Btn type="submit">Confirm Appointment</Btn>
                </div>
              </form>
            )}

            {step === 2 && (
              <div className="py-8 text-center">
                <IconCircleCheck size={44} className="mx-auto text-[#4c9667]" />
                <h2 className="mt-3 text-xl font-semibold text-primary">
                  Appointment requested
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {l.name} · {date} at {time}
                </p>
                <Btn to="/appointments" className="mt-5">
                  View appointments
                </Btn>
              </div>
            )}
          </div>

          <Panel className="h-fit p-4">
            <div className="flex items-center gap-3">
              <Avatar name={l.name} size={48} />
              <div className="min-w-0">
                <h2 className="truncate text-sm font-semibold text-primary">
                  {l.name}
                </h2>
                <p className="text-[10px] text-muted-foreground">
                  {l.area} Law
                </p>
              </div>
            </div>
            <div className="mt-4 space-y-3 border-t border-border pt-4 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Consultation fee</span>
                <span className="font-semibold text-primary">
                  ₹{l.fee.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <IconMapPin size={14} />
                {l.city}
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <IconCalendarEvent size={14} />
                30-minute session
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <IconClock size={14} />
                Select a convenient time
              </div>
            </div>
          </Panel>
        </div>
      </Section>
    </>
  );
}
