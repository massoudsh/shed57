import type { Metadata } from 'next'
import Link from 'next/link'
import { ChefMaxSeafoodHero } from '@/components/ChefMaxArt'
import { ChefMaxDressingArt, ChefMaxSliceArt } from '@/components/ChefMaxSteps'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'ماهیِ سردِ خام، به روایت سرآشپز مکس',
  description:
    'سرآشپز مکس، آشپزِ سرزمین راما، بشقابِ ماهیِ سردِ خام را مرحله‌به‌مرحله روایت می‌کند: انتخاب ماهی، برشِ مورب، تختِ یخ، سسِ مرکبات و لحظهٔ آخری که باید سرو شود.',
  path: '/magazine/raw-cold-seafood',
  type: 'article'
})

interface Ingredient {
  name: string
  amount: string
  note: string
}

interface IngredientGroup {
  title: string
  items: Ingredient[]
}

const ingredientGroups: IngredientGroup[] = [
  {
    title: 'ماهی و بسترِ سرد',
    items: [
      {
        name: 'فیلهٔ ماهی سفیدِ گوشت‌سفت (سیباس، دورادو یا قزل‌آلای پرورشیِ درجهٔ ساشیمی)، بدون پوست و استخوان',
        amount: '۵۰۰ گرم',
        note: 'چهار قطعهٔ ۱۲۵ گرمی؛ تازهٔ روز یا منجمدِ استاندارد که در یخچال و نه در آبِ گرم ذوب شده باشد.'
      },
      {
        name: 'یخ خردشده',
        amount: '۲ کیلوگرم',
        note: 'برای بسترِ بشقاب و سرد نگه داشتنِ ظرف؛ آبِ ذوب‌شده نباید با ماهی تماس پیدا کند.'
      },
      {
        name: 'بشقاب سنگی یا فلزیِ ضخیم',
        amount: '۱ عدد',
        note: 'دست‌کم ۱۵ دقیقه پیش از سرو در فریزر بماند تا از دور هم سرد حس شود.'
      },
      {
        name: 'دستمالِ کتانِ تمیز',
        amount: '۲ عدد',
        note: 'برای کشیدنِ رطوبتِ سطحِ فیله پیش از برش، تا تیغه نلغزد.'
      }
    ]
  },
  {
    title: 'سس و چاشنی',
    items: [
      { name: 'سس سویای کم‌نمک', amount: '۴ قاشق غذاخوری (۶۰ میلی‌لیتر)', note: 'پایهٔ نمک و اومامی؛ کم‌نمک باشد تا طعمِ ماهی پوشیده نشود.' },
      { name: 'آب‌لیموی تازه', amount: '۳ قاشق غذاخوری (۴۵ میلی‌لیتر)', note: 'تازه گرفته شده، بیِ پوست و هسته.' },
      { name: 'آبِ لایمِ تازه', amount: '۲ قاشق غذاخوری (۳۰ میلی‌لیتر)', note: 'برای عطرِ سبز و کمی تلخیِ مرکباتی.' },
      { name: 'سرکهٔ برنج', amount: '۱ قاشق چای‌خوری (۵ میلی‌لیتر)', note: 'به سس، بدنه و روشنی می‌دهد.' },
      { name: 'شکر', amount: '۱/۲ قاشق چای‌خوری (۳ گرم)', note: 'فقط برای گرد کردنِ ترشی؛ باید کامل در سس حل شود.' },
      { name: 'روغن کنجد بوداده', amount: '۱ قاشق چای‌خوری (۵ میلی‌لیتر)', note: 'در انتها اضافه می‌شود، نه از اول، تا عطرش نرود.' },
      { name: 'پوستِ رنده‌شدهٔ لایم', amount: '۱ قاشق چای‌خوری (۲ گرم)', note: 'فقط لایهٔ سبز؛ سفیدیِ تلخ زیرِ پوست را رنده نکنید.' }
    ]
  },
  {
    title: 'برش و تزئین',
    items: [
      { name: 'پیاز قرمز', amount: '۱/۴ عدد بزرگ (۳۰ گرم)', note: 'خلالِ باریک؛ ده دقیقه در آبِ یخ بماند تا تلخی‌اش برود.' },
      { name: 'چیلی قرمزِ تازه', amount: '۱ عدد کوچک (۵ گرم)', note: 'حلقه‌های نازک، بیِ دانه.' },
      { name: 'ریحان، گشنیز و پیازچه', amount: 'از هر کدام ۱۰ گرم (جمعاً ۳۰ گرم)', note: 'برگ‌ها سالم و کاملاً خشک باشند.' },
      { name: 'کنجد بوداده', amount: '۱ قاشق چای‌خوری (۵ گرم)', note: 'در ماهیتابهٔ خشک تا فقط عطر بگیرد.' },
      { name: 'فلفلِ تازه‌کوبیده', amount: '۱/۴ قاشق چای‌خوری (۰٫۵ گرم)', note: 'همان لحظهٔ سرو کوبیده شود.' },
      { name: 'لیموترش و لایم', amount: '۱ عدد از هر کدام', note: 'برای آبِ سس و چرخ‌های تزئین.' }
    ]
  }
]

