import { useEffect } from 'react'
import { siteConfig } from '../config/site'
import { faqs, specialties } from '../content/siteContent'

const pageTitle = 'Nutricionista online e presencial | Mari'
const pageDescription =
  'Acompanhamento nutricional personalizado, online ou presencial, para emagrecimento, ganho de massa e hábitos saudáveis que cabem na sua rotina.'

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector<HTMLMetaElement>(selector)

  if (!element) {
    element = document.createElement('meta')
    document.head.append(element)
  }

  Object.entries(attributes).forEach(([name, value]) => element?.setAttribute(name, value))
}

export function Seo() {
  useEffect(() => {
    const baseUrl = siteConfig.siteUrl || window.location.origin
    const canonicalUrl = new URL('/', baseUrl).toString()
    const socialImageUrl = new URL('/images/mari-hero.webp', baseUrl).toString()

    document.title = pageTitle

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.append(canonical)
    }
    canonical.href = canonicalUrl

    upsertMeta('meta[name="description"]', { name: 'description', content: pageDescription })
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: pageTitle })
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: pageDescription })
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl })
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: socialImageUrl })
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: pageTitle })
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: pageDescription })
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: socialImageUrl })

    const provider: Record<string, unknown> = {
      '@type': 'ProfessionalService',
      '@id': `${canonicalUrl}#nutricionista`,
      name: siteConfig.brandName,
      url: canonicalUrl,
      image: socialImageUrl,
      description: pageDescription,
      areaServed: { '@type': 'Country', name: 'Brasil' },
      availableLanguage: { '@type': 'Language', name: 'Português', alternateName: 'pt-BR' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Acompanhamento nutricional',
        itemListElement: specialties.map(({ title, description }) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: title, description },
        })),
      },
    }

    if (siteConfig.whatsappNumber) provider.telephone = `+${siteConfig.whatsappNumber}`
    if (siteConfig.contactEmail) provider.email = siteConfig.contactEmail
    if (siteConfig.instagramUrl) provider.sameAs = [siteConfig.instagramUrl]

    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': `${canonicalUrl}#website`,
          url: canonicalUrl,
          name: siteConfig.brandName,
          inLanguage: 'pt-BR',
          publisher: { '@id': `${canonicalUrl}#nutricionista` },
        },
        provider,
        {
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          mainEntity: faqs.map(({ question, answer }) => ({
            '@type': 'Question',
            name: question,
            acceptedAnswer: { '@type': 'Answer', text: answer },
          })),
        },
      ],
    }

    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.dataset.seo = 'structured-data'
    script.text = JSON.stringify(structuredData)
    document.head.querySelector('script[data-seo="structured-data"]')?.remove()
    document.head.append(script)

    return () => script.remove()
  }, [])

  return null
}
