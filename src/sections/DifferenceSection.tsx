import { CheckCircle2 } from 'lucide-react'
import { Reveal } from '../components/Reveal'

const points = [
  'A rotina orienta as escolhas do plano.',
  'Preferências alimentares são parte da estratégia.',
  'Dificuldades viram ajustes, não motivo para culpa.',
]

export function DifferenceSection() {
  return (
    <section className="section difference-section" aria-labelledby="difference-title">
      <div className="container difference-panel">
        <Reveal className="difference-media">
          <img
            src="/images/balanced-meal.webp"
            alt="Prato equilibrado com arroz, feijão, peixe, vegetais e salada"
            width="1536"
            height="1024"
            loading="lazy"
            decoding="async"
          />
        </Reveal>
        <Reveal className="difference-content" delay={0.08}>
          <p className="eyebrow">O diferencial da Mari</p>
          <h2 id="difference-title">Nutrição de verdade precisa caber na sua vida.</h2>
          <p>
            Você não recebe uma lista genérica para tentar encaixar nos seus dias. O plano nasce da conversa sobre o que é possível preparar, comprar e manter.
          </p>
          <ul>
            {points.map((point) => (
              <li key={point}><CheckCircle2 aria-hidden="true" />{point}</li>
            ))}
          </ul>
          <span className="difference-word" aria-hidden="true">POSSÍVEL</span>
        </Reveal>
      </div>
    </section>
  )
}
