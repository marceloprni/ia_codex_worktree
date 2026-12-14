import { defineConfig } from 'vitest/config'
import { loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  let siteUrl = ''

  try {
    const configuredUrl = new URL(env.VITE_SITE_URL)
    if (['http:', 'https:'].includes(configuredUrl.protocol)) {
      siteUrl = configuredUrl.toString().replace(/\/$/, '')
    }
  } catch {
    // O sitemap exige URLs absolutas; sem domínio válido, ele não deve ser publicado.
  }

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'seo-static-files',
        apply: 'build',
        generateBundle() {
          const sitemapReference = siteUrl ? `\nSitemap: ${siteUrl}/sitemap.xml\n` : '\n'
          this.emitFile({
            type: 'asset',
            fileName: 'robots.txt',
            source: `User-agent: *\nAllow: /\n${sitemapReference}`,
          })

          if (siteUrl) {
            this.emitFile({
              type: 'asset',
              fileName: 'sitemap.xml',
              source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${siteUrl}/</loc>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`,
            })
          }
        },
      },
    ],
    test: {
      environment: 'jsdom',
      setupFiles: './src/test/setup.ts',
      css: true,
      include: ['src/**/*.test.{ts,tsx}'],
    },
  }
})
