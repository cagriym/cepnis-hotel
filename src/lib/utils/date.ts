import {
  addDays,
  differenceInCalendarDays,
  eachDayOfInterval,
  format,
  isSameDay,
  parseISO,
  startOfDay,
} from "date-fns";

const locale = "tr-TR";
const timeZone = "Europe/Istanbul";

export function toDate(value: string | Date): Date {
  return value instanceof Date ? value : parseISO(value);
}

export function formatDateTime(value: string | Date): string {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone,
  }).format(toDate(value));
}

export function formatDateOnly(value: string | Date): string {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeZone,
  }).format(toDate(value));
}

export function formatShortDay(value: string | Date): string {
  return new Intl.DateTimeFormat(locale, {
    weekday: "short",
    day: "2-digit",
    month: "short",
    timeZone,
  }).format(toDate(value));
}

export function formatDateRange(start: string | Date, end: string | Date): string {
  return `${formatDateTime(start)} - ${formatDateTime(end)}`;
}

export function formatCurrency(amount: number, currency = "TRY"): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function enumerateDateKeys(start: string | Date, end: string | Date): string[] {
  const startDate = startOfDay(toDate(start));
  const endDate = startOfDay(toDate(end));
  return eachDayOfInterval({ start: startDate, end: endDate }).map((date) =>
    format(date, "yyyy-MM-dd"),
  );
}

export function getDayKey(value: string | Date): string {
  return format(toDate(value), "yyyy-MM-dd");
}

export function nightsBetween(start: string | Date, end: string | Date): number {
  return Math.max(1, differenceInCalendarDays(toDate(end), toDate(start)));
}

export function getNextDays(count: number, from = new Date()): Date[] {
  return Array.from({ length: count }, (_, index) => addDays(startOfDay(from), index));
}

export function sameDay(left: string | Date, right: string | Date): boolean {
  return isSameDay(toDate(left), toDate(right));
}
