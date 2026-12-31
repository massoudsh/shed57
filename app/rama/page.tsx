import type { Metadata } from 'next'
import Link from 'next/link'
import type { ComponentType } from 'react'
import {
  RamaBioArt,
  RamaBookArt,
  RamaCylinderArt,
  RamaFestivalArt,
  RamaNeuralArt,
  RamaPasserbyArt,
  RamaRobotsArt,
  RamaSpaceArt
} from '@/components/RamaArt'
import { ChessLesson } from '@/components/ChessLesson'
import { ReadingProgress } from '@/components/ReadingProgress'
import { faDigits } from '@/lib/persian'
import {
  ramaChapterMeta,
  ramaPhotoLunar,
  ramaPhotoMossGiant,
  ramaPhotoMycelium,
  ramaPhotoPasserby,
  type RamaChapterMeta,
  type RamaPhoto
} from '@/lib/rama'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'سرزمین راما',
  description:
    'تصویرسازی یک آیندهٔ شاد از دلِ «ملاقات با راما»: استوانه‌ای چرخان، قارچ‌های نورانی، نورالینک، بیولوژی مصنوعی، ربات‌های همسایه و خانه‌هایی در ماه و مریخ.',
  path: '/rama',
  images: [
    {
      url: ramaPhotoLunar.src,
      alt: 'آدم‌ها و ربات‌های خندان روی ماه، با زمین در آسمان، مستعمرهٔ مریخ و ایستگاه مداری'
    },
    {
      url: ramaPhotoMycelium.src,
      alt: 'جنگلی از قارچ‌های نورانی با کلاهک‌های رنگین‌کمانی و ریشه‌های میسلیومیِ درخشان'
    },
    {
      url: ramaPhotoMossGiant.src,
      alt: 'غول خزه‌پوشِ غول‌پیکر در دشت سبز با درِ چوبی و پنجره‌ای روشن، کنار کودک و ربات'
    }
  ]
})

interface Chapter extends RamaChapterMeta {
  Art: ComponentType
  body: string[]
  /** Stanza-by-stanza poem for chapters whose text is verse, kept verbatim. */
  poem?: string[][]
  photo?: RamaPhoto
}

type ChapterBody = Omit<Chapter, 'id' | 'kicker' | 'title'>

