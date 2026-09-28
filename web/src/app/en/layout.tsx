import { DocumentLocale } from '@/components/DocumentLocale'
import { SiteHeader } from '@/components/SiteHeader'

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <DocumentLocale lang="en" dir="ltr" />
      <SiteHeader locale="en" />
      {children}
    </>
  )
}
