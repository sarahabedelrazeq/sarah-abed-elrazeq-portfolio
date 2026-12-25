import type { YearMonth } from "@/types/content";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export function formatYearMonth({ year, month }: YearMonth): string {
  return `${MONTHS[month - 1] ?? ""} ${year}`.trim();
}

/** ISO-like value for <time dateTime>. */
export function toDateTime({ year, month }: YearMonth): string {
  return `${year}-${String(month).padStart(2, "0")}`;
}

export function pad(index: number): string {
  return String(index).padStart(2, "0");
}