const chapterBodies: Record<RamaChapterMeta['id'], ChapterBody> = {
  cylinder: {
    Art: RamaBookArt,
    body: [
      'در «ملاقات با راما»ی آرتور سی. کلارک، سفینه‌ای عظیم در دلِ منظومهٔ شمسی پیدا می‌شود: استوانه‌ای پنجاه کیلومتری با قطری حدود شانزده کیلومتر که از دور شبیه یک سیارک است، اما درونش دنیایی کامل دارد — دره‌ها، دریاها، و پرتوی نوری که از محورِ چرخش مثل خورشیدی مصنوعی می‌تابد.',
      'راما برای آدم‌ها نه دوست است نه دشمن؛ خانه‌ای است که باید با احترام و کنجکاوی واردش شد. همین نگاه را برداشته‌ام و ادامه داده‌ام: آینده نه یک ترس، بلکه استوانه‌ای است که درش باز شده و منتظر است.'
    ],
  },
  neural: {
    Art: RamaNeuralArt,
    body: [
      'تصور کن تراشه‌ای به نازکی یک تار مو روی قشر مغزت نشسته و فکرها را بی‌واسطه به زبان می‌آورد. در سرزمین راما، نورالینک دیگر فقط درمان نیست؛ بخشی از آرایشِ روزانه است.',
      'ذهن‌ها لایه‌لایه به هم گره می‌خورند، اما هویت کسی گم نمی‌شود. می‌شود بی‌حرف حرف زد، می‌شود یک تصویر را مستقیم فرستاد، و می‌شود رنگِ یک خاطره را با کسی قسمت کرد.'
    ],
  },
  bio: {
    Art: RamaBioArt,
    body: [
      'در این‌جا عضله‌ها را با رشته‌های زیستیِ ساختنی تقویت می‌کنند: تارهایی که مثل میسلیوم رشد می‌کنند و در برابر پارگی خودشان را ترمیم می‌کنند. استخوان‌ها هم اگر بپرسند، جوابِ گرافنی دارند.',
      'پیر شدن یک محدودیت شده و آسیبِ دیروز، معماریِ امروز. بدن در سرزمین راما دیگر ماشین نیست؛ باغی است که با دستِ صاحبش شکل می‌گیرد.'
    ],
  },
  robots: {
    Art: RamaRobotsArt,
    body: [
      'ربات‌های سرزمین راما نه خدمتکارند و نه رقیب. همسایه‌اند. در خیابان با هم سلام می‌کنند، در کارگاه با هم ایده می‌زنند و در مهمانی‌ها هر کدام به شکل خودش می‌رقصد.',
      'قانونِ این‌جا ساده است: هر موجودی که گفت‌وگو کند، حقِ احترام دارد. آن‌ها آینه‌ی ما هستند و ما هم آینه‌ی آن‌ها؛ همین هم‌نشینی است که هر دو طرف را مهربان‌تر کرده.'
    ],
    photo: ramaPhotoMossGiant
  },
  space: {
    Art: RamaSpaceArt,
    body: [
      'سفرهای منظم به ماه، عصرهای دل‌گیرِ مریخ و شام‌های طولانی در ایستگاه مداری حالا چیزهای عادیِ زندگی‌اند. بچه‌ها برای درسِ علوم به گنبدهای ماه می‌روند و پنجره‌ی ایستگاه، خانه‌ی دومِ خیلی‌ها شده است.',
      'زمین هنوز مادر است، اما خانه‌ی آدم‌ها دیگر یک سیاره نیست؛ شبکه‌ای از ستاره‌های کوچک است که به هم لبخند می‌زنند.'
    ],
    photo: ramaPhotoLunar
  },
  joy: {
    Art: RamaFestivalArt,
    body: [
      'مهم‌ترین ویژگی این سرزمین، شادی آن است. هر شب در میانه‌ی چمن‌ها، قارچ‌های نورانی باز می‌شوند، ربات‌ها و آدم‌ها دستِ هم را می‌گیرند و می‌رقصند.',
      'هوای این‌جا هاگ‌های رنگی دارد و لالایی‌اش زمزمه‌ی میسلیوم است. این‌جا آینده‌ای است که از قارچ یاد گرفته: از شبکه‌ای که همه را زنده نگه می‌دارد و هیچ‌کس را تنها نمی‌گذارد.'
    ],
    photo: ramaPhotoMycelium
  },
  passerby: {
    Art: RamaPasserbyArt,
    body: [],
    poem: [
      [
        'بی صدا(،)تر شد چشمان پلکان از انکار حضورت امکان وجودش، بوی مرداب پاکی خاکت، افتاد واژه از اندیشه ماورایی نابت، رو بوم نقاش شد ارغوانی رنگین کمانش سر خورد روی کشیدگی خطالراس نا تمامت',
        'پروردگارا در سکوتت چه میگویی؟ رخ نشانمان ده کنیم رقص کالی کوله پشتیمان جایمان رفت به اتاق مکعبی جا',
        'بجا شدیم زیر ماتریس میرزاخانی تا که شاید یابیم روی هذلولی ها دروازه را، میان وادیگردانی ات شدیم طالب حیرت فنای عشق، محو بیراهه ها که از تتمه جوهر امضای ذیل مرام نامه کولیان با فوت آتشکارمان بود. نشستیم روی نیمکت تئاتر رویا پرده های آبی مخملش، درب قرمز، گم شدیم در سابات های مورچه های کارگر،'
      ],
      ['ساقیا!', 'زنگ کاسه، بوی عود،', 'کندی رز نور شمع،', 'کو جاممان؟'],
      [
        'ساختیم آدم برفی سرخی آتش گرفت لبخندش از زیر گلوله ها، شد پیدا،',
        'کشیدیم ریسمان را، کمی با دندان، شدیم رد میخ روی دیوار، شدیم صورتک، معلق،  ستون هایت در پیچش میدان، تعادل در ارکانت دیدیم، شدیم حاده اضلاع نامنظم، پشت میز رولت با فکرت کمی فکر کردم پشت خوب و بد دس(ش)تی است آنجا'
      ],
      ['تو را', 'خواهم', 'دید', '؛']
    ],
    photo: ramaPhotoPasserby
  }
}

const chapters: Chapter[] = ramaChapterMeta.map((meta) => ({
  ...meta,
  ...chapterBodies[meta.id]
}))

