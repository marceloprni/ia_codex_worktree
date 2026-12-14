import { CalendarDays, MessageCircle } from 'lucide-react'
import { Button } from '../components/Button'
import { Reveal } from '../components/Reveal'
import { buildWhatsAppUrl } from '../config/site'

export function BookingSection() {
  return (
    <section className="section booking-section" aria-labelledby="booking-title">
      <div className="container booking-panel">
        <Reveal className="booking-panel__content">
          <p className="eyebrow">Seu primeiro passo</p>
          <h2 id="booking-title">Comece a cuidar da sua alimentação com orientação profissional.</h2>
          <p>Conte um pouco sobre o que você busca. A Mari responde suas dúvidas e combina com você o melhor formato de consulta.</p>
          <Button href={buildWhatsAppUrl()} target="_blank" rel="noreferrer">
            Falar com a Mari no WhatsApp
          </Button>
        </Reveal>
        <div className="booking-panel__aside" aria-hidden="true">
          <MessageCircle />
          <span>Uma conversa simples para começar</span>
          <CalendarDays />
        </div>
      </div>
    </section>
  )
}
