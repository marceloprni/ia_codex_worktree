import { ArrowUpRight } from 'lucide-react'
import type { AnchorHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'light'
  showArrow?: boolean
}

export function Button({
  children,
  variant = 'primary',
  showArrow = true,
  className = '',
  ...props
}: ButtonProps) {
  return (
    <a className={`button button--${variant} ${className}`.trim()} {...props}>
      <span>{children}</span>
      {showArrow ? <ArrowUpRight size={17} aria-hidden="true" /> : null}
    </a>
  )
}
