import { addDays, format, isAfter, isBefore, isSameDay, parseISO, startOfDay } from 'date-fns';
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

export function formatLongDate(value = new Date()) {
  return format(value, "EEEE, d 'de' MMMM", { locale: ptBR });
}

export function isToday(value: string | null) {
  return value ? isSameDay(parseISO(value), new Date()) : false;
}

export function isPast(value: string | null) {
  return value ? isBefore(startOfDay(parseISO(value)), startOfDay(new Date())) : false;
}

export function isFuture(value: string | null) {
  return value ? isAfter(startOfDay(parseISO(value)), startOfDay(new Date())) : false;
}
