import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import { slugifyHeading } from '@/lib/reading'

interface MarkdownContentProps {
  content: string
  className?: string
}

function nodeText(node: React.ReactNode): string {
  if (node == null || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(nodeText).join('')
  if (typeof node === 'object' && 'props' in node) {
    return nodeText((node as { props: { children?: React.ReactNode } }).props.children)
  }
  return ''
}

/** Headings get stable ids so the table of contents can jump to them. */
const createHeading = (level: 2 | 3) =>
  function Heading({ children }: { children?: React.ReactNode }) {
    const id = slugifyHeading(nodeText(children))
    const Tag = `h${level}` as const
    return (
      <Tag id={id}>
        <a className="heading-anchor" href={`#${id}`} aria-label="لینک به این بخش">
          #
        </a>
        {children}
      </Tag>
    )
  }

const components = {
  h2: createHeading(2),
  h3: createHeading(3)
}

export function MarkdownContent({ content, className }: MarkdownContentProps) {
  return (
    <div className={className ?? 'prose text-base text-muted-foreground max-w-none'}>
      <ReactMarkdown components={components} remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
        {content}
      </ReactMarkdown>
    </div>
  )
}
