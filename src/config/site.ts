export const siteConfig = {
  brandName: 'Mari Nutricionista',
  siteUrl: import.meta.env.VITE_SITE_URL?.replace(/\/$/, '') ?? '',
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL?.trim() ?? '',
  instagramUrl: import.meta.env.VITE_INSTAGRAM_URL?.trim() ?? '',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, '') ?? '',
  defaultMessage:
    'Olá, Mari! Gostaria de saber mais sobre o acompanhamento nutricional e agendar uma consulta.',
} as const

export function buildWhatsAppUrl(message: string = siteConfig.defaultMessage) {
  const encodedMessage = encodeURIComponent(message)

  return siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodedMessage}`
    : `https://wa.me/?text=${encodedMessage}`
}
