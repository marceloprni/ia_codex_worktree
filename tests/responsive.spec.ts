import { expect, test } from '@playwright/test'

const mobileViewports = [
  { name: 'compacto-320', width: 320, height: 700 },
  { name: 'mobile-375', width: 375, height: 812 },
  { name: 'tablet-768', width: 768, height: 1024 },
]

for (const viewport of mobileViewports) {
  test(`hero mantém respiro e não transborda em ${viewport.name}`, async ({ page }, testInfo) => {
    await page.setViewportSize(viewport)
    await page.goto('/')

    const title = page.getByRole('heading', {
      level: 1,
      name: /sua alimentação pode funcionar/i,
    })
    const heroContent = page.locator('.hero__content')

    await expect(title).toBeVisible()
    await expect(heroContent).toBeVisible()

    const layout = await page.evaluate(() => {
      const heading = document.querySelector<HTMLElement>('.hero h1')!
      const content = document.querySelector<HTMLElement>('.hero__content')!
      const headingBox = heading.getBoundingClientRect()
      const contentBox = content.getBoundingClientRect()
      const style = getComputedStyle(heading)

      return {
        documentWidth: document.documentElement.scrollWidth,
        viewportWidth: document.documentElement.clientWidth,
        fontSize: Number.parseFloat(style.fontSize),
        titleInsideContent:
          headingBox.left >= contentBox.left && headingBox.right <= contentBox.right + 1,
        breathingRoom:
          headingBox.top - contentBox.top >= 24 && contentBox.bottom - headingBox.bottom >= 120,
      }
    })

    expect(layout.documentWidth).toBeLessThanOrEqual(layout.viewportWidth)
    expect(layout.titleInsideContent).toBe(true)
    expect(layout.breathingRoom).toBe(true)
    expect(layout.fontSize).toBeLessThanOrEqual(viewport.width <= 375 ? 44 : 58)

    await testInfo.attach(`hero-${viewport.name}`, {
      body: await page.locator('.hero__panel').screenshot(),
      contentType: 'image/png',
    })
  })
}

test('menu hambúrguer abre e fecha corretamente no mobile', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')

  const menuButton = page.locator('.menu-button')
  await expect(menuButton).toBeVisible()
  await expect(menuButton).toHaveAccessibleName('Abrir menu')
  await expect(page.getByRole('navigation', { name: 'Navegação principal' })).toBeHidden()

  await menuButton.click()
  await expect(menuButton).toHaveAttribute('aria-expanded', 'true')
  await expect(menuButton).toHaveAccessibleName('Fechar menu')
  const mobileNavigation = page.getByRole('navigation', { name: 'Navegação mobile' })
  await expect(mobileNavigation).toBeVisible()
  await expect(page.locator('body')).toHaveCSS('overflow', 'hidden')

  await mobileNavigation.getByRole('link', { name: 'Acompanhamento' }).click()
  await expect(mobileNavigation).toBeHidden()
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden')

  await menuButton.click()
  await expect(menuButton).toHaveAccessibleName('Fechar menu')
  await menuButton.click()
  await expect(page.getByRole('navigation', { name: 'Navegação mobile' })).toBeHidden()
})
