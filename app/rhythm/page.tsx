import type { Metadata } from 'next'
import { RhythmBoard } from '@/components/RhythmBoard'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'ریتم روز',
  description:
    'برنامهٔ ۱۷ ساعتهٔ روز از پنج صبح تا ده شب: روزهٔ ۱۲:۱۲، یوگا، کتاب؛ از پنج عصر تفریحات روز تمام و ابزارهای دیجیتال سایلنت، و شب بدون گوشی با کتاب همراه — با تیک روزانه، یادداشت و ویرایش برنامه.',
  path: '/rhythm'
})

export default function RhythmPage() {
  return (
    <>
      <header className="page-head">
        <span className="eyebrow">۱۷ ساعت</span>
        <h1 className="page-head__title">ریتم روز</h1>
        <p className="page-head__lede">
          روز از پنج صبح تا ده شب. این صفحه زنده است: بلوک جاری و پنجرهٔ غذا را نشان می‌دهد،
          هر روز تیک می‌خورد و یادداشت نگه می‌دارد، و اگر ریتم با زندگی جور نبود همین‌جا
          عوضش می‌کنی. از پنج عصر به بعد اما قاعده ثابت است: تفریحات روز تمام، همهٔ ابزارهای
          دیجیتال سایلنت؛ و شب گوشی و هیچ چیز دیگری کنار تو نیست جز کتابی که همراه برداشته‌ای.
        </p>
      </header>

      <RhythmBoard />
    </>
  )
}
