export type Season = "summer" | "winter" | "rain";
export type SeasonChoice = Season | "auto";

/** India climate logic: Mar–Jun summer, Jul–Sep monsoon rain, Oct–Feb winter. month is 0-11. */
export function seasonForMonth(month: number): Season {
  if (month >= 2 && month <= 5) return "summer";
  if (month >= 6 && month <= 8) return "rain";
  return "winter";
}