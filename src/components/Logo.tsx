import { Leaf } from 'lucide-react'

interface LogoProps {
  light?: boolean
}

export function Logo({ light = false }: LogoProps) {
  return (
    <a
      className={`logo ${light ? 'logo--light' : ''}`}
      href="#inicio"
      aria-label="Mari Nutricionista — voltar ao início"
    >
      <span className="logo__mark" aria-hidden="true">
        M
        <Leaf size={13} strokeWidth={2.4} />
      </span>
      <span className="logo__copy">
        <strong>Mari</strong>
        <span>Nutricionista</span>
      </span>
    </a>
  )
}
