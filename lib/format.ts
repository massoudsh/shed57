import { faDigits } from '@/lib/persian'

export { faDigits }

const dateFormatter = new Intl.DateTimeFormat('fa-IR', { dateStyle: 'long' })

/** Long Persian (Jalali) date, e.g. «۲۹ آذر ۱۴۰۵». */
export function formatDate(date: Date): string {
  return dateFormatter.format(date)
}

/** Smaller Persian date used in dense meta rows, e.g. «۲۹ آذر ۱۴۰۵». */
export function formatDateShort(date: Date): string {
  return new Intl.DateTimeFormat('fa-IR', { day: 'numeric', month: 'short' }).format(date)
}

/** «۴ دقیقه مطالعه» */
export function formatReadingTime(minutes: number): string {
  return `${faDigits(minutes)} دقیقه مطالعه`
}

/** «۲ نوشته» — counts with a Persian noun. */
export function formatCount(count: number, noun: string): string {
  return `${faDigits(count)} ${noun}`
}
