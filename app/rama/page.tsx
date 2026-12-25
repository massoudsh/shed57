import type { Metadata } from 'next'
import Link from 'next/link'
import type { ComponentType } from 'react'
import {
  RamaBioArt,
  RamaBookArt,
  RamaCylinderArt,
  RamaFestivalArt,
  RamaNeuralArt,
  RamaRobotsArt,
  RamaSpaceArt
} from '@/components/RamaArt'
import { ReadingProgress } from '@/components/ReadingProgress'
import { faDigits } from '@/lib/persian'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'سرزمین راما',
  description:
    'تصویرسازی یک آیندهٔ شاد از دلِ «ملاقات با راما»: استوانه‌ای چرخان، قارچ‌های نورانی، نورالینک، بیولوژی مصنوعی، ربات‌های همسایه و خانه‌هایی در ماه و مریخ.',
  path: '/rama',
  images: [
    {
      url: '/rama/lunar-life.jpg',
      alt: 'آدم‌ها و ربات‌های خندان روی ماه، با زمین در آسمان، مستعمرهٔ مریخ و ایستگاه مداری'
    },
    {
      url: '/rama/mycelium-neural.jpg',
      alt: 'جنگلی از قارچ‌های نورانی با کلاهک‌های رنگین‌کمانی و ریشه‌های میسلیومیِ درخشان'
    }
  ]
})

interface ChapterPhoto {
  src: string
  width: number
  height: number
  alt: string
  chip: string
  caption: string
}

interface Chapter {
  id: string
  kicker: string
  title: string
  Art: ComponentType
  body: string[]
  notes: string[]
  photo?: ChapterPhoto
}

