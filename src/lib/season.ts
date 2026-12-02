/** The three base weather looks that shared colours and particle effects are built on. */
export type Season = "summer" | "winter" | "rain";

export type Ritu = "vasant" | "grishma" | "varsha" | "sharad" | "hemant" | "shishir";
export type RituChoice = Ritu | "auto";

export type RituInfo = {
  id: Ritu;
  name: string;
  hindi: string;
  english: string;
  months: string;
  icon: string;
  base: Season;
};

export const RITUS: RituInfo[] = [
  {
    id: "vasant",
    name: "Vasant",
    hindi: "वसंत",
    english: "Spring",
    months: "March to April",
    icon: "✿",
    base: "summer",
  },
  {
    id: "grishma",
    name: "Grishma",
    hindi: "ग्रीष्म",
    english: "Summer",
    months: "May to June",
    icon: "☀",
    base: "summer",
  },
  {
    id: "varsha",
    name: "Varsha",
    hindi: "वर्षा",
    english: "Monsoon",
    months: "July to mid-September",
    icon: "☂",
    base: "rain",
  },
  {
    id: "sharad",
    name: "Sharad",
    hindi: "शरद",
    english: "Autumn",
    months: "Mid-September to mid-November",
    icon: "❦",
    base: "summer",
  },
  {
    id: "hemant",
    name: "Hemant",
    hindi: "हेमंत",
    english: "Early winter",
    months: "Mid-November to December",
    icon: "❅",
    base: "winter",
  },
  {
    id: "shishir",
    name: "Shishir",
    hindi: "शिशिर",
    english: "Deep winter",
    months: "January to February",
    icon: "❄",
    base: "winter",
  },
];

export const rituInfo = (id: Ritu) => RITUS.find((ritu) => ritu.id === id)!;

export const isRitu = (value: unknown): value is Ritu => RITUS.some((ritu) => ritu.id === value);

/** The ritu whose theme stands for each of the four seasons. */
export const SEASON_RITU = {
  Spring: "vasant",
  Summer: "grishma",
  Autumn: "sharad",
  Winter: "shishir",
} as const satisfies Record<string, Ritu>;

/** Reads a theme saved by the earlier menu, which also stored season names. */
export function rituFromSaved(value: string | null): RituChoice | null {
  if (value === "auto" || isRitu(value)) return value;
  if (value === "rain") return "varsha";
  const season = Object.entries(SEASON_RITU).find(([name]) => name.toLowerCase() === value);
  return season ? season[1] : null;
}

/** Ritus follow the lunar calendar, so these calendar boundaries are approximate. month is 0-11. */
export function rituForDate(month: number, day: number): Ritu {
  if (month <= 1) return "shishir";
  if (month <= 3) return "vasant";
  if (month <= 5) return "grishma";
  if (month <= 7 || (month === 8 && day <= 15)) return "varsha";
  if (month <= 9 || (month === 10 && day <= 15)) return "sharad";
  return "hemant";
}

export const FOUR_SEASONS = [
  { english: "Spring", hindi: "बसंत", months: "March to May" },
  { english: "Summer", hindi: "गर्मी", months: "June to August" },
  { english: "Autumn", hindi: "पतझड़", months: "September to November" },
  { english: "Winter", hindi: "सर्दी", months: "December to February" },
] as const;

export type FourSeason = (typeof FOUR_SEASONS)[number]["english"];

/** The season each ritu falls in, used when a ritu is picked by hand. */
export const RITU_SEASON: Record<Ritu, FourSeason> = {
  vasant: "Spring",
  grishma: "Summer",
  varsha: "Summer",
  sharad: "Autumn",
  hemant: "Winter",
  shishir: "Winter",
};

/** The four-season calendar of the northern hemisphere. month is 0-11. */
export function seasonOfYear(month: number) {
  return FOUR_SEASONS[Math.floor(((month + 10) % 12) / 3)]!;
}
