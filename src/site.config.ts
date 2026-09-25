import type { CardListData, Config, IntegrationUserConfig, ThemeUserConfig } from 'astro-pure/types'

export const theme = {
  // === Basic configuration ===
  /** Title for your website. Will be used in metadata and as browser tab title. */
  title: 'سوله ۵۷',
  /** Will be used in index page & copyright declaration */
  author: 'سوله ۵۷',
  /** Description metadata for your website. Can be used in page metadata. */
  description: 'سوله ۵۷؛ یادداشت‌هایی درباره ذهن، آگاهی، سفرهای درونی و تجربه‌های زیسته.',
  /** The default favicon for your site which should be a path to an image in the `public/` directory. */
  favicon: '/favicon/favicon.ico',
  /** Specify the default language for this site. */
  locale: {
    lang: 'fa-IR',
    attrs: 'fa_IR',
    // Date locale
    dateLocale: 'fa-IR',
    dateOptions: {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }
  },
  /** Set a logo image to show in the homepage. */
  logo: {
    src: 'src/assets/avatar.png',
    alt: 'Avatar'
  },

  // === Global configuration ===
  titleDelimiter: '•',
  prerender: true,
  npmCDN: 'https://cdn.jsdelivr.net/npm',

  head: [],
  customCss: ['/styles/persian-fonts.css'],

  /** Configure the header of your site. */
  header: {
    menu: [
      { title: 'هذیان', link: '/blog' },
      { title: 'پروژه‌ها', link: '/projects' },
      { title: 'ران‌بوک', link: '/runbook' },
      { title: 'آوا', link: '/voice' },
      { title: 'نقاشی‌ها', link: '/drawings' },
      { title: 'پرتره', link: '/portrait' },
      { title: 'سفرها', link: '/trips' },
      { title: 'استایل', link: '/fashion' },
      { title: 'من کیستم؟', link: '/about' },
      { title: 'دونیت', link: '/donate' }
    ]
  },

  /** Configure the footer of your site. */
  footer: {
    // Year format
    year: `© ${new Date().getFullYear()}`,
    // year: `© 2019 - ${new Date().getFullYear()}`,
    links: [],
    /** Enable displaying a “Astro & Pure theme powered” link in your site’s footer. */
    credits: true,
    newsletter: {
      title: 'دریافت به‌روزرسانی‌ها',
      placeholder: 'ایمیل شما',
      action: '',
      buttonLabel: 'ثبت'
    },
    // Record of platform -> profile URL (astro-pure's SocialLinksSchema).
    // Previously an array of {icon,label,href} objects, which does not match
    // the package's schema (record of enum platform -> url string) and
    // rendered broken/missing footer social icons.
    social: {
      github: 'https://github.com/massoudsh',
      telegram: 'https://t.me/massoudshemirani',
      linkedin: 'https://www.linkedin.com/in/massoudshemirani/'
    }
  },

  content: {
    externalLinks: {
      content: ' ↗',
      properties: { style: 'user-select:none' }
    },
    /** Blog page size for pagination (optional) */
    blogPageSize: 8,
    // Currently support weibo, x, bluesky
    share: []
  }
} as ThemeUserConfig

export const integ: IntegrationUserConfig = {
  // Links management
  // See: https://astro-pure.js.org/docs/integrations/links
  links: {
    logbook: [
      { date: '2025-01-15', content: 'انتشار نسخه نخست «سوله ۵۷».' },
      { date: '2025-01-16', content: 'بازنویسی ساختار وبلاگ و آماده‌سازی نسخه فارسی.' }
    ],
    applyTip: [
      { name: 'نام', val: theme.title },
      { name: 'توضیح', val: theme.description || 'وبلاگ شخصی' },
      { name: 'پیوند', val: 'https://massoud.dev' },
      { name: 'آواتار', val: '/favicon/favicon.ico' }
    ]
  },
  // Enable page search function
  pagefind: true,
  // Add a random quote to the footer (default on homepage footer)
  // See: https://astro-pure.js.org/docs/integrations/advanced#web-content-render
  quote: {
    // Local quote endpoint to avoid external network requirements.
    server: '/api/quote.json',
    target: `(data) => (data && data.quote) || 'کنجکاو بمان و ادامه بده.'`
  },
  // UnoCSS typography
  // See: https://unocss.dev/presets/typography
  typography: {
    class: 'prose text-base text-muted-foreground',
    // The style of blockquote font, normal or italic (default to italic in typography)
    blockquoteStyle: 'italic',
    // The style of inline code block, code or modern (default to code in typography)
    inlineCodeBlockStyle: 'modern'
  },
  // A lightbox library that can add zoom effect
  // See: https://astro-pure.js.org/docs/integrations/others#medium-zoom
  mediumZoom: {
    enable: true, // disable it will not load the whole library
    selector: '.prose .zoomable',
    options: {
      className: 'zoomable'
    }
  },
  // Comment system
  waline: {
    enable: false,
    // Server service link
    server: '',
    // Refer https://waline.js.org/en/guide/features/emoji.html
    emoji: [],
    // Refer https://waline.js.org/en/reference/client/props.html
    additionalConfigs: {}
  }
}

export const terms: CardListData = {
  title: 'Terms content',
  list: [
    {
      title: 'Privacy Policy',
      link: '/terms/privacy-policy'
    },
    {
      title: 'Terms and Conditions',
      link: '/terms/terms-and-conditions'
    },
    {
      title: 'Copyright',
      link: '/terms/copyright'
    },
    {
      title: 'Disclaimer',
      link: '/terms/disclaimer'
    }
  ]
}

const config = { ...theme, integ } as Config
export default config
