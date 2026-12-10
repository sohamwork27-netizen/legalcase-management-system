import { IconSearch, IconMapPin, IconBriefcase } from "@tabler/icons-react";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";

import {
  PageHeader,
  Section,
  Avatar,
  Rating,
  Btn,
  Select,
  Panel,
} from "@/components/site/ui";
import { lawyers, practiceAreas } from "@/data/mock";

const cities = [...new Set(lawyers.map((l) => l.city))];

export default function FindLawyer() {
  const [sp] = useSearchParams();
  const [q, setQ] = useState("");
  const [area, setArea] = useState(sp.get("area") ?? "");
  const [city, setCity] = useState("");
  const [sort, setSort] = useState("rating");

  const list = useMemo(() => {
    const filtered = lawyers.filter(
      (l) =>
        (!area || l.area === area) &&
        (!city || l.city === city) &&
        `${l.name} ${l.area} ${l.city}`
          .toLowerCase()
          .includes(q.trim().toLowerCase()),
    );
    return filtered.sort((a, b) =>
      sort === "fee" ? a.fee - b.fee : b.rating - a.rating,
    );
  }, [area, city, q, sort]);

  return (
    <>
      <PageHeader
        title="Find a Lawyer"
        subtitle="Search, filter and connect with legal professionals."
      />
      <Section className="space-y-5">
        <div className="relative">
          <IconSearch
            size={18}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name, specialization or city..."
            aria-label="Search lawyers"
            className="h-11 w-full rounded-xl border border-border bg-white pl-11 pr-4 text-sm shadow-sm outline-none transition-colors duration-200 focus:border-action focus:ring-2 focus:ring-action/20"
          />
        </div>

        <div className="grid items-start gap-5 md:grid-cols-[220px_1fr]">
          <Panel className="p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-primary">Filters</h2>
              <button
                type="button"
                onClick={() => {
                  setArea("");
                  setCity("");
                }}
                className="text-[10px] font-medium text-action hover:underline"
              >
                Clear all
              </button>
            </div>
            <fieldset className="mt-4">
              <legend className="mb-2 text-[11px] font-semibold text-[#52655a]">
                Specialization
              </legend>
              <label className="flex items-center gap-2 py-1 text-xs text-muted-foreground">
                <input
                  type="radio"
                  name="practice-area"
                  checked={!area}
                  onChange={() => setArea("")}
                  className="accent-[#397451]"
                />
                All specialties
              </label>
              {practiceAreas.map((specialty) => (
                <label
                  key={specialty}
                  className="flex items-center gap-2 py-1 text-xs text-muted-foreground"
                >
                  <input
                    type="radio"
                    name="practice-area"
                    checked={area === specialty}
                    onChange={() => setArea(specialty)}
                    className="accent-[#397451]"
                  />
                  {specialty} Law
                </label>
              ))}
            </fieldset>
            <div className="mt-4">
              <label
                htmlFor="lawyer-city"
                className="mb-2 block text-[11px] font-semibold text-[#52655a]"
              >
                Location
              </label>
              <Select
                id="lawyer-city"
                value={city}
                onChange={(event) => setCity(event.target.value)}
                className="h-9 text-xs"
              >
                <option value="">All cities</option>
                {cities.map((name) => (
                  <option key={name}>{name}</option>
                ))}
              </Select>
            </div>
          </Panel>

          <div className="min-w-0">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-muted-foreground">
                <span className="font-semibold text-primary">
                  {list.length}
                </span>{" "}
                lawyers found
              </p>
              <label className="flex items-center gap-2 text-[10px] text-muted-foreground">
                Sort:
                <Select
                  aria-label="Sort lawyers"
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  className="h-8 w-32 bg-white text-[10px]"
                >
                  <option value="rating">Top rated</option>
                  <option value="fee">Lowest fee</option>
                </Select>
              </label>
            </div>
            <div className="space-y-3">
              {list.map((l) => (
                <Panel
                  key={l.id}
                  className="flex flex-wrap items-center gap-4 p-4 md:p-5"
                >
                  <Avatar name={l.name} size={54} />
                  <div className="min-w-[170px] flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <h3 className="font-semibold text-primary">{l.name}</h3>
                      <Rating v={l.rating} />
                    </div>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      {l.area} Law
                    </p>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <IconMapPin size={13} />
                        {l.city}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <IconBriefcase size={13} />
                        {l.exp} years experience
                      </span>
                    </div>
                  </div>
                  <div className="min-w-[105px] text-left sm:text-right">
                    <div className="text-sm font-semibold text-primary">
                      ₹{l.fee.toLocaleString("en-IN")}
                    </div>
                    <div className="text-[9px] text-muted-foreground">
                      Consultation
                    </div>
                  </div>
                  <div className="flex w-full gap-2 sm:w-auto">
                    <Btn
                      to={`/lawyers/${l.id}`}
                      variant="outline"
                      className="h-9 flex-1 px-3 text-xs sm:flex-none"
                    >
                      View Profile
                    </Btn>
                    <Btn
                      to={`/book/${l.id}`}
                      className="h-9 flex-1 px-4 text-xs sm:flex-none"
                    >
                      Book
                    </Btn>
                  </div>
                </Panel>
              ))}
              {!list.length && (
                <Panel className="py-10 text-center text-sm text-muted-foreground">
                  No lawyers match your filters.
                </Panel>
              )}
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
