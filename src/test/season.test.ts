import { describe, expect, it } from "vitest";
import { festivalsOn, upcomingAfter } from "../components/portfolio/calendar/festivals";
import { rituForDate, rituFromSaved, seasonOfYear } from "../lib/season";

describe("rituForDate", () => {
  it("covers the six ritus through the year", () => {
    expect(rituForDate(0, 10)).toBe("shishir");
    expect(rituForDate(2, 1)).toBe("vasant");
    expect(rituForDate(4, 1)).toBe("grishma");
    expect(rituForDate(8, 15)).toBe("varsha");
    expect(rituForDate(8, 16)).toBe("sharad");
    expect(rituForDate(10, 15)).toBe("sharad");
    expect(rituForDate(10, 16)).toBe("hemant");
    expect(rituForDate(11, 31)).toBe("hemant");
  });
});

describe("seasonOfYear", () => {
  it("maps months to four seasons", () => {
    expect([2, 5, 8, 11, 1].map((month) => seasonOfYear(month).english)).toEqual([
      "Spring",
      "Summer",
      "Autumn",
      "Winter",
      "Winter",
    ]);
  });
});

describe("rituFromSaved", () => {
  it("keeps themes saved by the earlier season menu", () => {
    expect(
      ["spring", "summer", "autumn", "winter", "rain", "hemant", "auto"].map(rituFromSaved),
    ).toEqual(["vasant", "grishma", "sharad", "shishir", "varsha", "hemant", "auto"]);
    expect(rituFromSaved("something else")).toBe(null);
    expect(rituFromSaved(null)).toBe(null);
  });
});

describe("festivals", () => {
  it("lists fixed days every year and moving days on their date", () => {
    expect(festivalsOn("2031-08-15").map((f) => f.name)).toContain("Independence Day");
    expect(festivalsOn("2027-10-29").map((f) => f.name)).toContain("Diwali");
  });

  it("finds the next listed days, across the end of a year", () => {
    const [first] = upcomingAfter("2026-12-31", 1);
    expect(first).toMatchObject({ iso: "2027-01-01", inDays: 1 });
  });
});
