import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { navItems } from '../content/siteContent'
import { buildWhatsAppUrl } from '../config/site'
import { Button } from './Button'
import { Logo } from './Logo'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    const desktopMedia = window.matchMedia('(min-width: 62.001rem)')
    const onDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setIsOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    desktopMedia.addEventListener('change', onDesktop)
    document.body.style.overflow = 'hidden'
    firstMobileLinkRef.current?.focus()

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      desktopMedia.removeEventListener('change', onDesktop)
      document.body.style.overflow = ''
    }
  }, [isOpen])

  return (
    <header className={`site-header ${isScrolled ? 'site-header--scrolled' : ''}`}>
      <div className="container site-header__inner">
        <Logo />

        <nav className="desktop-nav" aria-label="Navegação principal">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <a className="site-header__login" href="/login">Entrar</a>
          <Button
            className="site-header__cta"
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            aria-label="Agendar consulta pelo WhatsApp"
          >
            Agendar consulta
          </Button>
          <button
            ref={menuButtonRef}
            className="menu-button"
            type="button"
            aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((value) => !value)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <>
            <motion.button
              className="mobile-nav__backdrop"
              type="button"
              aria-label="Fechar menu"
              tabIndex={-1}
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.2 }}
            />
            <motion.nav
              id="mobile-navigation"
              className="mobile-nav"
              aria-label="Navegação mobile"
              initial={{ opacity: 0, y: reduceMotion ? 0 : -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.2 }}
            >
              <div className="container mobile-nav__inner">
                {navItems.map((item, index) => (
                  <a
                    ref={index === 0 ? firstMobileLinkRef : undefined}
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
                <a href="/login" onClick={() => setIsOpen(false)}>Entrar</a>
                <Button
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setIsOpen(false)}
                >
                  Agendar consulta
                </Button>
              </div>
            </motion.nav>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
