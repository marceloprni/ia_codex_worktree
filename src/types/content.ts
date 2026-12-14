import type { LucideIcon } from 'lucide-react'

export interface NavItem {
  label: string
  href: string
}

export interface FeatureItem {
  title: string
  description: string
  icon: LucideIcon
}

export interface ProcessStep {
  number: string
  title: string
  description: string
}

export interface Testimonial {
  quote: string
  name: string
  context: string
}

export interface FaqItem {
  question: string
  answer: string
}
