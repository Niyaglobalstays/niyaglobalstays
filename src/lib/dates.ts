import { eachDayOfInterval, isBefore, isAfter, isSameDay, startOfDay } from "date-fns";

export interface DateRange {
  start: string;
  end: string;
}

export function isDateInRange(date: Date, range: DateRange): boolean {
  const start = new Date(range.start);
  const end = new Date(range.end);
  return (
    (isAfter(date, start) || isSameDay(date, start)) &&
    (isBefore(date, end) || isSameDay(date, end))
  );
}

export function isDateUnavailable(date: Date, unavailableRanges: DateRange[]): boolean {
  return unavailableRanges.some((range) => isDateInRange(date, range));
}

export function doRangesOverlap(
  checkIn: Date,
  checkOut: Date,
  ranges: DateRange[]
): boolean {
  const daysInRange = eachDayOfInterval({ start: checkIn, end: checkOut });
  return daysInRange.some((day) => isDateUnavailable(day, ranges));
}

export function isPastDate(date: Date): boolean {
  return isBefore(startOfDay(date), startOfDay(new Date()));
}

export function formatDateForDisplay(date: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}