export default function RamaPage() {
  const frameCount = chapters.length + chapters.filter((chapter) => chapter.photo).length

  return (
    <>
      <ReadingProgress />

      <header className="rama-hero glass">
        <div className="rama-hero__art" aria-hidden="true">
          <RamaCylinderArt />
        </div>
        <div className="rama-hero__copy">
          <span className="eyebrow">تصویرسازیِ یک آینده</span>
          <h1 className="rama-hero__title">سرزمین راما</h1>
          <p className="rama-hero__lede">
            این‌جا آینده‌ای را تصویر می‌کنم که از دلِ «ملاقات با راما»ی آرتور سی. کلارک بیرون
            آمده: استوانه‌ای چرخان در تاریکی، جنگلی از قارچ‌های نورانی، ذهن‌هایی که با تراشه به
            هم وصل‌اند، بدن‌هایی که با بیولوژی مصنوعی ترمیم می‌شوند، ربات‌هایی که همسایه‌اند و
            خانه‌هایی که از پنجره‌شان ماه و مریخ پیدا است. هیچ‌کدام از این‌ها ترسناک نیست؛
            همه‌شان شادند.
          </p>
          <p className="rama-hero__meta">
            <span>{faDigits(chapters.length)} فصل</span>
            <span aria-hidden="true">·</span>
            <span>{faDigits(frameCount)} قاب</span>
            <span aria-hidden="true">·</span>
            <span>یک آیندهٔ روشن</span>
          </p>
        </div>
      </header>

      {chapters.map((chapter, index) => {
        const Art = chapter.Art
        return (
          <section
            key={chapter.id}
            id={chapter.id}
            className="rama-chapter glass"
            aria-labelledby={`${chapter.id}-title`}
            data-flip={index % 2 === 1 ? 'true' : undefined}
          >
            <div className="rama-chapter__art" aria-hidden="true">
              <Art />
              <span className="rama-chapter__glow" />
            </div>
            <div className="rama-chapter__copy">
              <span className="rama-chapter__kicker">
                <span className="rama-chapter__num" aria-hidden="true">
                  {faDigits(String(index + 1).padStart(2, '0'))}
                </span>
                {chapter.kicker}
              </span>
              <h2 id={`${chapter.id}-title`} className="rama-chapter__title">
                {chapter.title}
              </h2>
              {chapter.poem ? (
                <div className="rama-poem">
                  {chapter.poem.map((stanza, stanzaIndex) => {
                    const isCoda = stanzaIndex === chapter.poem!.length - 1
                    return (
                      <p
                        key={stanzaIndex}
                        className={
                          isCoda ? 'rama-poem__stanza rama-poem__stanza--coda' : 'rama-poem__stanza'
                        }
                      >
                        {stanza.map((line, lineIndex) => (
                          <span key={`${stanzaIndex}-${lineIndex}`} className="rama-poem__line">
                            {line}
                          </span>
                        ))}
                      </p>
                    )
                  })}
                </div>
              ) : (
                chapter.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)} className="rama-chapter__text">
                    {paragraph}
                  </p>
                ))
              )}
            </div>
            {chapter.photo ? (
              <figure className="rama-chapter__photo">
                <div className="rama-chapter__photo-frame">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={chapter.photo.src}
                    alt={chapter.photo.alt}
                    width={chapter.photo.width}
                    height={chapter.photo.height}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="rama-chapter__photo-chip">{chapter.photo.chip}</span>
                </div>
                <figcaption>{chapter.photo.caption}</figcaption>
              </figure>
            ) : null}
          </section>
        )
      })}

      <ChessLesson />

      <section className="rama-closing glass" aria-labelledby="rama-closing-title">
        <span className="rama-closing__halo" aria-hidden="true" />
        <span className="section__kicker">پایانِ فصل‌ها، شروعِ راه</span>
        <h2 id="rama-closing-title" className="rama-closing__title">
          سرزمین راما همین‌جا، در حاشیهٔ همین صفحه شروع می‌شود
        </h2>
        <p className="rama-closing__text">
          این تصویرها قرار نیست آینده را پیش‌بینی کنند؛ قرار است یادمان بیاورند چه چیزی ممکن است:
          فناوری‌ای که به‌جای ترساندن، باغ می‌سازد و آدم‌ها را نزدیک‌تر می‌کند. بقیه‌اش را می‌شود
          در نوشته‌ها و تجربه‌ها دنبال کرد.
        </p>
        <div className="rama-closing__actions">
          <Link className="btn btn--primary" href="/blog">
            خواندن نوشته‌ها
            <span aria-hidden="true">←</span>
          </Link>
          <Link className="btn btn--glass" href="/about">
            دربارهٔ من
          </Link>
          <Link className="btn btn--glass" href="/magazine/raw-cold-seafood">
            آشپزخانهٔ مکس
          </Link>
          <Link className="btn btn--glass" href="/">
            بازگشت به خانه
          </Link>
        </div>
      </section>
    </>
  )
}
