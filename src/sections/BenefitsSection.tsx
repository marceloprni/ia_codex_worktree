import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { benefits } from '../content/siteContent'

export function BenefitsSection() {
  return (
    <section className="section benefits-section" aria-labelledby="benefits-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="benefits-title"
            eyebrow="O que muda na prática"
            title="Mais autonomia para cuidar da sua alimentação."
            description="O acompanhamento organiza o caminho para que você faça escolhas com mais clareza, consistência e tranquilidade."
          />
        </Reveal>

        <div className="benefits-grid">
          {benefits.map(({ title, description, icon: Icon }, index) => (
            <Reveal className={`benefit-card benefit-card--${index + 1}`} key={title} delay={(index % 3) * 0.05}>
              <span className="icon-box" aria-hidden="true"><Icon /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
