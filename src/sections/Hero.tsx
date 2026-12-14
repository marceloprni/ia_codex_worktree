import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown } from 'lucide-react'
import { buildWhatsAppUrl } from '../config/site'
import { heroHighlights } from '../content/siteContent'
import { Button } from '../components/Button'
import { shouldAnimateInitialRender } from '../config/motion'

export function Hero() {
  const reduceMotion = useReducedMotion()
  const item = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 22 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section className="hero container" id="inicio" aria-labelledby="hero-title">
      <div className="hero__panel">
        <motion.div
          className="hero__content"
          initial={shouldAnimateInitialRender ? 'hidden' : false}
          animate="visible"
          transition={{ staggerChildren: reduceMotion ? 0 : 0.09, delayChildren: 0.08 }}
        >
          <motion.p className="hero__eyebrow" variants={item} transition={{ duration: 0.5 }}>
            Nutrição para a sua vida real
          </motion.p>
          <motion.h1 id="hero-title" variants={item} transition={{ duration: 0.55 }}>
            Sua alimentação pode funcionar na vida que você já tem.
          </motion.h1>
          <motion.p className="hero__lead" variants={item} transition={{ duration: 0.55 }}>
            Acompanhamento personalizado para cuidar da saúde, alcançar seus objetivos e
            construir hábitos que façam sentido na sua rotina.
          </motion.p>
          <motion.div className="hero__actions" variants={item} transition={{ duration: 0.55 }}>
            <Button
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              aria-label="Agendar consulta pelo WhatsApp"
            >
              Agendar pelo WhatsApp
            </Button>
            <Button href="#acompanhamento" variant="light" showArrow={false}>
              Como funciona <ArrowDown size={16} aria-hidden="true" />
            </Button>
          </motion.div>
          <motion.ul className="hero__highlights" variants={item} transition={{ duration: 0.55 }}>
            {heroHighlights.map(({ label, icon: Icon }) => (
              <li key={label}>
                <Icon size={17} aria-hidden="true" />
                {label}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          className="hero__media"
          initial={shouldAnimateInitialRender ? { opacity: 0, scale: reduceMotion ? 1 : 1.035 } : false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduceMotion ? 0.01 : 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <img
            src="/images/mari-hero.webp"
            alt="Mari, nutricionista, em uma cozinha clara e acolhedora"
            width="1536"
            height="1024"
            fetchPriority="high"
          />
          <div className="hero__media-note">
            <span className="hero__media-dot" aria-hidden="true" />
            Atendimento presencial e online
          </div>
        </motion.div>
      </div>
      <a className="hero__scroll" href="#problemas" aria-label="Ir para a próxima seção">
        <ArrowDown size={18} aria-hidden="true" />
        Continue para entender o acompanhamento
      </a>
    </section>
  )
}
