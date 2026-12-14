import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { shouldAnimateInitialRender } from '../config/motion'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  amount?: number
}

export function Reveal({ children, className, delay = 0, amount = 0.18 }: RevealProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={shouldAnimateInitialRender ? { opacity: 0, y: reduceMotion ? 0 : 24 } : false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: reduceMotion ? 0.01 : 0.6, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}
