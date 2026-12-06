import { describe, it, expect } from "vitest";
import { dayStart, dayEnd, formatYmd } from "./dates";

describe("team-time-zone days", () => {
  it("winter day in Cairo starts at 22:00 UTC the day before (UTC+2)", () => {
    expect(dayStart("2026-01-15")?.toISOString()).toBe("2026-01-14T22:00:00.000Z");
    expect(dayEnd("2026-01-15")?.toISOString()).toBe("2026-01-15T22:00:00.000Z");
  });

  it("summer day in Cairo starts at 21:00 UTC the day before (DST, UTC+3)", () => {
    expect(dayStart("2026-07-15")?.toISOString()).toBe("2026-07-14T21:00:00.000Z");
  });

  it("rejects malformed input", () => {
    expect(dayStart("15/01/2026")).toBeNull();
    expect(dayStart(undefined)).toBeNull();
  });

  it("formats an instant as the Cairo calendar day", () => {
    expect(formatYmd(new Date("2026-01-14T23:30:00Z"))).toBe("2026-01-15");
  });
});
