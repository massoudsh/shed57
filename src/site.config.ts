import type { CardListData, Config, IntegrationUserConfig, ThemeUserConfig } from 'astro-pure/types'

export const theme: ThemeUserConfig = {
  // === Basic configuration ===
  /** Title for your website. Will be used in metadata and as browser tab title. */
  title: 'سوله ۵۷',
  /** Will be used in index page & copyright declaration */
  author: 'سوله ۵۷',
  /** Description metadata for your website. Can be used in page metadata. */
  description:
    'سوله ۵۷؛ یادداشت‌هایی درباره ذهن، آگاهی، سفرهای درونی و تجربه‌های زیسته.',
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

  // Still in test
  head: [
    /* Telegram channel */
    // {
    //   tag: 'meta',
    //   attrs: { name: 'telegram:channel', content: '@cworld0_cn' },
    //   content: ''
    // }
  ],
  customCss: ['/styles/persian-fonts.css'],

  /** Configure the header of your site. */
  header: {
    menu: [
      { title: 'وبلاگ', link: '/blog' },
      { title: 'پروژه‌ها', link: '/projects' },
      { title: 'چارچوب 18 ساعته', link: '/framework' },
      { title: 'مرام نامه شرکا', link: '/partners-handbook' },
      { title: 'صدای', link: '/voice' },
      { title: 'نقاشی‌ها', link: '/drawings' },
      { title: 'مد و فشن', link: '/fashion' },
      { title: 'حمایت مالی', link: '/sponsorship' },
      { title: 'درباره', link: '/about' }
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
    /** Optional details about the social media accounts for this site. */
    social: {
      github: 'https://github.com/massoudsh'
    }
  },

  content: {
    externalLinksContent: ' ↗',
    /** Blog page size for pagination (optional) */
    blogPageSize: 8,
    externalLinkArrow: true, // show external link arrow
    // Currently support weibo, x, bluesky
    share: []
  }
}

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
    target: `(data) => (data && data.quote) || 'Stay curious and keep shipping.'`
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
