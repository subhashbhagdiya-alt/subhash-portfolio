import { describe, expect, it } from "vitest";
import { seasonForMonth } from "../lib/season";
describe("seasonForMonth (India)", () => {
  it("Mar–Jun is summer", () => { [2,3,4,5].forEach(m => expect(seasonForMonth(m)).toBe("summer")); });
  it("Jul–Sep is rain", () => { [6,7,8].forEach(m => expect(seasonForMonth(m)).toBe("rain")); });
  it("Oct–Feb is winter", () => { [9,10,11,0,1].forEach(m => expect(seasonForMonth(m)).toBe("winter")); });
});