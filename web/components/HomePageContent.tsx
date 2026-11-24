'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, type Variants } from 'framer-motion'
import { Button } from '@/components/Button'
import { BulbIcon, type BulbIconName } from '@/components/BulbIcon'
import { formatPostDate, type BlogPostMeta } from '@/lib/blog-shared'
import { formatReadingTime } from '@/lib/reading'
import { getTranslations, type Language } from '@/lib/translations'

interface HomePageContentProps {
  lang: Language
  latestPosts: BlogPostMeta[]
}

const reveal: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.55, ease: [0.22, 1, 0.36, 1] as const }
  })
}

export function HomePageContent({ lang, latestPosts }: HomePageContentProps) {
  const t = getTranslations(lang)
  const isRTL = lang === 'fa'

  const headline =
    lang === 'fa'
      ? 'کارگاه شخصیِ فکر، تصویر و صدا'
      : 'A personal workshop of thought, image, and sound'

  const focusAreas: { title: string; description: string; accent: string; icon: BulbIconName }[] =
    lang === 'fa'
      ? [
          {
            title: 'سوله ۵۷',
            description: 'یادداشت‌های ذهنی، سوره‌های شخصی و روایت‌های یک ذهن بی‌قرار.',
            accent: 'emerald',
            icon: 'bulb-idea'
          },
          {
            title: 'هوش و بدن',
            description: 'کاوش در پیوند آگاهی، علوم اعصاب، هوش مصنوعی و بدن انسان.',
            accent: 'teal',
            icon: 'bulb-spark'
          },
          {
            title: 'سفر و مشاهده',
            description: 'خاطرات سفر، مواجهه با شهرها و تماشای جهان از قاب ذهن.',
            accent: 'cyan',
            icon: 'bulb-route'
          }
        ]
      : [
          {
            title: 'Shed 57',
            description: 'Mental notes, personal narratives, and stories of a restless mind.',
            accent: 'emerald',
            icon: 'bulb-idea'
          },
          {
            title: 'Mind & Body',
            description:
              'Exploring the connection between consciousness, neuroscience, AI, and the human body.',
            accent: 'teal',
            icon: 'bulb-spark'
          },
          {
            title: 'Travel & Observation',
            description:
              'Travel memories, encounters with cities, and viewing the world through the lens of the mind.',
            accent: 'cyan',
            icon: 'bulb-route'
          }
        ]

  const featuredSound = {
    title: lang === 'fa' ? 'رستگاری در سوئه چاله' : 'Redemption in Sueh Chaleh',
    description:
      lang === 'fa'
        ? 'یک قطعه صوتی شخصی برای ورود به جهان سوله ۵۷؛ صدا، مکث و روایت.'
        : 'A personal audio piece for entering Shed 57; voice, pause, and narration.',
    href: lang === 'en' ? '/en/voice' : '/voice',
    audioUrl: '/audio/rastegari.mp3'
  }

  const featureImage = '/images/portrait/MazoodarTrack.jpg'
  const featureImageAlt =
    isRTL ? 'مسیر مزودار — چشم‌انداز سوله ۵۷' : 'Mazoodar track — Shed 57 landscape'

  const aboutText =
    lang === 'fa'
      ? [
          'اینجا کارگاه شخصی من است؛ جایی برای ثبت مواجهه‌ها، روایت‌های ذهنی و جست‌وجوی آگاهی. سوله ۵۷ یادداشت‌هایی درباره زندگی، علم، سفر و صداهایی است که در میان سکوت می‌پیچند.',
          'هر نسخه ادامه‌ای است بر نسخه‌های قبل؛ بازنویسی مداوم جهان‌های درونی. اگر این مسیر برای شما هم آشناست، در هذیان همراهم بمانید.'
        ]
      : [
          'This is my personal workshop; a place to record encounters, mental narratives, and the search for awareness. Shed 57 contains notes about life, science, travel, and voices that echo in silence.',
          'Each version is a continuation of the previous ones; a constant rewriting of inner worlds. If this path resonates with you, stay with me in the blog.'
        ]

  const blogHref = lang === 'en' ? '/en/blog' : '/blog'
  const projectsHref = lang === 'en' ? '/en/projects' : '/projects'
  const aboutHref = lang === 'en' ? '/en/about' : '/about'

  return (
    <main
      className={`home-page landing-page flex w-full flex-col items-center ${isRTL ? '' : ''}`}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <section
        className="landing-hero trippy-liquid"
        id="content-header"
        data-landing-hero="beautiful"
        aria-label={isRTL ? 'معرفی سوله ۵۷' : 'Shed 57 introduction'}
      >
        <div className="landing-hero__visual" aria-hidden="true">
          <div className="landing-hero__aurora" />
          <div className="landing-hero__cells" />
          <div className="landing-hero__panels">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="landing-hero__wash" />
        </div>

        <div className={`landing-hero__copy ${isRTL ? 'text-right' : 'text-left'}`}>
          <motion.h1
            className="landing-brand home-title trippy-title landing-reveal"
            custom={1}
            variants={reveal}
            initial="hidden"
            animate="show"
          >
            {t.home.title}
          </motion.h1>
          <motion.p
            className="landing-headline landing-reveal"
            custom={2}
            variants={reveal}
            initial="hidden"
            animate="show"
          >
            {headline}
          </motion.p>
          <motion.p
            className={`landing-lede home-lede landing-reveal ${isRTL ? 'leading-9' : ''}`}
            custom={3}
            variants={reveal}
            initial="hidden"
            animate="show"
          >
            {t.home.description}
          </motion.p>
          <motion.div
            className="landing-ctas landing-reveal"
            custom={4}
            variants={reveal}
            initial="hidden"
            animate="show"
          >
            <Button href={blogHref} variant="default" size="md">
              <BulbIcon name="bulb-book" size={16} />
              {t.home.readBlog}
            </Button>
            <Button href={projectsHref} variant="outline" size="md">
              <BulbIcon name="bulb-idea" size={16} />
              {t.home.viewProjects}
            </Button>
          </motion.div>
        </div>
      </section>

      <div
        id="content"
        className={`home-content landing-body animate flex w-full max-w-[64rem] flex-col gap-y-12 ${isRTL ? 'items-start text-right' : ''}`}
      >
        <section className="w-full space-y-3">
          <div>
            <h2 className="text-xl font-bold">{isRTL ? 'مسیر مزودار' : 'Mazoodar track'}</h2>
            <p className="text-sm text-muted-foreground">
              {isRTL ? 'چشم‌انداز سوله ۵۷' : 'Shed 57 landscape'}
            </p>
          </div>
          <figure className="landing-photo">
            <Image
              src={featureImage}
              alt={featureImageAlt}
              width={1600}
              height={1067}
              loading="lazy"
            />
          </figure>
        </section>

        <section className="landing-sound trippy-liquid" aria-label={isRTL ? 'صدای منتخب' : 'Featured sound'}>
          <div className="landing-sound__meta">
            <p className="sound-label">{isRTL ? 'صدای منتخب' : 'Featured sound'}</p>
            <h2>{featuredSound.title}</h2>
            <p>{featuredSound.description}</p>
            <Link className="vf-btn vf-btn--ghost vf-btn--sm" href={featuredSound.href}>
              <BulbIcon name="bulb-sound" size={15} />
              {isRTL ? 'شنیدن صداهای بیشتر' : 'Hear more sounds'}
            </Link>
          </div>
          <audio
            className="landing-sound__player"
            controls
            preload="metadata"
            src={featuredSound.audioUrl}
            dir="ltr"
          >
            {isRTL
              ? 'مرورگر شما از پخش صوت پشتیبانی نمی‌کند.'
              : 'Your browser does not support audio playback.'}
          </audio>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold">{t.home.aboutShed}</h2>
          <div className="space-y-3 text-muted-foreground">
            {aboutText.map((text) => (
              <p key={text.slice(0, 24)}>{text}</p>
            ))}
          </div>
          <Button href={aboutHref} variant="ghost" size="md" className={isRTL ? 'self-start' : 'self-end'}>
            <BulbIcon name="bulb-user" size={16} />
            {isRTL ? 'درباره من' : 'About Me'}
          </Button>
        </section>

        {latestPosts.length > 0 ? (
          <section className="w-full space-y-4">
            <h2 className="text-xl font-bold">{t.home.latestPosts}</h2>
            <ul className={`flex flex-col gap-y-3 ${isRTL ? 'text-right' : ''}`}>
              {latestPosts.map((post) => (
                <li key={post.slug} className="vf-card trippy-liquid p-4">
                  <Link href={`/blog/${post.slug}`} className="block space-y-1">
                    <h3 className="font-semibold text-foreground">{post.title}</h3>
                    <p className="text-sm text-muted-foreground">{post.description}</p>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <time dateTime={post.publishDate.toISOString()}>
                        {formatPostDate(post.publishDate, lang)}
                      </time>
                      <span aria-hidden>·</span>
                      <span>{formatReadingTime(post.readingMinutes ?? 1, lang)}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
            <Button
              href={blogHref}
              variant="default"
              size="md"
              className={`${isRTL ? 'self-start' : 'self-end'} mt-4`}
            >
              <BulbIcon name="bulb-book" size={16} />
              {t.home.viewArchive}
            </Button>
          </section>
        ) : null}

        <section className="w-full space-y-4">
          <h2 className="text-xl font-bold">{t.home.focusAreas}</h2>
          <div
            className={`landing-focus grid grid-cols-1 gap-5 md:grid-cols-3 ${isRTL ? 'text-right' : ''}`}
          >
            {focusAreas.map((item) => (
              <div
                key={item.title}
                className={`landing-focus__item landing-focus__item--${item.accent}`}
              >
                <BulbIcon name={item.icon} size={22} className="mb-2" />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
