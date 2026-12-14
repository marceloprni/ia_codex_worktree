import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { specialties } from '../content/siteContent'

export function SpecialtiesSection() {
  return (
    <section className="section specialties-section" id="especialidades" aria-labelledby="specialties-title">
      <div className="container">
        <Reveal>
          <div className="specialties-header">
            <SectionHeading
              id="specialties-title"
              eyebrow="Áreas de atendimento"
              title="Objetivos diferentes, estratégias realmente individuais."
              description="O ponto de partida é o que você precisa hoje. O caminho é adaptado à sua realidade."
            />
            <p className="swipe-hint">Deslize para ver mais <ArrowUpRight size={15} /></p>
          </div>
        </Reveal>

        <div className="specialties-track" role="list">
          {specialties.map(({ title, description, icon: Icon }, index) => (
            <article className="specialty-card" key={title} role="listitem">
              <div className="specialty-card__top">
                <span className="specialty-card__index">0{index + 1}</span>
                <Icon aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
