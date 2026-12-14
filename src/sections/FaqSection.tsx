import { FaqAccordion } from '../components/FaqAccordion'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { faqs } from '../content/siteContent'

export function FaqSection() {
  return (
    <section className="section faq-section" id="faq" aria-labelledby="faq-title">
      <div className="container faq-container">
        <Reveal>
          <SectionHeading
            id="faq-title"
            eyebrow="Dúvidas frequentes"
            title="O que você pode querer saber antes de começar."
            description="Informações diretas sobre consulta, plano alimentar e acompanhamento."
            align="center"
          />
        </Reveal>
        <Reveal delay={0.08}>
          <FaqAccordion items={faqs} />
        </Reveal>
      </div>
    </section>
  )
}
