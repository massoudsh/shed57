import { site } from '@/lib/site'

export interface VCardInput {
  name: string
  nameEn?: string
  role?: string
  email?: string
  url: string
  social: ReadonlyArray<{ label: string; href: string }>
}

export function escapeVCard(value: string): string {
  return value.replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n')
}

/** vCard 3.0 — opens in iOS Contacts, Android, and Outlook. */
export function buildVCard(input: VCardInput): string {
  const lines = ['BEGIN:VCARD', 'VERSION:3.0', `FN:${escapeVCard(input.name)}`]

  const [first, ...rest] = input.name.split(' ')
  lines.push(`N:${escapeVCard(rest.join(' '))};${escapeVCard(first)};;;`)

  if (input.nameEn) lines.push(`NICKNAME:${escapeVCard(input.nameEn)}`)
  if (input.role) lines.push(`TITLE:${escapeVCard(input.role)}`)
  if (input.email) lines.push(`EMAIL;TYPE=INTERNET:${input.email}`)
  lines.push(`URL:${input.url}`)

  for (const social of input.social) {
    lines.push(`X-SOCIALPROFILE;TYPE=${social.label.toLowerCase()}:${social.href}`)
  }

  lines.push('END:VCARD')
  return lines.join('\r\n')
}

/** The visit card data from `site`, ready to download. */
export function buildSiteVCard(): string {
  return buildVCard({
    name: site.card.name,
    nameEn: site.card.nameEn,
    role: site.card.role,
    email: site.card.email,
    url: site.url,
    social: site.social
  })
}

export function vcardFilename(nameEn: string | undefined): string {
  const base = (nameEn ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return `${base || 'contact'}.vcf`
}
