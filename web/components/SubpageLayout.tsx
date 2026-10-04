import { Button } from '@/components/Button'

interface SubpageLayoutProps {
  title: string
  backHref?: string
  backLabel?: string
  children: React.ReactNode
  className?: string
}

export function SubpageLayout({
  title,
  backHref = '/',
  backLabel = 'بازگشت',
  children,
  className
}: SubpageLayoutProps) {
  return (
    <main className={`mt-6 lg:mt-10 ${className ?? ''}`}>
      <Button href={backHref} variant="ghost" size="sm">
        {backLabel}
      </Button>
      <div id="content-header" className="animate my-6">
        <h1 className="text-3xl font-medium text-foreground">{title}</h1>
      </div>
      <div id="content" className="animate">
        {children}
      </div>
    </main>
  )
}
