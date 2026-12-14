import { describe, expect, it, vi } from 'vitest'

describe('buildWhatsAppUrl', () => {
  it('creates a generic WhatsApp link when no number is configured', async () => {
    vi.stubEnv('VITE_WHATSAPP_NUMBER', '')
    vi.resetModules()
    const { buildWhatsAppUrl } = await import('./site')

    expect(buildWhatsAppUrl('Olá')).toBe('https://wa.me/?text=Ol%C3%A1')
    vi.unstubAllEnvs()
  })
})
