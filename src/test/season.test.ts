import { describe, expect, it } from "vitest";
import { seasonForMonth } from "../lib/season";

describe("seasonForMonth (Indian six-ritu calendar)", () => {
  it("maps every month to its traditional ritu", () => {
    const expected = ["shishir", "vasant", "vasant", "grishma", "grishma", "varsha", "varsha", "sharad", "sharad", "hemant", "hemant", "shishir"];
    expected.forEach((season, month) => expect(seasonForMonth(month)).toBe(season));
  });
});
