import Link from 'next/link'
import { cn } from '@/lib/utils'

type ButtonVariant = 'default' | 'secondary' | 'outline' | 'ghost' | 'brand' | 'destructive'
type ButtonSize = 'sm' | 'md' | 'lg' | 'icon'

export interface ButtonProps {
  href?: string
  type?: 'button' | 'submit' | 'reset'
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  disabled?: boolean
  ariaLabel?: string
  children: React.ReactNode
}

export function Button({
  href,
  type = 'button',
  variant = 'default',
  size = 'md',
  className,
  disabled = false,
  ariaLabel,
  children
}: ButtonProps) {
  const classes = cn('vf-btn', `vf-btn--${variant}`, `vf-btn--${size}`, className)

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        aria-label={ariaLabel}
        aria-disabled={disabled ? true : undefined}
      >
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={classes} disabled={disabled} aria-label={ariaLabel}>
      {children}
    </button>
  )
}
