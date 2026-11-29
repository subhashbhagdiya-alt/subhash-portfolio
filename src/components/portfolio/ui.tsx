import type { ReactNode } from "react";

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-h`}
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:py-24"
    >
      <h2
        id={`${id}-h`}
        className="mb-10 font-display text-3xl font-bold tracking-tight sm:text-5xl"
      >
        {title}
      </h2>
      <div className="reveal">{children}</div>
    </section>
  );
}

/** Click or press Enter to show details. Uses <details>, so it works before scripts load. */
export function ExpandableCard({
  kicker,
  title,
  subtitle,
  children,
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <details className="expand glass group self-start rounded-3xl open:shadow-[var(--shadow-neon)]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-3xl p-6">
        <span className="block min-w-0">
          {kicker && <span className="mb-2 block text-sm text-primary">{kicker}</span>}
          <span role="heading" aria-level={3} className="block font-display text-xl font-bold">
            {title}
          </span>
          {subtitle && <span className="mt-1 block text-sm text-muted-foreground">{subtitle}</span>}
        </span>
        <span
          aria-hidden="true"
          className="grid size-9 shrink-0 place-items-center rounded-full border border-border text-xl text-primary transition-transform group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <div className="mx-6 border-t border-border pb-6 pt-4 text-sm leading-relaxed text-muted-foreground">
        {children}
      </div>
    </details>
  );
}

export function Facts({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="space-y-3">
      {items
        .filter(([, value]) => Boolean(value))
        .map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd className="mt-0.5 break-words font-semibold text-foreground">{value}</dd>
          </div>
        ))}
    </dl>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-primary">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
