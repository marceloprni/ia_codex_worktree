import { render, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { Seo } from './Seo'

describe('SEO metadata', () => {
  afterEach(() => {
    document.head.querySelector('link[rel="canonical"]')?.remove()
    document.head.querySelector('script[data-seo="structured-data"]')?.remove()
  })

  it('adds canonical metadata and structured data for the business and FAQ', async () => {
    render(<Seo />)

    await waitFor(() => {
      expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute(
        'href',
        'http://localhost:3000/',
      )
    })

    const script = document.head.querySelector<HTMLScriptElement>(
      'script[data-seo="structured-data"]',
    )
    const data = JSON.parse(script?.textContent ?? '{}')

    expect(data['@context']).toBe('https://schema.org')
    expect(data['@graph']).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ '@type': 'ProfessionalService' }),
        expect.objectContaining({ '@type': 'FAQPage' }),
      ]),
    )
  })
})
