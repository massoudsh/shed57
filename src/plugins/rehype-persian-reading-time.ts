import type { Root } from 'hast'

// astro-pure's built-in remarkReadingTime plugin sets
// `frontmatter.minutesRead` to a hardcoded English string, e.g. "3 min".
// This rehype plugin runs after all remark plugins (remark -> hast -> rehype
// is a strict pipeline order), so it can safely rewrite that value into
// Persian for every place `render(post)` is called (single post page and
// the blog list's PostPreview, since both share this same markdown config).
const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']

function toPersianDigits(input: string): string {
  return input.replace(/[0-9]/g, (d) => persianDigits[Number(d)])
}

export default function rehypePersianReadingTime() {
  return (_tree: Root, file: { data?: { astro?: { frontmatter?: Record<string, unknown> } } }) => {
    const frontmatter = file.data?.astro?.frontmatter
    if (!frontmatter?.minutesRead) return

    const match = /(\d+)/.exec(String(frontmatter.minutesRead))
    if (!match) return

    frontmatter.minutesRead = `${toPersianDigits(match[1])} دقیقه مطالعه`
  }
}
