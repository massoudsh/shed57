import Image from 'next/image'
import { SiteShell } from '@/components/SiteShell'
import { SubpageLayout } from '@/components/SubpageLayout'

const drawings = [
  {
    title: 'سفر درونی',
    description: 'نقاشی دیجیتال با الهام از سفرهای ذهنی',
    image: '/images/drawings/journey.jpg'
  }
]

export default function DrawingsPage() {
  return (
    <SiteShell lang="fa">
      <SubpageLayout title="نقاشی‌ها">
        <div className="grid gap-6 md:grid-cols-2">
          {drawings.map((item) => (
            <article key={item.title} className="vf-card trippy-liquid overflow-hidden">
              <Image src={item.image} alt={item.title} width={960} height={540} className="h-48 w-full object-cover" />
              <div className="p-4">
                <h2 className="font-bold">{item.title}</h2>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </SubpageLayout>
    </SiteShell>
  )
}
