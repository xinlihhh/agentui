import type { ButtonHTMLAttributes, ReactNode } from "react";
export function Button({
  primary = false,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { primary?: boolean }) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium shadow-xs cursor-pointer disabled:opacity-40 disabled:cursor-default ${primary ? "bg-indigo-600 text-white border-indigo-600 enabled:hover:bg-indigo-700" : "bg-white border-zinc-200 text-zinc-800 enabled:hover:bg-zinc-50"} ${className}`}
      {...props}
    />
  );
}
export function Status({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "good" | "warn" | "bad" | "live" | "neutral";
}) {
  const colors = {
    good: "bg-emerald-50 text-emerald-700",
    bad: "bg-rose-50 text-rose-700",
    warn: "bg-amber-50 text-amber-800",
    live: "bg-indigo-50 text-indigo-700",
    neutral: "bg-zinc-100 text-zinc-600",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium whitespace-nowrap ${colors[tone]}`}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {children}
    </span>
  );
}
export function Panel({ children }: { children: ReactNode }) {
  return (
    <section className="min-w-0 rounded-xl bg-white text-zinc-900 border border-zinc-200 shadow-xs overflow-hidden divide-y divide-zinc-100">
      {children}
    </section>
  );
}
export function Heading({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children?: ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 mb-7">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-2 text-sm text-zinc-500">{subtitle}</p>
      </div>
      {children}
    </header>
  );
}
