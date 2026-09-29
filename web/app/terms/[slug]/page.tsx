import { notFound } from 'next/navigation'
import { MarkdownContent } from '@/components/MarkdownContent'
import { SiteShell } from '@/components/SiteShell'
import { SubpageLayout } from '@/components/SubpageLayout'
import { getTermMarkdown, termPages } from '@/lib/terms'

export function generateStaticParams() {
  return termPages.map((page) => ({ slug: page.slug }))
}

export default async function TermPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const page = termPages.find((item) => item.slug === slug)
  if (!page) notFound()
  const content = getTermMarkdown(page.file)

  return (
    <SiteShell lang="fa">
      <SubpageLayout title={page.title} backHref="/terms">
        <MarkdownContent content={content} />
      </SubpageLayout>
    </SiteShell>
  )
}
