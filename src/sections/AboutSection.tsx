import { Heart, MessageCircle, Utensils } from 'lucide-react'
import { Button } from '../components/Button'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { buildWhatsAppUrl } from '../config/site'

export function AboutSection() {
  return (
    <section className="section about-section" id="sobre" aria-labelledby="about-title">
      <div className="container about-grid">
        <Reveal className="about-media">
          <img
            src="/images/mari-about.webp"
            alt="Mari sentada à mesa durante uma consulta nutricional"
            width="1024"
            height="1536"
            loading="lazy"
            decoding="async"
          />
          <div className="about-media__badge">
            <Heart size={19} aria-hidden="true" />
            <span>Escuta, estratégia e acompanhamento</span>
          </div>
        </Reveal>

        <Reveal className="about-content" delay={0.1}>
          <SectionHeading
            id="about-title"
            eyebrow="Prazer, eu sou a Mari"
            title="Um acompanhamento atento ao que acontece fora do consultório."
            description="A consulta começa com uma conversa cuidadosa sobre sua rotina, seus objetivos e a forma como a alimentação aparece no seu dia. A partir daí, construímos estratégias que façam sentido para você."
          />
          <div className="about-values">
            <div>
              <MessageCircle aria-hidden="true" />
              <span>
                <strong>Atendimento humanizado</strong>
                Sem julgamentos e com espaço para dúvidas reais.
              </span>
            </div>
            <div>
              <Utensils aria-hidden="true" />
              <span>
                <strong>Plano individualizado</strong>
                Preferências, horários e possibilidades entram na estratégia.
              </span>
            </div>
          </div>
          <Button href={buildWhatsAppUrl()} target="_blank" rel="noreferrer">
            Conversar com a Mari
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
