import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/Button'
import { formatPostDate, type BlogPostMeta } from '@/lib/blog'
import { getTranslations, type Language } from '@/lib/translations'

interface HomePageContentProps {
  lang: Language
  latestPosts: BlogPostMeta[]
}

export function HomePageContent({ lang, latestPosts }: HomePageContentProps) {
  const t = getTranslations(lang)
  const isRTL = lang === 'fa'

  const headline =
    lang === 'fa'
      ? 'کارگاه شخصیِ فکر، تصویر و صدا'
      : 'A personal workshop of thought, image, and sound'

  const focusAreas =
    lang === 'fa'
      ? [
          {
            title: 'سوله ۵۷',
            description: 'یادداشت‌های ذهنی، سوره‌های شخصی و روایت‌های یک ذهن بی‌قرار.',
            accent: 'emerald'
          },
          {
            title: 'هوش و بدن',
            description: 'کاوش در پیوند آگاهی، علوم اعصاب، هوش مصنوعی و بدن انسان.',
            accent: 'teal'
          },
          {
            title: 'سفر و مشاهده',
            description: 'خاطرات سفر، مواجهه با شهرها و تماشای جهان از قاب ذهن.',
            accent: 'cyan'
          }
        ]
      : [
          {
            title: 'Shed 57',
            description: 'Mental notes, personal narratives, and stories of a restless mind.',
            accent: 'emerald'
          },
          {
            title: 'Mind & Body',
            description:
              'Exploring the connection between consciousness, neuroscience, AI, and the human body.',
            accent: 'teal'
          },
          {
            title: 'Travel & Observation',
            description:
              'Travel memories, encounters with cities, and viewing the world through the lens of the mind.',
            accent: 'cyan'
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

  const heroImage = '/images/portrait/MazoodarTrack.jpg'
  const heroImageAlt =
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
        <div className="landing-hero__visual" aria-hidden={false}>
          <Image
            className="landing-hero__image"
            src={heroImage}
            alt={heroImageAlt}
            width={1600}
            height={1067}
            priority
          />
          <div className="landing-hero__wash" aria-hidden />
        </div>

        <div className={`landing-hero__copy ${isRTL ? 'text-right' : 'text-left'}`}>
          <h1 className="landing-brand home-title trippy-title landing-reveal" data-reveal="1">
            {t.home.title}
          </h1>
          <p className="landing-headline landing-reveal" data-reveal="2">
            {headline}
          </p>
          <p
            className={`landing-lede home-lede landing-reveal ${isRTL ? 'leading-9' : ''}`}
            data-reveal="3"
          >
            {t.home.description}
          </p>
          <div className="landing-ctas landing-reveal" data-reveal="4">
            <Button href={blogHref} variant="default" size="md">
              {t.home.readBlog}
            </Button>
            <Button href={projectsHref} variant="outline" size="md">
              {t.home.viewProjects}
            </Button>
          </div>
        </div>
      </section>

      <div
        id="content"
        className={`home-content landing-body animate flex w-full max-w-[64rem] flex-col gap-y-12 ${isRTL ? 'items-start text-right' : ''}`}
      >
        <section className="landing-sound trippy-liquid" aria-label={isRTL ? 'صدای منتخب' : 'Featured sound'}>
          <div className="landing-sound__meta">
            <p className="sound-label">{isRTL ? 'صدای منتخب' : 'Featured sound'}</p>
            <h2>{featuredSound.title}</h2>
            <p>{featuredSound.description}</p>
            <Link className="vf-btn vf-btn--ghost vf-btn--sm" href={featuredSound.href}>
              {isRTL ? 'شنیدن صداهای بیشتر' : 'Hear more sounds'}
            </Link>
          </div>
          <audio className="landing-sound__player" controls preload="metadata" src={featuredSound.audioUrl} dir="ltr">
            {isRTL ? 'مرورگر شما از پخش صوت پشتیبانی نمی‌کند.' : 'Your browser does not support audio playback.'}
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
            {isRTL ? 'درباره من' : 'About Me'}
          </Button>
        </section>

        {latestPosts.length > 0 ? (
          <section className="space-y-4 w-full">
            <h2 className="text-xl font-bold">{t.home.latestPosts}</h2>
            <ul className={`flex flex-col gap-y-3 ${isRTL ? 'text-right' : ''}`}>
              {latestPosts.map((post) => (
                <li key={post.slug} className="vf-card trippy-liquid p-4">
                  <Link href={`${blogHref}/${post.slug}`} className="block space-y-1">
                    <h3 className="font-semibold text-foreground">{post.title}</h3>
                    <p className="text-sm text-muted-foreground">{post.description}</p>
                    <time className="text-xs text-muted-foreground" dateTime={post.publishDate.toISOString()}>
                      {formatPostDate(post.publishDate, lang)}
                    </time>
                  </Link>
                </li>
              ))}
            </ul>
            <Button href={blogHref} variant="default" size="md" className={`${isRTL ? 'self-start' : 'self-end'} mt-4`}>
              {t.home.viewArchive}
            </Button>
          </section>
        ) : null}

        <section className="space-y-4 w-full">
          <h2 className="text-xl font-bold">{t.home.focusAreas}</h2>
          <div className={`landing-focus grid grid-cols-1 gap-5 md:grid-cols-3 ${isRTL ? 'text-right' : ''}`}>
            {focusAreas.map((item) => (
              <div key={item.title} className={`landing-focus__item landing-focus__item--${item.accent}`}>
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
