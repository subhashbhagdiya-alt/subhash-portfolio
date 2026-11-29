import { useId } from "react";

export function Logo({ className = "" }: { className?: string }) {
  const id = `logo-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--primary)" />
          <stop offset="1" stopColor="var(--accent)" />
        </linearGradient>
      </defs>
      <path
        className="logo-stroke"
        d="M44 18c-3-3-7-4-12-4-7 0-12 4-12 9 0 12 24 6 24 19 0 5-5 8-12 8-5 0-9-1-12-4"
        fill="none"
        stroke={`url(#${id})`}
        strokeWidth="4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