interface Step {
  num: string
  title: string
  paragraphs: string[]
  tip?: string
  art?: 'slice' | 'dressing'
}

const steps: Step[] = [
  {
    num: '۰۱',
    title: 'سردی، اولین ادویه است',
    paragraphs: [
      'مکس، گربهٔ نارنجیِ کت‌پوش، کلاهش را صاف می‌کند و می‌گوید: «این غذا با آتش شروع نمی‌شود؛ با سرما شروع می‌شود.» ماهی از ماهی‌فروشیِ مطمئن، با برچسبِ درجهٔ ساشیمی یا سوشی و منجمدشده بر اساس استانداردِ ایمنی غذایی می‌آید. اگر منجمد است، دست‌کم بیست‌وچهار ساعت، بی‌شتاب، در طبقهٔ پایین یخچال ذوب می‌شود.',
      'پیش از هر کاری، فیله را با دستمالِ کتان خشک می‌کند، تخته و چاقو را چند دقیقه در یخچال می‌گذارد و دست‌هایش را با آبِ سرد می‌شوید. دمای ماهی باید بین ۰ تا ۴ درجه بماند؛ در این حرارت، بافت گوشت جمع‌وجور می‌ماند و رطوبتِ اضافه، طعم را رقیق نمی‌کند.'
    ],
    tip: 'گرم‌ترین ابزارِ این آشپزخانه دستِ آشپز است؛ هر چه کمتر به ماهی دست بزنید، سردتر می‌ماند.'
  },
  {
    num: '۰۲',
    title: 'برشِ مورب، در یک حرکت',
    paragraphs: [
      'مکس چاقوی سرد و تیز را برمی‌دارد و فیله را با زاویهٔ سی تا چهل درجه می‌گذارد. هر برش، حدود پنج میلی‌متر ضخامت دارد و تیغه از پاشنه تا نوک، در یک حرکتِ پیوسته و بی‌رفت‌وبرگشت پایین می‌آید. بریدنِ آرام با فشارِ کم، لبهٔ گوشت را صاف و شفاف نگه می‌دارد؛ اگر تیغه را عقب‌جلو بکشید، تارهای نازکِ ماهی پاره می‌شوند و سطح، مات و دندانه‌دار می‌شود.',
      'برش‌ها را کنار می‌گذارد و تا لحظهٔ چیدمان، در سردترین قسمت یخچال نگه می‌دارد. «ماهیِ خام صبر نمی‌کند؛ آشپز است که باید صبر کند.»'
    ],
    tip: 'دستِ چپ را پشتِ تیغه خم کنید تا نوکِ انگشت‌ها از مسیر چاقو دور بماند؛ برشِ زیبا اول باید بی‌خطر باشد.',
    art: 'slice'
  },
  {
    num: '۰۳',
    title: 'تختِ یخ و بشقابِ سرد',
    paragraphs: [
      'بشقابِ سنگی یا فلزی پانزده دقیقه در فریزر می‌ماند. مکس یک لایه یخِ خردشده در سینیِ کم‌عمق می‌ریزد، یک دستمالِ کتانِ سرد روی آن پهن می‌کند و بعد برش‌ها را روی همین تختِ نرم می‌چیند. این دستمال دو کار می‌کند: ماهی را خشک نگه می‌دارد و اجازه می‌دهد سرما از زیر به برش‌ها برسد، بی‌آنکه آبِ ذوب‌شده با گوشت تماس پیدا کند.',
      'بشقاب نباید آن‌قدر یخ داشته باشد که برش‌ها را غرق کند؛ یخ باید پشتِ صحنه بماند، نه روی آن.'
    ],
    tip: 'یک لایه پارچهٔ تمیز یا کاغذ روغنیِ سرآشپز هم کار می‌کند؛ هرگز مشمع یا کیسهٔ پلاستیکی را مستقیم روی ماهی نگذارید.'
  },
  {
    num: '۰۴',
    title: 'چیدمانِ بادبزنی',
    paragraphs: [
      'برش‌ها را مثل بادبزن روی بشقاب می‌چیند: هر تکه کمی روی تکهٔ قبلی، با فاصله‌ای که هوا و سرما بتوانند بچرخند. بین دو طرف، چرخ‌های لیموترش و لایم می‌نشیند؛ خلالِ پیازِ قرمزِ سردشده، برگ‌های ریحان و گشنیز و چند حلقهٔ نازکِ چیلی کنارش جا می‌گیرند.',
      '«آدم‌ها فکر می‌کنند چیدمانِ بشقاب برای چشم است، اما راستش را بخواهید، من می‌خواهم سرما زیر هر تکه جریان داشته باشد؛ چیدمانِ برای چشم و چیدمانِ برای سرما، این‌جا یکی‌اند.»'
    ],
    tip: 'دو برش را روی هم فشار ندهید و سبزی‌ها را تا لحظهٔ آخر روی ماهی نریزید؛ آبِ برگ‌ها طعمِ گوشت را رقیق می‌کند.'
  },
  {
    num: '۰۵',
    title: 'سسِ مرکبات، به ترتیب',
    paragraphs: [
      'سس سویای کم‌نمک را با آبِ لیموترش و لایم، سرکهٔ برنج و شکر در کاسهٔ شیشه‌ای می‌گرداند تا شکر کامل حل شود. روغن کنجدِ بوداده را در آخرین ثانیه اضافه می‌کند و سس را با یک برشِ کوچکِ ماهی می‌چشد؛ اگر طعم تیز بود، کمی آبِ یخ می‌ریزد و اگر خنثی بود، یک قطره سویا.',
      'سس نباید ماهی را غرق کند؛ فقط یک لایهٔ نازک، مثل پرده‌ای روی برش‌ها، کافی است. بیشتر از این، طعمِ ماهی زیرِ سویا پنهان می‌شود و آن‌وقت دیگر بشقابِ سرد، بشقابِ سس است.'
    ],
    tip: 'سس را در ظرفِ مرغوب و بسته در یخچال یک شب بیشتر نگه ندارید؛ مرکباتِ تازه زود عطرشان را می‌برند.',
    art: 'dressing'
  },
  {
    num: '۰۶',
    title: 'لحظهٔ سرو، از همه مهم‌تر',
    paragraphs: [
      'این غذا در تنهایی جا نمی‌افتد؛ روی سفره می‌آید و بی‌سخن سرو می‌شود. مکس سس را از روی بشقاب، به‌آرامی و فقط چند قاشق، دور تا دورِ برش‌ها می‌گرداند، کنجد بوداده و فلفلِ تازه‌کوبیده را می‌پاشد، پوستِ رنده‌شدهٔ لایم را از بالا و آخر از همه سبزی‌ها را می‌نشاند.',
      'سرو باید پیش از ده دقیقه تمام شود؛ با یک جرعه نوشیدنیِ بسیار سرد، مثل ساکیِ خنک یا آبِ گازدار. «ماهیِ خام، سرما را بهانه می‌کند تا غنیمت باشد این چند لحظه؛ بعد از آن، دیگر سرما به کارش نمی‌آید.»'
    ],
    tip: 'این بشقاب هرگز پوشانده نمی‌شود؛ نه با پلاستیک، نه با درِ سینی. سرد و نفس‌کشیده سرِ میز بیاید.'
  }
]

