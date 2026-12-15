import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Seo } from './components/Seo'
import { AboutSection } from './sections/AboutSection'
import { BenefitsSection } from './sections/BenefitsSection'
import { BookingSection } from './sections/BookingSection'
import { DifferenceSection } from './sections/DifferenceSection'
import { FaqSection } from './sections/FaqSection'
import { FinalCtaSection } from './sections/FinalCtaSection'
import { Hero } from './sections/Hero'
import { ProblemSection } from './sections/ProblemSection'
import { ProcessSection } from './sections/ProcessSection'
import { SpecialtiesSection } from './sections/SpecialtiesSection'
import { TestimonialsSection } from './sections/TestimonialsSection'
import { AuthPage } from './pages/AuthPage'

export default function App() {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/'

  if (pathname === '/login' || pathname === '/cadastro') {
    return <AuthPage />
  }

  return (
    <>
      <Seo />
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <Hero />
        <ProblemSection />
        <AboutSection />
        <ProcessSection />
        <BenefitsSection />
        <SpecialtiesSection />
        <DifferenceSection />
        <TestimonialsSection />
        <BookingSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </>
  )
}
