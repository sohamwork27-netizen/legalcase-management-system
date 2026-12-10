import { IconStar } from "@tabler/icons-react";
import { Link } from "react-router";

import { cn } from "@/lib/utils";

export function PageHeader({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="relative isolate overflow-hidden border-b border-border bg-[#edf3ef]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-56 z-0 h-[420px] w-[420px] rounded-full border-[34px] border-[#203b31]/90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-12 z-0 h-[220px] w-[220px] rounded-full border-[22px] border-white/75 shadow-[0_0_0_12px_rgba(32,54,47,0.10)]"
      />
      <div className="relative z-10 mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-4 py-8 md:py-10">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-medium tracking-[-0.045em] text-primary md:text-4xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
              {subtitle}
            </p>
          )}
        </div>
        {children}
      </div>
    </div>
  );
}
export function Section({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto max-w-6xl px-4 py-8 md:py-10", className)}>
      {children}
    </div>
  );
}
export function Panel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-card p-5 shadow-[0_8px_24px_rgba(31,53,43,0.045)] md:p-6",
        className,
      )}
    >
      {children}
    </div>
  );
}
export function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1.5 text-sm font-medium">
      <span>{label}</span>
      {children}
    </label>
  );
}
export const inputCls =
  "h-10 w-full rounded-lg border bg-background px-3 text-sm outline-none transition-colors duration-200 focus:border-action focus:ring-2 focus:ring-action/20";
export function Input(p: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...p} className={cn(inputCls, p.className)} />;
}
export function Select({
  children,
  ...p
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select {...p} className={cn(inputCls, p.className)}>
      {children}
    </select>
  );
}
export function Textarea(p: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea {...p} className={cn(inputCls, "h-auto py-2", p.className)} />
  );
}
export function Btn({
  to,
  variant = "primary",
  className,
  ...p
}: {
  to?: string;
  variant?: "primary" | "outline";
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const c = cn(
    "inline-flex h-10 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
    variant === "primary" &&
      "bg-action text-action-foreground hover:bg-action/90",
    variant === "outline" &&
      "border border-border bg-background text-primary hover:bg-secondary",
    className,
  );
  return to ? (
    <Link to={to} className={c}>
      {p.children}
    </Link>
  ) : (
    <button {...p} className={c} />
  );
}
const tones = {
  green: "bg-[#e7f2eb] text-[#356348] ring-[#56876b]/20",
  amber: "bg-amber-50 text-amber-700 ring-amber-600/15",
  red: "bg-red-50 text-red-700 ring-red-600/15",
  blue: "bg-blue-50 text-blue-700 ring-blue-600/15",
  neutral: "bg-secondary text-muted-foreground ring-border",
};
export function Badge({ children }: { children: string }) {
  const tone = /Active|In Progress|Confirmed|Verified/.test(children)
    ? tones.green
    : /Pending/.test(children)
      ? tones.amber
      : /Cancel|Rejected|Overdue/.test(children)
        ? tones.red
        : /Approved|Scheduled|Video|Phone|In Person/.test(children)
          ? tones.blue
          : tones.neutral;
  return (
    <span
      className={cn(
        "rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
        tone,
      )}
    >
      {children}
    </span>
  );
}
export function Stat({
  label,
  value,
  icon,
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
}) {
  return (
    <Panel className="flex items-center gap-4 p-5">
      <div className="rounded-lg bg-accent p-3 text-accent-foreground">
        {icon}
      </div>
      <div>
        <div className="text-2xl font-bold text-primary">{value}</div>
        <div className="text-sm text-muted-foreground">{label}</div>
      </div>
    </Panel>
  );
}
export function Rating({ v }: { v: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-sm font-medium">
      <IconStar size={14} className="fill-action text-action" />
      {v}
    </span>
  );
}
export function Avatar({ name, size = 48 }: { name: string; size?: number }) {
  return (
    <div
      style={{ width: size, height: size }}
      className="flex shrink-0 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground"
    >
      {name
        .split(" ")
        .map((x) => x[0])
        .join("")}
    </div>
  );
}
