import { Button } from '../components/Button'
import { Reveal } from '../components/Reveal'
import { buildWhatsAppUrl } from '../config/site'

export function FinalCtaSection() {
  return (
    <section className="final-cta" aria-labelledby="final-cta-title">
      <div className="container final-cta__inner">
        <Reveal>
          <p className="eyebrow">Uma rotina mais leve começa com direção</p>
          <h2 id="final-cta-title">Sua alimentação pode ser mais simples, organizada e possível de manter.</h2>
          <p>O acompanhamento transforma seus objetivos em escolhas que façam sentido no dia a dia.</p>
          <Button href={buildWhatsAppUrl()} target="_blank" rel="noreferrer">
            Agendar minha consulta
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
