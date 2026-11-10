import { cn } from '@/lib/utils'

export type BulbIconName =
  | 'bulb'
  | 'bulb-spark'
  | 'bulb-off'
  | 'bulb-idea'
  | 'bulb-book'
  | 'bulb-sound'
  | 'bulb-image'
  | 'bulb-route'
  | 'bulb-heart'
  | 'bulb-user'
  | 'bulb-search'
  | 'bulb-moon'
  | 'bulb-globe'

const paths: Record<BulbIconName, React.ReactNode> = {
  bulb: (
    <>
      <path d="M9 18h6" />
      <path d="M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.5.4.8 1 .9 1.6l.1.6h5.2l.1-.6c.1-.6.4-1.2.9-1.6A6 6 0 0 0 12 3Z" />
    </>
  ),
  'bulb-spark': (
    <>
      <path d="M9 18h6" />
      <path d="M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.5.4.8 1 .9 1.6l.1.6h5.2l.1-.6c.1-.6.4-1.2.9-1.6A6 6 0 0 0 12 3Z" />
      <path d="M12 7v3" />
      <path d="M10.5 8.5h3" />
    </>
  ),
  'bulb-off': (
    <>
      <path d="M9 18h6" />
      <path d="M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.5.4.8 1 .9 1.6l.1.6h5.2l.1-.6c.1-.6.4-1.2.9-1.6A6 6 0 0 0 12 3Z" />
      <path d="m4 4 16 16" />
    </>
  ),
  'bulb-idea': (
    <>
      <path d="M9 18h6" />
      <path d="M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.5.4.8 1 .9 1.6l.1.6h5.2l.1-.6c.1-.6.4-1.2.9-1.6A6 6 0 0 0 12 3Z" />
      <path d="M12 8.5v4" />
      <path d="M10 10.5h4" />
    </>
  ),
  'bulb-book': (
    <>
      <path d="M9 18h6" />
      <path d="M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.5.4.8 1 .9 1.6l.1.6h5.2l.1-.6c.1-.6.4-1.2.9-1.6A6 6 0 0 0 12 3Z" />
      <path d="M10 9.5h4" />
      <path d="M10 12h3" />
    </>
  ),
  'bulb-sound': (
    <>
      <path d="M9 18h6" />
      <path d="M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.5.4.8 1 .9 1.6l.1.6h5.2l.1-.6c.1-.6.4-1.2.9-1.6A6 6 0 0 0 12 3Z" />
      <path d="M10.5 9.5v3" />
      <path d="M12 8.5v5" />
      <path d="M13.5 10v2" />
    </>
  ),
  'bulb-image': (
    <>
      <path d="M9 18h6" />
      <path d="M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.5.4.8 1 .9 1.6l.1.6h5.2l.1-.6c.1-.6.4-1.2.9-1.6A6 6 0 0 0 12 3Z" />
      <circle cx="10.5" cy="9" r="0.9" />
      <path d="m9.5 12.5 1.6-1.6 1.4 1.4 1-1 1.5 1.5" />
    </>
  ),
  'bulb-route': (
    <>
      <path d="M9 18h6" />
      <path d="M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.5.4.8 1 .9 1.6l.1.6h5.2l.1-.6c.1-.6.4-1.2.9-1.6A6 6 0 0 0 12 3Z" />
      <path d="M9.5 12.5c1-1.5 2-1.5 3 0s2 1.5 3 0" />
    </>
  ),
  'bulb-heart': (
    <>
      <path d="M9 18h6" />
      <path d="M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.5.4.8 1 .9 1.6l.1.6h5.2l.1-.6c.1-.6.4-1.2.9-1.6A6 6 0 0 0 12 3Z" />
      <path d="M12 12.2s-2-1.2-2-2.4a1.1 1.1 0 0 1 2-.6 1.1 1.1 0 0 1 2 .6c0 1.2-2 2.4-2 2.4Z" />
    </>
  ),
  'bulb-user': (
    <>
      <path d="M9 18h6" />
      <path d="M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.5.4.8 1 .9 1.6l.1.6h5.2l.1-.6c.1-.6.4-1.2.9-1.6A6 6 0 0 0 12 3Z" />
      <circle cx="12" cy="9" r="1.4" />
      <path d="M9.8 12.6a2.6 2.6 0 0 1 4.4 0" />
    </>
  ),
  'bulb-search': (
    <>
      <path d="M9 18h6" />
      <path d="M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.5.4.8 1 .9 1.6l.1.6h5.2l.1-.6c.1-.6.4-1.2.9-1.6A6 6 0 0 0 12 3Z" />
      <circle cx="11.5" cy="9.5" r="1.6" />
      <path d="m12.7 10.7 1.3 1.3" />
    </>
  ),
  'bulb-moon': (
    <>
      <path d="M9 18h6" />
      <path d="M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.5.4.8 1 .9 1.6l.1.6h5.2l.1-.6c.1-.6.4-1.2.9-1.6A6 6 0 0 0 12 3Z" />
      <path d="M13.2 7.6a2.2 2.2 0 1 0 1.6 3.6 2.6 2.6 0 0 1-1.6-3.6Z" />
    </>
  ),
  'bulb-globe': (
    <>
      <path d="M9 18h6" />
      <path d="M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.5.4.8 1 .9 1.6l.1.6h5.2l.1-.6c.1-.6.4-1.2.9-1.6A6 6 0 0 0 12 3Z" />
      <circle cx="12" cy="9.5" r="2.2" />
      <path d="M9.8 9.5h4.4" />
      <path d="M12 7.3c.9.7.9 3.7 0 4.4" />
    </>
  )
}

interface BulbIconProps {
  name?: BulbIconName
  size?: number
  className?: string
  strokeWidth?: number
  title?: string
}

export function BulbIcon({
  name = 'bulb',
  size = 20,
  className,
  strokeWidth = 1.6,
  title
}: BulbIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('bulb-icon', className)}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {paths[name]}
    </svg>
  )
}
