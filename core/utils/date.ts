import { addDays, format, isAfter, isBefore, isSameDay, parse, parseISO, startOfDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export function nowIso() {
  return new Date().toISOString();
}

export function todayIso() {
  return startOfDay(new Date()).toISOString();
}

export function tomorrowIso() {
  return startOfDay(addDays(new Date(), 1)).toISOString();
}

export function formatDateLabel(value: string | null) {
  if (!value) return 'Sem data';
  return format(parseISO(value), "d 'de' MMM", { locale: ptBR });
}

export function formatDateTimeLabel(date: string | null, time?: string | null) {
  const dateLabel = formatDateLabel(date);
  return time ? `${dateLabel} as ${time}` : dateLabel;
}

export function parseBrazilianDate(value: string): string | null {
  const parsed = parse(value.trim(), 'dd/MM/yyyy', new Date());
  if (Number.isNaN(parsed.getTime())) return null;
  if (format(parsed, 'dd/MM/yyyy') !== value.trim()) return null;
  return startOfDay(parsed).toISOString();
}

export function isValidTime(value: string) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value.trim());
}

export function isTodayOrPast(value: string | null) {
  return isToday(value) || isPast(value);
}

export function formatLongDate(value = new Date()) {
  return format(value, "EEEE, d 'de' MMMM", { locale: ptBR });
}

export function isToday(value: string | null) {
  return value ? isSameDay(parseISO(value), new Date()) : false;
}

export function isTomorrow(value: string | null) {
  return value ? isSameDay(parseISO(value), addDays(new Date(), 1)) : false;
}

export function isPast(value: string | null) {
  return value ? isBefore(startOfDay(parseISO(value)), startOfDay(new Date())) : false;
}

export function isFuture(value: string | null) {
  return value ? isAfter(startOfDay(parseISO(value)), startOfDay(new Date())) : false;
}

export function compareTaskDateTime(a: { effectiveDate: string | null; specificTime?: string | null; priority?: string | null; createdAt: string }, b: { effectiveDate: string | null; specificTime?: string | null; priority?: string | null; createdAt: string }) {
  const aDate = a.effectiveDate ? startOfDay(parseISO(a.effectiveDate)).getTime() : Number.MAX_SAFE_INTEGER;
  const bDate = b.effectiveDate ? startOfDay(parseISO(b.effectiveDate)).getTime() : Number.MAX_SAFE_INTEGER;
  if (aDate !== bDate) return aDate - bDate;
  if (a.specificTime && b.specificTime && a.specificTime !== b.specificTime) return a.specificTime.localeCompare(b.specificTime);
  if (a.specificTime && !b.specificTime) return -1;
  if (!a.specificTime && b.specificTime) return 1;
  const priority = { high: 0, medium: 1, low: 2 } as Record<string, number>;
  const aPriority = a.priority ? priority[a.priority] : 3;
  const bPriority = b.priority ? priority[b.priority] : 3;
  if (aPriority !== bPriority) return aPriority - bPriority;
  return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
}
