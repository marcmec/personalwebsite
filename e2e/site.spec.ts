import { expect, test } from '@playwright/test'

const versions = [
  { path: '/', lang: 'pt-BR', dev: 'Construo produtos', professor: 'Ensino quem', switchTo: 'EN', otherUrl: /\/en$/ },
  { path: '/en', lang: 'en', dev: 'I build web', professor: 'I teach the people', switchTo: 'PT', otherUrl: /:\d+\/$/ },
]

for (const v of versions) {
  test.describe(`versão ${v.lang}`, () => {
    test('mostra os produtos com os links certos e sem erros', async ({ page }) => {
      const errors: string[] = []
      page.on('pageerror', (e) => errors.push(e.message))
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
      await page.goto(v.path)

      await expect(page.locator('html')).toHaveAttribute('lang', v.lang)
      await expect(page.getByRole('heading', { name: 'Nosso Chef' })).toBeVisible()
      await expect(page.getByRole('heading', { name: 'Divisus', exact: true })).toBeVisible()
      await expect(page.locator('a[href="https://nossochef.com.br"]')).toHaveCount(1)
      await expect(page.locator('a[href="https://www.divisus.com.br"]')).toHaveCount(1)
      await expect(page.locator('[data-scene="ready"]')).toBeVisible({ timeout: 20_000 })
      expect(errors).toEqual([])
    })

    test('alterna entre dev e professor', async ({ page }) => {
      await page.goto(v.path)
      await expect(page.getByRole('heading', { level: 1 })).toContainText(v.dev)
      const professor = page.getByRole('button', { name: 'Professor' })
      await professor.click()
      await expect(professor).toHaveAttribute('aria-pressed', 'true')
      await expect(page.getByRole('heading', { level: 1 })).toContainText(v.professor)
      await expect(page.locator('[data-scene="ready"]')).toBeVisible({ timeout: 20_000 })
    })

    test('troca de idioma e declara as duas versões', async ({ page }) => {
      await page.goto(v.path)
      await expect(page.locator('link[rel="alternate"][hreflang="pt-BR"]')).toHaveCount(1)
      await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveCount(1)
      await page.getByRole('link', { name: new RegExp(`^${v.switchTo}`) }).click()
      await expect(page).toHaveURL(v.otherUrl)
    })

    test('não cria rolagem horizontal', async ({ page }) => {
      await page.goto(v.path)
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
      expect(overflow).toBeLessThanOrEqual(0)
    })
  })
}

test('endereços antigos levam aos produtos', async ({ page }) => {
  await page.goto('/works/smzinho')
  await expect(page).toHaveURL(/\/#products$/)
})

test('endereço inexistente responde 404', async ({ page }) => {
  const response = await page.goto('/nao-existe')
  expect(response?.status()).toBe(404)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Página não encontrada')
})
