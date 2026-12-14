import { Quote, Star } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { testimonials } from '../content/siteContent'

export function TestimonialsSection() {
  return (
    <section className="section testimonials-section" id="depoimentos" aria-labelledby="testimonials-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="testimonials-title"
            eyebrow="Experiências de acompanhamento"
            title="Quando o plano conversa com a rotina, seguir fica mais simples."
            description="Relatos ilustrativos para demonstrar como as experiências de pacientes serão apresentadas neste protótipo."
          />
        </Reveal>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <Reveal className="testimonial-card" key={testimonial.name} delay={index * 0.07}>
              <div className="testimonial-card__top">
                <Quote aria-hidden="true" />
                <div className="testimonial-card__stars" aria-label="Cinco estrelas">
                  {Array.from({ length: 5 }, (_, starIndex) => <Star key={starIndex} size={14} fill="currentColor" />)}
                </div>
              </div>
              <blockquote>“{testimonial.quote}”</blockquote>
              <footer>
                <span className="testimonial-card__avatar" aria-hidden="true">{testimonial.name.charAt(0)}</span>
                <div>
                  <cite>{testimonial.name}</cite>
                  <p>{testimonial.context}</p>
                </div>
              </footer>
            </Reveal>
          ))}
        </div>
        <p className="demo-note">* Depoimentos fictícios, usados exclusivamente para demonstração deste layout.</p>
      </div>
    </section>
  )
}
