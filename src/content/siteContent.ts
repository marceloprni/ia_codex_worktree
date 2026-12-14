import {
  Apple,
  BatteryCharging,
  CalendarCheck,
  ClipboardCheck,
  Dumbbell,
  HeartHandshake,
  Leaf,
  ListChecks,
  NotebookPen,
  RefreshCcw,
  Route,
  Salad,
  Sparkles,
  Target,
  UtensilsCrossed,
} from 'lucide-react'
import type {
  FaqItem,
  FeatureItem,
  NavItem,
  ProcessStep,
  Testimonial,
} from '../types/content'

export const navItems: NavItem[] = [
  { label: 'Acompanhamento', href: '#acompanhamento' },
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Dúvidas', href: '#faq' },
]

export const painPoints = [
  'Você já tentou diferentes dietas, mas nenhuma se sustentou na sua rotina.',
  'Fica em dúvida sobre o que comer, mesmo tentando fazer escolhas melhores.',
  'A correria atrapalha o planejamento das refeições durante a semana.',
  'Quer emagrecer com saúde ou ganhar massa, mas não sabe por onde começar.',
  'Recebe dicas demais na internet e sente falta de uma orientação feita para você.',
  'Precisa de um plano que respeite seus horários, preferências e vida social.',
]

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Primeiro contato',
    description: 'Você conta o que busca e escolhe o melhor horário para a consulta.',
  },
  {
    number: '02',
    title: 'Avaliação completa',
    description: 'Conversamos sobre rotina, objetivos, histórico e preferências alimentares.',
  },
  {
    number: '03',
    title: 'Plano personalizado',
    description: 'As estratégias são construídas para funcionar nos seus dias reais.',
  },
  {
    number: '04',
    title: 'Evolução acompanhada',
    description: 'Você recebe orientação para aplicar o plano e entender suas escolhas.',
  },
  {
    number: '05',
    title: 'Ajustes necessários',
    description: 'O acompanhamento evolui com seus resultados, desafios e novas metas.',
  },
]

export const benefits: FeatureItem[] = [
  {
    title: 'Um plano que cabe na agenda',
    description: 'Refeições e estratégias pensadas para seus horários e possibilidades.',
    icon: CalendarCheck,
  },
  {
    title: 'Clareza para escolher',
    description: 'Você entende como montar refeições e tomar decisões com mais segurança.',
    icon: ListChecks,
  },
  {
    title: 'Hábitos possíveis de manter',
    description: 'Mudanças graduais que convivem com trabalho, família e vida social.',
    icon: Route,
  },
  {
    title: 'Uma relação mais tranquila',
    description: 'Orientação sem culpa para construir autonomia e confiança com a comida.',
    icon: HeartHandshake,
  },
  {
    title: 'Mais energia no dia',
    description: 'Organização alimentar que sustenta sua rotina e seus treinos.',
    icon: BatteryCharging,
  },
  {
    title: 'Acompanhamento de verdade',
    description: 'O plano é revisto conforme sua experiência, não deixado no papel.',
    icon: RefreshCcw,
  },
]

export const specialties: FeatureItem[] = [
  {
    title: 'Emagrecimento saudável',
    description: 'Estratégias graduais, com metas possíveis e cuidado com sua saúde.',
    icon: Target,
  },
  {
    title: 'Ganho de massa muscular',
    description: 'Alimentação alinhada ao treino, à recuperação e à sua rotina.',
    icon: Dumbbell,
  },
  {
    title: 'Reeducação alimentar',
    description: 'Mais repertório para fazer escolhas equilibradas em diferentes situações.',
    icon: Apple,
  },
  {
    title: 'Nutrição esportiva',
    description: 'Organização das refeições para apoiar desempenho e recuperação.',
    icon: Sparkles,
  },
  {
    title: 'Saúde e qualidade de vida',
    description: 'Hábitos alimentares que acompanham seus objetivos de longo prazo.',
    icon: Leaf,
  },
  {
    title: 'Organização alimentar',
    description: 'Planejamento prático para compras, preparo e refeições da semana.',
    icon: NotebookPen,
  },
  {
    title: 'Rotina corrida',
    description: 'Alternativas simples para quem tem pouco tempo e muitos compromissos.',
    icon: UtensilsCrossed,
  },
]

export const testimonials: Testimonial[] = [
  {
    quote:
      'Eu sempre começava animada e desistia quando a semana apertava. Ter opções para os meus horários deixou a alimentação mais organizada e muito menos cansativa.',
    name: 'Camila R.',
    context: 'Acompanhamento para organização alimentar',
  },
  {
    quote:
      'O plano trouxe direção sem tirar as comidas que fazem parte da minha vida. Hoje consigo escolher melhor, inclusive nos dias em que almoço fora.',
    name: 'Rafael M.',
    context: 'Acompanhamento para ganho de massa',
  },
  {
    quote:
      'A consulta foi uma conversa atenta, sem julgamentos. As mudanças foram entrando aos poucos e finalmente senti que o plano tinha sido feito para mim.',
    name: 'Fernanda L.',
    context: 'Acompanhamento para hábitos saudáveis',
  },
]

export const faqs: FaqItem[] = [
  {
    question: 'A consulta pode ser online?',
    answer:
      'Sim. O acompanhamento pode acontecer online ou presencialmente. No primeiro contato, você escolhe o formato que funciona melhor para sua rotina.',
  },
  {
    question: 'O plano alimentar é personalizado?',
    answer:
      'Sim. A proposta considera seus objetivos, horários, preferências, rotina, histórico e dificuldades. As estratégias são ajustadas ao longo do acompanhamento.',
  },
  {
    question: 'Preciso cortar tudo de que gosto?',
    answer:
      'Não. A ideia é construir equilíbrio e repertório. Alimentos de que você gosta podem fazer parte do plano de forma compatível com seus objetivos.',
  },
  {
    question: 'O acompanhamento serve para emagrecimento?',
    answer:
      'Sim. O processo pode apoiar o emagrecimento com estratégias graduais, metas realistas e atenção à saúde e à relação com a comida.',
  },
  {
    question: 'Serve para ganho de massa muscular?',
    answer:
      'Sim. A alimentação pode ser organizada para apoiar treino, recuperação e ganho de massa, respeitando sua rotina e suas necessidades individuais.',
  },
  {
    question: 'Com que frequência acontecem os retornos?',
    answer:
      'A frequência é definida de acordo com o objetivo e o momento de cada pessoa. Essa combinação é feita na primeira consulta e pode ser ajustada.',
  },
  {
    question: 'Como faço para agendar?',
    answer:
      'Use qualquer botão de agendamento da página. Uma conversa será aberta no WhatsApp para você tirar dúvidas e combinar o melhor horário.',
  },
]

export const heroHighlights = [
  { label: 'Presencial e online', icon: Salad },
  { label: 'Plano individual', icon: ClipboardCheck },
  { label: 'Acompanhamento próximo', icon: HeartHandshake },
]
