import { Check } from 'lucide-react'
import { painPoints } from '../content/siteContent'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

export function ProblemSection() {
  return (
    <section className="section problem-section" id="problemas" aria-labelledby="problem-title">
      <div className="container problem-grid">
        <Reveal>
          <div className="problem-intro">
            <SectionHeading
              id="problem-title"
              eyebrow="Quando falta um plano possível"
              title="Você tenta comer melhor, mas a rotina sempre pesa?"
              description="Informação não falta. O difícil é transformar recomendações soltas em escolhas que funcionem nos seus horários, na sua casa e no seu orçamento."
            />
            <p className="problem-intro__note">
              Se alguma dessas situações parece familiar, você não precisa descobrir tudo por conta própria.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <ul className="pain-list">
            {painPoints.map((point) => (
              <li key={point}>
                <span aria-hidden="true"><Check size={17} /></span>
                <p>{point}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
