import { expect, test } from '@playwright/test'

test('home page renders and links to projects', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle('bossoq.live')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('bossoq')

  await page.getByRole('link', { name: 'Projects' }).click()
  await expect(page).toHaveURL('/projects')
  await expect(page.getByRole('heading', { name: 'Projects' })).toBeVisible()
  await expect(page.getByRole('link', { name: '[GitHub]' }).first()).toBeVisible()
})

test('theme toggle persists across reloads', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  const html = page.locator('html')
  await expect(html).not.toHaveClass(/dark/)

  await page.getByRole('button', { name: /Toggle Dark mode/ }).click()
  await expect(html).toHaveClass(/dark/)

  await page.reload()
  await expect(html).toHaveClass(/dark/)
  await expect(page.getByRole('button', { name: /Toggle Light mode/ })).toBeVisible()
})

test('dark preference is applied before the app hydrates', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.route('**/_app/**', (route) => route.abort())
  await page.goto('/')
  await expect(page.locator('html')).toHaveClass(/dark/)
})

test('about modal opens and closes', async ({ page }) => {
  await page.goto('/')
  const dialog = page.getByRole('dialog')

  await page.getByRole('button', { name: 'About this site' }).click()
  await expect(dialog).toBeVisible()
  await expect(dialog).toContainText('Changelog')
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()

  await page.getByRole('button', { name: 'About this site' }).click()
  await page.getByRole('button', { name: 'Close' }).click()
  await expect(dialog).toBeHidden()
})
