import fs from 'node:fs'
import path from 'node:path'

const termsDir = path.join(process.cwd(), '..', 'src', 'pages', 'terms')

export const termPages = [
  { title: 'Privacy Policy', slug: 'privacy-policy', file: 'privacy-policy.md' },
  { title: 'Terms and Conditions', slug: 'terms-and-conditions', file: 'terms-and-conditions.md' },
  { title: 'Copyright', slug: 'copyright', file: 'copyright.md' },
  { title: 'Disclaimer', slug: 'disclaimer', file: 'disclaimer.md' }
] as const

export function getTermMarkdown(file: string) {
  const full = path.join(termsDir, file)
  if (!fs.existsSync(full)) return ''
  return fs.readFileSync(full, 'utf8')
}
