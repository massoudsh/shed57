import Image from 'next/image'
import Link from 'next/link'

import type { HomeCopy } from '@/lib/i18n'

const visualMoments = [
  { title: 'مسیر مزودار', src: '/images/portrait/MazoodarTrack.jpg' },
  { title: 'سکوت جنگل', src: '/images/portrait/forest.jpg' },
  { title: 'کلوت', src: '/images/portrait/kalut.jpg' },
]

type HomePageProps = {
  copy: HomeCopy
  dir: 'rtl' | 'ltr'
  localePrefix?: '' | '/en'
}

export function HomePage({ copy, dir, localePrefix = '' }: HomePageProps) {
  const blogHref = `${localePrefix}/blog`
  const projectsHref = `${localePrefix}/projects`
  const aboutHref = `${localePrefix}/about`
  const voiceHref = `${localePrefix}/voice`

  return (
    <main className="home-page flex w-full flex-col items-center" dir={dir}>
      <section
        className={`home-hero trippy-liquid mb-14 grid w-full gap-8 relative lg:grid-cols-[1.05fr_0.95fr] lg:items-center ${
          dir === 'rtl' ? 'text-right' : 'text-left'
        }`}
      >
        <div className="pointer-events-none absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-emerald-500/10 via-teal-500/10 to-cyan-500/10 blur-3xl" />

        <div className="home-hero-copy flex flex-col items-center gap-y-6 text-center lg:items-start lg:text-start">
          <p className="home-eyebrow">{copy.eyebrow}</p>
          <div className="relative">
            <Image
              src="/avatar.png"
              alt={copy.avatarAlt}
              width={112}
              height={112}
              className="home-avatar h-28 w-28 rounded-full border-2 border-emerald-500/30 object-cover p-1 shadow-lg"
              priority
            />
            <div className="absolute -inset-1 -z-10 rounded-full bg-gradient-to-r from-emerald-500/30 via-cyan-500/25 to-amber-400/20 opacity-80 blur animate-pulse" />
          </div>
          <div className="relative z-10 flex flex-col items-center gap-y-3 lg:items-start">
            <h1 className="home-title trippy-title text-4xl font-bold md:text-5xl">{copy.title}</h1>
            <p
              className={`home-lede max-w-2xl text-balance text-[hsl(var(--muted-foreground))] md:text-lg ${
                dir === 'rtl' ? 'leading-9' : ''
              }`}
            >
              {copy.description}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
            <Link href={blogHref} className="btn-primary">
              {copy.readBlog}
            </Link>
            <Link href={projectsHref} className="btn-ghost">
              {copy.viewProjects}
            </Link>
          </div>
        </div>

        <aside className="personal-media-card card-surface trippy-liquid">
          <div className="media-collage" aria-label={copy.mediaAria}>
            <Image
              src="/logo.jpeg"
              alt={dir === 'rtl' ? 'تصویر شخصی' : 'Personal portrait'}
              width={400}
              height={500}
              className="object-cover"
              priority
            />
            {visualMoments.map((moment) => (
              <Image
                key={moment.src}
                src={moment.src}
                alt={moment.title}
                width={240}
                height={160}
                className="object-cover"
              />
            ))}
          </div>
          <div className="sound-card">
            <p className="sound-label">{copy.featuredSoundLabel}</p>
            <h2>{copy.featuredSoundTitle}</h2>
            <p>{copy.featuredSoundDescription}</p>
            <audio controls preload="metadata" src="/audio/rastegari.mp3" dir="ltr">
              {dir === 'rtl'
                ? 'مرورگر شما از پخش صوت پشتیبانی نمی‌کند.'
                : 'Your browser does not support audio playback.'}
            </audio>
            <Link href={voiceHref}>{copy.hearMore}</Link>
          </div>
        </aside>
      </section>

      <div
        className={`home-content flex w-full max-w-[64rem] flex-col gap-y-10 ${
          dir === 'rtl' ? 'items-start text-right' : ''
        }`}
      >
        <section className="home-section">
          <h2>{copy.aboutShed}</h2>
          <div className="space-y-3 text-[hsl(var(--muted-foreground))]">
            {copy.aboutParagraphs.map((text) => (
              <p key={text.slice(0, 24)}>{text}</p>
            ))}
          </div>
          <Link href={aboutHref} className="btn-ghost mt-4 inline-flex w-fit">
            {copy.aboutCta}
          </Link>
        </section>

        <section className="home-section">
          <h2>{copy.focusAreasTitle}</h2>
          <div
            className={`grid grid-cols-1 gap-4 md:grid-cols-3 ${dir === 'rtl' ? 'text-right' : 'text-left'}`}
          >
            {copy.focusAreas.map((item) => (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
              >
                <div className="mb-3 text-3xl" aria-hidden>
                  {item.icon}
                </div>
                <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <p className="migration-note text-sm text-[hsl(var(--muted-foreground))]">
          {copy.migrationNote}
        </p>
      </div>
    </main>
  )
}