const chapters: Chapter[] = [
  {
    id: 'cylinder',
    kicker: 'فصل یکم · کتاب',
    title: 'استوانه‌ای که از تاریکی آمد',
    Art: RamaBookArt,
    body: [
      'در «ملاقات با راما»ی آرتور سی. کلارک، سفینه‌ای عظیم در دلِ منظومهٔ شمسی پیدا می‌شود: استوانه‌ای پنجاه کیلومتری با قطری حدود شانزده کیلومتر که از دور شبیه یک سیارک است، اما درونش دنیایی کامل دارد — دره‌ها، دریاها، و پرتوی نوری که از محورِ چرخش مثل خورشیدی مصنوعی می‌تابد.',
      'راما برای آدم‌ها نه دوست است نه دشمن؛ خانه‌ای است که باید با احترام و کنجکاوی واردش شد. همین نگاه را برداشته‌ام و ادامه داده‌ام: آینده نه یک ترس، بلکه استوانه‌ای است که درش باز شده و منتظر است.'
    ],
    notes: ['طول ۵۰ کیلومتر، قطر ۱۶ کیلومتر', 'پرتوِ نور از محور چرخش', 'ناشناس، اما آشنا']
  },
  {
    id: 'neural',
    kicker: 'فصل دوم · نورالینک',
    title: 'ذهنی که سیم‌کشیِ نو دارد',
    Art: RamaNeuralArt,
    body: [
      'تصور کن تراشه‌ای به نازکی یک تار مو روی قشر مغزت نشسته و فکرها را بی‌واسطه به زبان می‌آورد. در سرزمین راما، نورالینک دیگر فقط درمان نیست؛ بخشی از آرایشِ روزانه است.',
      'ذهن‌ها لایه‌لایه به هم گره می‌خورند، اما هویت کسی گم نمی‌شود. می‌شود بی‌حرف حرف زد، می‌شود یک تصویر را مستقیم فرستاد، و می‌شود رنگِ یک خاطره را با کسی قسمت کرد.'
    ],
    notes: ['افکارِ قابل‌ارسال', 'حفظِ هویت و کرامتِ ذهن', 'زبانِ تصویریِ مشترک']
  },
  {
    id: 'bio',
    kicker: 'فصل سوم · بیولوژی مصنوعی',
    title: 'بدنی که خودش را از نو می‌سازد',
    Art: RamaBioArt,
    body: [
      'در این‌جا عضله‌ها را با رشته‌های زیستیِ ساختنی تقویت می‌کنند: تارهایی که مثل میسلیوم رشد می‌کنند و در برابر پارگی خودشان را ترمیم می‌کنند. استخوان‌ها هم اگر بپرسند، جوابِ گرافنی دارند.',
      'پیر شدن یک محدودیت شده و آسیبِ دیروز، معماریِ امروز. بدن در سرزمین راما دیگر ماشین نیست؛ باغی است که با دستِ صاحبش شکل می‌گیرد.'
    ],
    notes: ['فیبرهای میسلیومیِ قابل ترمیم', 'رشد به‌جای تعویض']
  },
  {
    id: 'robots',
    kicker: 'فصل چهارم · ربات‌ها',
    title: 'همسایه‌های مهربان',
    Art: RamaRobotsArt,
    body: [
      'ربات‌های سرزمین راما نه خدمتکارند و نه رقیب. همسایه‌اند. در خیابان با هم سلام می‌کنند، در کارگاه با هم ایده می‌زنند و در مهمانی‌ها هر کدام به شکل خودش می‌رقصد.',
      'قانونِ این‌جا ساده است: هر موجودی که گفت‌وگو کند، حقِ احترام دارد. آن‌ها آینه‌ی ما هستند و ما هم آینه‌ی آن‌ها؛ همین هم‌نشینی است که هر دو طرف را مهربان‌تر کرده.'
    ],
    notes: ['همکاری، نه فرمان‌بری', 'احترام متقابل و شفافیت']
  },
  {
    id: 'space',
    kicker: 'فصل پنجم · ماه و مریخ',
    title: 'خانه‌های بالا و دور',
    Art: RamaSpaceArt,
    body: [
      'سفرهای منظم به ماه، عصرهای دل‌گیرِ مریخ و شام‌های طولانی در ایستگاه مداری حالا چیزهای عادیِ زندگی‌اند. بچه‌ها برای درسِ علوم به گنبدهای ماه می‌روند و پنجره‌ی ایستگاه، خانه‌ی دومِ خیلی‌ها شده است.',
      'زمین هنوز مادر است، اما خانه‌ی آدم‌ها دیگر یک سیاره نیست؛ شبکه‌ای از ستاره‌های کوچک است که به هم لبخند می‌زنند.'
    ],
    notes: ['گنبدهای ماه و باغ‌های مریخ', 'ایستگاه مداری، خانهٔ دوم'],
    photo: {
      src: '/rama/lunar-life.jpg',
      width: 1536,
      height: 1024,
      alt: 'تصویرسازی رنگی از آدم‌ها و ربات‌های خندان که روی ماه نشسته‌اند و دست تکان می‌دهند؛ زمین در آسمان بالا آمده، مستعمرهٔ مریخ با گنبدهای شیشه‌ای و باغ‌های سبز پیداست و ایستگاه فضایی چرخ‌دار بالای سرشان می‌چرخد.',
      chip: 'ماه · مریخ · ایستگاه',
      caption:
        'زمین از افقِ ماه بالا آمده، آدم‌ها و ربات‌ها روی شن‌های ماه نشسته‌اند و دست تکان می‌دهند؛ آن‌طرف‌تر مریخ با گنبدهای شیشه‌ای و باغ‌های سبزش پیداست و بالای سرِ همه، ایستگاه چرخ‌دار میان نوارهای رنگینِ آسمان می‌چرخد.'
    }
  },
  {
    id: 'joy',
    kicker: 'فصل ششم · شادی',
    title: 'رقص زیرِ قارچ‌های نورانی',
    Art: RamaFestivalArt,
    body: [
      'مهم‌ترین ویژگی این سرزمین، شادی آن است. هر شب در میانه‌ی چمن‌ها، قارچ‌های نورانی باز می‌شوند، ربات‌ها و آدم‌ها دستِ هم را می‌گیرند و می‌رقصند.',
      'هوای این‌جا هاگ‌های رنگی دارد و لالایی‌اش زمزمه‌ی میسلیوم است. این‌جا آینده‌ای است که از قارچ یاد گرفته: از شبکه‌ای که همه را زنده نگه می‌دارد و هیچ‌کس را تنها نمی‌گذارد.'
    ],
    notes: ['جشنِ شبانهٔ میسلیوم', 'شادی، معیارِ نهایی'],
    photo: {
      src: '/rama/mycelium-neural.jpg',
      width: 1280,
      height: 960,
      alt: 'جنگلی از قارچ‌های نورانی با کلاهک‌های رنگین‌کمانی و طرح‌های مارپیچی؛ رشته‌های میسلیومی زیر خاک مثل شبکهٔ نورون‌ها و مدارهای الکتریکی می‌درخشند و حباب‌های شبنم میانشان معلق‌اند.',
      chip: 'شبِ میسلیوم',
      caption:
        'کلاهک‌ها طرح‌های رنگین‌کمانی دارند و رشته‌های میسلیومی زیرِ خاک مثل نورون‌ها و مدارها به هم گره خورده‌اند؛ حباب‌های شبنم نور را می‌شکنند و آسمان پر از هاگ و ستاره است.'
    }
  }
]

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

      <nav className="rama-toc" aria-label="فصل‌های سرزمین راما">
        {chapters.map((chapter, index) => (
          <a key={chapter.id} href={`#${chapter.id}`} className="rama-toc__item">
            <span className="rama-toc__num" aria-hidden="true">
              {faDigits(String(index + 1).padStart(2, '0'))}
            </span>
            {chapter.title}
          </a>
        ))}
      </nav>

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
              {chapter.body.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="rama-chapter__text">
                  {paragraph}
                </p>
              ))}
              <ul className="rama-chapter__notes">
                {chapter.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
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
          <Link className="btn btn--glass" href="/">
            بازگشت به خانه
          </Link>
        </div>
      </section>
    </>
  )
}
