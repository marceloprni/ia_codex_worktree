import { ArrowUp, Camera, Mail, MapPin, MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl, siteConfig } from '../config/site'
import { navItems } from '../content/siteContent'
import { Button } from './Button'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo light />
          <p>Acompanhamento nutricional atento à sua rotina, seus objetivos e suas escolhas.</p>
          {siteConfig.instagramUrl || siteConfig.contactEmail ? (
            <div className="footer__social">
              {siteConfig.instagramUrl ? (
                <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram da Mari">
                  <Camera />
                </a>
              ) : null}
              {siteConfig.contactEmail ? (
                <a href={`mailto:${siteConfig.contactEmail}`} aria-label="Enviar e-mail para a Mari">
                  <Mail />
                </a>
              ) : null}
            </div>
          ) : null}
        </div>

        <div className="footer__column">
          <h2>Navegue</h2>
          {navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </div>

        <div className="footer__column">
          <h2>Atendimento</h2>
          <p><MapPin aria-hidden="true" /> Presencial e online</p>
          <a href={buildWhatsAppUrl()} target="_blank" rel="noreferrer">
            <MessageCircle aria-hidden="true" /> Conversar no WhatsApp
          </a>
        </div>

        <div className="footer__cta">
          <h2>Vamos conversar sobre seus objetivos?</h2>
          <Button href={buildWhatsAppUrl()} target="_blank" rel="noreferrer">
            Agendar consulta
          </Button>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {new Date().getFullYear()} Mari Nutricionista. Protótipo demonstrativo.</p>
        <a href="#inicio">Voltar ao topo <ArrowUp size={15} /></a>
      </div>
    </footer>
  )
}
