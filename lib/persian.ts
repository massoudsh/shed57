// Client-safe Persian text helpers. No Node imports here, so both server code
// and browser components can share the exact same normalisation rules.

const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹'

/** Converts ASCII digits in a number or string to Persian digits. */
export function faDigits(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)])
}

/**
 * Normalises Persian/Arabic spelling differences so «ي» and «ی» match, Arabic
 * letters fold into their Persian forms, and ZWNJ behaves like a space.
 */
export function normalizePersian(input: string): string {
  return input
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '') // diacritics + tatweel
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/\u200c/g, ' ') // ZWNJ behaves like a space
    .replace(/[\u200e\u200f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

/** True when `haystack` contains `needle` after Persian normalisation. */
export function includesNormalized(haystack: string, needle: string): boolean {
  const query = normalizePersian(needle)
  if (!query) return true
  return normalizePersian(haystack).includes(query)
}
