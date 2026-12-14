import { motion, useReducedMotion } from 'motion/react'
import { SectionHeading } from '../components/SectionHeading'
import { processSteps } from '../content/siteContent'
import { shouldAnimateInitialRender } from '../config/motion'

export function ProcessSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="section process-section" id="acompanhamento" aria-labelledby="process-title">
      <div className="container">
        <SectionHeading
          id="process-title"
          eyebrow="Como funciona"
          title="Um processo claro, construído com você."
          description="Da primeira conversa aos ajustes do plano, cada etapa ajuda a transformar orientação em prática."
        />

        <motion.ol
          className="process-list"
          initial={shouldAnimateInitialRender ? 'hidden' : false}
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.08 } },
          }}
        >
          {processSteps.map((step) => (
            <motion.li
              key={step.number}
              variants={{
                hidden: { opacity: 0, y: reduceMotion ? 0 : 20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: reduceMotion ? 0.01 : 0.48 }}
            >
              <span className="process-list__number">{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  )
}
