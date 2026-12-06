// Calendar days in the team's time zone (the server runs in UTC). Used by the
// candidates "applied date" filter and date display.

export const TEAM_TZ = "Africa/Cairo";

/** Offset (ms) of `tz` from UTC at instant `t`. Handles DST. */
function tzOffsetMs(t: number, tz: string): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(new Date(t));
  const v = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  const asUtc = Date.UTC(v("year"), v("month") - 1, v("day"), v("hour"), v("minute"), v("second"));
  return asUtc - Math.floor(t / 1000) * 1000;
}

/** Start of a "YYYY-MM-DD" day in `tz` as a Date, or null if invalid. */
export function dayStart(ymd: string | undefined, tz = TEAM_TZ): Date | null {
  const m = ymd?.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const guess = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return new Date(guess - tzOffsetMs(guess - tzOffsetMs(guess, tz), tz));
}

/** Start of the day after a "YYYY-MM-DD" day (exclusive upper bound). */
export function dayEnd(ymd: string | undefined, tz = TEAM_TZ): Date | null {
  const s = dayStart(ymd, tz);
  if (!s) return null;
  const next = new Date(s.getTime() + 36 * 3600_000); // safely inside the next day
  return dayStart(formatYmd(next, tz), tz);
}

/** "YYYY-MM-DD" of an instant in `tz`. */
export function formatYmd(d: Date, tz = TEAM_TZ): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
}

/** "6 Dec 2026" in `tz`. */
export function formatDay(d: Date, tz = TEAM_TZ): string {
  return new Intl.DateTimeFormat("en-GB", { timeZone: tz, day: "numeric", month: "short", year: "numeric" }).format(d);
}