const artMap = {
  slice: ChefMaxSliceArt,
  dressing: ChefMaxDressingArt
} as const

export default function RawColdSeafoodMagazinePage() {
  return (
    <article className="mag">
      <header className="mag-hero">
        <div className="mag-hero__inner">
          <span className="mag-hero__kicker">
            <span className="mag-hero__kicker-dot" aria-hidden="true" />
            مجلهٔ آشپزخانه · سرآشپز مکس
          </span>
          <h1 className="mag-hero__title">
            ماهیِ سردِ خام
            <span className="mag-hero__title-sub">به روایتِ سرآشپز مکس</span>
          </h1>
          <p className="mag-hero__lede">
            در سرزمین راما، مکس زیر قارچ‌های نورانی می‌رقصد؛ اما وقتی پیش‌بندِ آشپز را می‌بندد،
            یادمان می‌آورد که شادیِ واقعی از دست‌ها شروع می‌شود: از دستِ سرد، تیغهٔ تمیز و صبر.
            این، دستورِ کاملِ بشقابی است که او برای مهمان‌هایش سرِ میز می‌آورد.
          </p>
          <dl className="mag-facts">
            <div className="mag-fact">
              <dt>برای</dt>
              <dd>۴ نفر</dd>
            </div>
            <div className="mag-fact">
              <dt>زمانِ کار</dt>
              <dd>۲۵ دقیقه</dd>
            </div>
            <div className="mag-fact">
              <dt>سردکردن</dt>
              <dd>۱۵ دقیقه</dd>
            </div>
            <div className="mag-fact">
              <dt>دمای ماهی</dt>
              <dd>۰ تا ۴ درجه</dd>
            </div>
            <div className="mag-fact mag-fact--alert">
              <dt>پخت</dt>
              <dd>ندارد</dd>
            </div>
          </dl>
        </div>
        <figure className="mag-hero__figure">
          <ChefMaxSeafoodHero />
          <figcaption>
            بشقابِ سرد: برش‌های ماهی، تختِ یخ، چرخ‌های مرکبات و کاسهٔ سسِ سویا و مرکبات — با
            سرآشپز مکس، گربهٔ نارنجیِ کت‌پوش و کلاه‌دار، از پشتِ قاب.
          </figcaption>
        </figure>
      </header>

      <section className="mag-section mag-intro" aria-label="روایت سرآشپز مکس">
        <p className="mag-intro__quote">
          «ماهیِ سردِ خام، دستورِ پختنِ ماهی نیست؛ دستورِ رها کردنِ آن است از گرمای دستِ ما.»
        </p>
        <div className="mag-intro__copy">
          <p>
            مکس اول می‌گوید: «هر آشپزی می‌داند که بعضی خوراک‌ها با آتش ساخته می‌شوند و بعضی‌ها با
            سرما. این بشقاب، از آنِ سرماست.» همین‌جا، در آشپزخانهٔ راما، او شش مرحله را طوری
            روایت می‌کند که هر کدام یک قدمِ تعادلی است میان عطرِ دریا و تیزیِ مرکبات؛ نه چیزی
            بیش از آن، نه چیزی کم‌تر.
          </p>
          <p>
            هنگامِ آشپزی، این نکات را جدی بگیرید: ماهیِ خام باید از فروشندهٔ معتبر، با برچسبِ
            درجهٔ ساشیمی/سوشی و استانداردِ ایمنی غذایی تهیه شود. زنان باردار، کودکان، سالمندان و
            افرادی که سیستم ایمنی ضعیفی دارند بهتر است این غذا را نخورند. مکس می‌گوید: «احتیاط،
            بی‌مزگی نیست؛ ادبِ سرِ سفره است.»
          </p>
        </div>
      </section>

      <section className="mag-section" id="ingredients" aria-labelledby="mag-ingredients-title">
        <header className="mag-section__head">
          <span className="mag-section__num" aria-hidden="true">الف</span>
          <h2 id="mag-ingredients-title" className="mag-section__title">
            آنچه روی میز لازم است
          </h2>
          <p className="mag-section__lede">
            مقدارها برای چهار نفر نوشته شده‌اند. ترازو را روی صفر بگذارید، مواد را از پیش آماده
            کنید و بعد دست به ماهی ببرید — دیگر فرصتی برای گشتن در آشپزخانه نمی‌ماند.
          </p>
        </header>
        <div className="mag-ingredients">
          {ingredientGroups.map((group) => (
            <section key={group.title} className="mag-ing-group" aria-label={group.title}>
              <h3 className="mag-ing-group__title">{group.title}</h3>
              <table className="mag-table">
                <thead>
                  <tr>
                    <th scope="col">مادهٔ اولیه</th>
                    <th scope="col">مقدار</th>
                    <th scope="col">یادداشتِ مکس</th>
                  </tr>
                </thead>
                <tbody>
                  {group.items.map((item) => (
                    <tr key={item.name}>
                      <th scope="row" data-label="مادهٔ اولیه" className="mag-table__name">{item.name}</th>
                      <td data-label="مقدار" className="mag-table__amount">{item.amount}</td>
                      <td data-label="یادداشت" className="mag-table__note">{item.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          ))}
        </div>
      </section>

      <section className="mag-section" id="steps" aria-labelledby="mag-steps-title">
        <header className="mag-section__head">
          <span className="mag-section__num" aria-hidden="true">ب</span>
          <h2 id="mag-steps-title" className="mag-section__title">
            شش مرحله، از برفکِ یخچال تا سرِ میز
          </h2>
          <p className="mag-section__lede">
            هر مرحله را مکس با یک تصویر و یک تذکرِ کوچک همراه کرده است؛ همان‌ها که تجربهٔ آشپزخانه را
            از دستورِ کتاب جدا می‌کنند.
          </p>
        </header>
        <ol className="mag-steps">
          {steps.map((step, index) => {
            const Art = step.art ? artMap[step.art] : null
            return (
              <li key={step.num} className="mag-step">
                <div className="mag-step__copy">
                  <div className="mag-step__head">
                    <span className="mag-step__num" aria-hidden="true">{step.num}</span>
                    <h3 className="mag-step__title">{step.title}</h3>
                  </div>
                  {step.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 28)} className="mag-step__text">
                      {paragraph}
                    </p>
                  ))}
                  {step.tip ? (
                    <aside className="mag-tip">
                      <span className="mag-tip__label">تذکرِ مکس</span>
                      <p>{step.tip}</p>
                    </aside>
                  ) : null}
                </div>
                {Art ? (
                  <figure className="mag-step__figure">
                    <Art />
                    <figcaption>
                      {index === 1
                        ? 'مرحلهٔ برش: چاقوی سرد، تیغهٔ مورب، یک حرکتِ پیوسته.'
                        : 'مرحلهٔ سس: سویا و مرکبات، و روغن کنجد که آخر از همه می‌رسد.'}
                    </figcaption>
                  </figure>
                ) : null}
              </li>
            )
          })}
        </ol>
      </section>

      <section className="mag-outro" aria-labelledby="mag-outro-title">
        <span className="mag-outro__halo" aria-hidden="true" />
        <span className="mag-outro__kicker">حرفِ آخرِ مکس</span>
        <h2 id="mag-outro-title" className="mag-outro__title">
          سرما را بهانه کنیم؛ همین چند لحظه کافی است
        </h2>
        <p className="mag-outro__text">
          «در راما، زیر قارچ‌های نورانی می‌رقصیم و به ماهِ آبی نگاه می‌کنیم؛ اما بهترین فهمِ من از
          شادی، همین یک بشقابِ سرد است که با دست‌هایی تمیز ساخته شده و با شکمِ خالی پیش از آن که
          آب شود، با بقیه قسمت می‌شود.»
        </p>
        <div className="mag-outro__actions">
          <Link className="btn btn--primary" href="/rama">
            بازگشت به سرزمین راما
            <span aria-hidden="true">←</span>
          </Link>
          <Link className="btn btn--glass" href="/blog">
            نوشته‌ها
          </Link>
          <Link className="btn btn--glass" href="/">
            خانه
          </Link>
        </div>
      </section>
    </article>
  )
}
