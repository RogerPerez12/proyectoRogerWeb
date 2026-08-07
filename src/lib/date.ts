import type { Period } from '../types'

export function toISODate(date: Date): string {
  const year = date.getFullYear()
  const month = `${date.getMonth() + 1}`.padStart(2, '0')
  const day = `${date.getDate()}`.padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function fromISODate(iso: string): Date {
  const [year, month, day] = iso.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function today(): string {
  return toISODate(new Date())
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

/** Lunes de la semana a la que pertenece la fecha. */
export function startOfWeek(date: Date): Date {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  const weekday = (start.getDay() + 6) % 7
  return addDays(start, -weekday)
}

export function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

export type Range = { start: Date; end: Date }

/** Rango [start, end] inclusivo que contiene a `anchor` para el período dado. */
export function rangeFor(anchor: Date, period: Period): Range {
  if (period === 'day') {
    const start = new Date(anchor.getFullYear(), anchor.getMonth(), anchor.getDate())
    return { start, end: start }
  }
  if (period === 'week') {
    const start = startOfWeek(anchor)
    return { start, end: addDays(start, 6) }
  }
  const start = startOfMonth(anchor)
  return { start, end: new Date(anchor.getFullYear(), anchor.getMonth() + 1, 0) }
}

export function shift(anchor: Date, period: Period, delta: number): Date {
  if (period === 'day') return addDays(anchor, delta)
  if (period === 'week') return addDays(anchor, delta * 7)
  return new Date(anchor.getFullYear(), anchor.getMonth() + delta, 1)
}

export function daysInRange(range: Range): number {
  const ms = fromISODate(toISODate(range.end)).getTime() - fromISODate(toISODate(range.start)).getTime()
  return Math.round(ms / 86_400_000) + 1
}

export function isInRange(iso: string, range: Range): boolean {
  return iso >= toISODate(range.start) && iso <= toISODate(range.end)
}

const dayFormatter = new Intl.DateTimeFormat('es', { weekday: 'long', day: 'numeric', month: 'long' })
const shortDayFormatter = new Intl.DateTimeFormat('es', { day: 'numeric', month: 'short' })
const monthFormatter = new Intl.DateTimeFormat('es', { month: 'long', year: 'numeric' })
const shortMonthFormatter = new Intl.DateTimeFormat('es', { month: 'short' })

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1)
}

/** Etiqueta legible del rango, p. ej. "Hoy", "4 – 10 ago" o "Agosto 2026". */
export function rangeLabel(range: Range, period: Period): string {
  if (period === 'day') {
    const iso = toISODate(range.start)
    if (iso === today()) return 'Hoy'
    if (iso === toISODate(addDays(new Date(), -1))) return 'Ayer'
    return capitalize(dayFormatter.format(range.start))
  }
  if (period === 'week') {
    return `${shortDayFormatter.format(range.start)} – ${shortDayFormatter.format(range.end)}`
  }
  return capitalize(monthFormatter.format(range.start))
}

export function shortLabel(date: Date, period: Period): string {
  if (period === 'month') return capitalize(shortMonthFormatter.format(date))
  if (period === 'week') return shortDayFormatter.format(date)
  return `${date.getDate()}`
}

export function formatDate(iso: string): string {
  if (iso === today()) return 'Hoy'
  if (iso === toISODate(addDays(new Date(), -1))) return 'Ayer'
  return capitalize(dayFormatter.format(fromISODate(iso)))
}
