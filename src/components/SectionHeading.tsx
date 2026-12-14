import type { ReactNode } from 'react'

interface SectionHeadingProps {
  id?: string
  eyebrow?: string
  title: string
  description?: ReactNode
  align?: 'left' | 'center'
  light?: boolean
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={`section-heading section-heading--${align} ${light ? 'section-heading--light' : ''}`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 id={id}>{title}</h2>
      {description ? <p className="section-heading__description">{description}</p> : null}
    </div>
  )
}
