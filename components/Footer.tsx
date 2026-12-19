import { site } from '@/lib/site'

export function Footer() {
  const year = new Date().getFullYear()
  const faYear = String(year).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)])

  return (
    <footer className="footer">
      <div className="footer__inner">
        <p style={{ margin: 0 }}>
          © {faYear} {site.author}
        </p>
        <div className="footer__links">
          <a href="/search">جست‌وجو</a>
          <a href="/feed.xml" type="application/rss+xml">خوراک RSS</a>
          {site.social.map((item) => (
            <a key={item.href} href={item.href} target="_blank" rel="noreferrer noopener">
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
