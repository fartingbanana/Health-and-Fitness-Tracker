/** Date-only helpers. Prisma `@db.Date` columns store a date with no time/timezone component,
 * so we always construct/format dates at UTC midnight to avoid off-by-one drift. */

export function todayDateOnly(): Date {
  const now = new Date();
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
}

export function parseDateOnly(isoDate: string): Date {
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export function formatDateOnly(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export const WEEKDAYS = [
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
] as const;

export type WeekdayName = (typeof WEEKDAYS)[number];

export function weekdayLabel(weekday: WeekdayName): string {
  return weekday.charAt(0) + weekday.slice(1).toLowerCase();
}

export function weekdaySlug(weekday: WeekdayName): string {
  return weekday.toLowerCase();
}

export function parseWeekdaySlug(slug: string): WeekdayName | undefined {
  const upper = slug.toUpperCase();
  return (WEEKDAYS as readonly string[]).includes(upper) ? (upper as WeekdayName) : undefined;
}

/** JS's Date#getUTCDay() is 0=Sunday..6=Saturday; map to our Weekday enum. */
export function weekdayOf(date: Date): WeekdayName {
  return WEEKDAYS[(date.getUTCDay() + 6) % 7];
}

/** The Monday (date-only) of the week containing `date`. */
export function mondayOf(date: Date): Date {
  const dayIndex = (date.getUTCDay() + 6) % 7; // 0=Monday..6=Sunday
  const monday = new Date(date);
  monday.setUTCDate(date.getUTCDate() - dayIndex);
  return monday;
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setUTCDate(date.getUTCDate() + days);
  return result;
}
