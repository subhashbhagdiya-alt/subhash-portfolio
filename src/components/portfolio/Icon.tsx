const PATHS = {
  about: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6",
  cap: "M2 9l10-5 10 5-10 5zM6 11.5V16c3 3 9 3 12 0v-4.5M22 9v6",
  badge: "M12 14a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 13L7 22l5-3 5 3-1.5-9M9.5 8l2 2 3.5-4",
  rocket:
    "M12 15l-3-3c2-6 6-9 11-9 0 5-3 9-9 11zM9 12H5l3-4h3M12 15v4l4-3v-3M5 16c-2 1-2 4-2 5 1 0 4 0 5-2",
  heart: "M12 20S3 15 3 8.5C3 4 9 3 12 7c3-4 9-3 9 1.5C21 15 12 20 12 20z",
  tool: "M14 7a5 5 0 0 1 6-4l-3 3 1 3 3 1 1-1a5 5 0 0 1-7 6l-8 8-4-4 8-8a5 5 0 0 1 3-4z",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
  spark: "M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z",
  globe:
    "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2c3 3 4 6 4 10s-1 7-4 10c-3-3-4-6-4-10s1-7 4-10z",
  phone: "M7 2h10v20H7zM11 18h2",
  book: "M4 4c3-1 6 0 8 2 2-2 5-3 8-2v15c-3-1-6 0-8 2-2-2-5-3-8-2zM12 6v15",
  game: "M7 7h10a5 5 0 0 1 5 5l-1 6c-1 2-3 1-5-2H8c-2 3-4 4-5 2l-1-6a5 5 0 0 1 5-5zM8 10v4M6 12h4M16 11h.01M18 13h.01",
};

export type IconName = keyof typeof PATHS;

export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
