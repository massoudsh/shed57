import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="page-head">
      <h1 className="page-head__title">پیدا نشد</h1>
      <p className="page-head__lede">این صفحه وجود ندارد یا جابه‌جا شده است.</p>
      <div className="hero__actions">
        <Link className="btn btn--primary" href="/">
          بازگشت به خانه
        </Link>
        <Link className="btn btn--glass" href="/blog">
          نوشته‌ها
        </Link>
      </div>
    </section>
  )
}
