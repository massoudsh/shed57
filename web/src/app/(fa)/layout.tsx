import { SiteHeader } from '@/components/SiteHeader'

export default function FaShellLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader locale="fa" />
      {children}
    </>
  )
}
