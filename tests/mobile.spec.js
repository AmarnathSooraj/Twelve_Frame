import { test, expect } from '@playwright/test'

// One representative page per template in the app.
const routes = [
  { path: '/', name: 'home' },
  { path: '/services/', name: 'services overview' },
  { path: '/services/ai-video-ads/', name: 'service detail' },
  { path: '/work/', name: 'work index' },
  { path: '/work/dinosaur-film/', name: 'case study' },
  { path: '/about/', name: 'about' },
  { path: '/pricing/', name: 'pricing' },
  { path: '/faq/', name: 'FAQ' },
  { path: '/contact/', name: 'contact' },
  { path: '/privacy/', name: 'privacy' },
  { path: '/terms/', name: 'terms' },
  { path: '/does-not-exist/', name: 'not found' },
]

// These expectations mirror the mobile overrides in src/main.css.
const mobileSizes = { xs: 13, sm: 16, base: 17 }
const desktopSizes = { xs: 12, sm: 14 }

async function fontSizeOf(locator) {
  return locator.evaluate((el) => Number.parseFloat(getComputedStyle(el).fontSize))
}

test.beforeEach(async ({ page }) => {
  // Keep the suite offline-friendly: no remote fonts, and no large video downloads.
  await page.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (route) => route.abort())
  await page.route('**/*.mp4', (route) => route.abort())
})

for (const { path, name } of routes) {
  test(`renders ${name} on a phone without horizontal overflow`, async ({ page }) => {
    await page.goto(path)

    await expect(page.locator('h1').first()).toBeVisible()
    await expect(page.locator('footer')).toBeAttached()

    const widths = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      client: document.documentElement.clientWidth,
    }))
    expect(widths.scroll).toBeLessThanOrEqual(widths.client + 1)
  })
}

test('page sections use a frosted glass surface', async ({ page }) => {
  for (const { path } of routes) {
    await page.goto(path)

    const surfaces = page.locator('#main .glass-section')
    expect(await surfaces.count(), `${path} has no glass section`).toBeGreaterThan(0)

    const styles = await surfaces.evaluateAll((elements) =>
      elements.map((element) => {
        const style = getComputedStyle(element)
        return {
          backdrop: style.backdropFilter,
          background: style.backgroundImage,
        }
      }),
    )

    for (const style of styles) {
      expect(style.backdrop).toContain('blur')
      expect(style.background).toContain('gradient')
    }
  }
})

test('the small type steps are legible on mobile', async ({ page }) => {
  await page.goto('/')

  expect(await fontSizeOf(page.locator('main .text-sm:visible').first())).toBe(mobileSizes.sm)
  expect(await fontSizeOf(page.locator('main .text-xs:visible').first())).toBe(mobileSizes.xs)

  await page.goto('/about/')
  expect(await fontSizeOf(page.locator('main .text-base:visible').first())).toBe(mobileSizes.base)
})

test('desktop keeps the original type scale', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/')

  // Check the theme tokens themselves: many elements also carry `sm:`/`lg:`
  // overrides, so a computed element size would not isolate the base scale.
  const tokens = await page.evaluate(() => {
    const style = getComputedStyle(document.documentElement)
    return {
      xs: style.getPropertyValue('--text-xs').trim(),
      sm: style.getPropertyValue('--text-sm').trim(),
    }
  })

  expect(tokens.xs).toBe(`${desktopSizes.xs}px`)
  expect(tokens.sm).toBe(`${desktopSizes.sm}px`)
})

test('form controls are large enough to avoid iOS zoom', async ({ page }) => {
  await page.goto('/contact/')

  const sizes = await page
    .locator('input, textarea, select')
    .evaluateAll((elements) =>
      elements.map((element) => Number.parseFloat(getComputedStyle(element).fontSize)),
    )

  expect(sizes.length).toBeGreaterThan(0)
  for (const size of sizes) {
    expect(size).toBeGreaterThanOrEqual(16)
  }
})

test('action buttons are frosted pills', async ({ page }) => {
  await page.goto('/')

  const cta = page.locator('main a').filter({ hasText: 'Book a call' }).first()
  await expect(cta).toBeVisible()

  const shape = await cta.evaluate((element) => {
    const style = getComputedStyle(element)
    return {
      radius: Number.parseFloat(style.borderRadius),
      height: element.getBoundingClientRect().height,
      backdrop: style.backdropFilter,
    }
  })

  expect(shape.radius).toBeGreaterThanOrEqual(shape.height / 2 - 1)
  expect(shape.backdrop).toContain('blur')

  const toggleRadius = await page
    .getByRole('button', { name: 'Open menu' })
    .evaluate((element) => Number.parseFloat(getComputedStyle(element).borderRadius))
  expect(toggleRadius).toBeGreaterThanOrEqual(21)
})

test('the mobile menu opens and navigates', async ({ page }) => {
  await page.goto('/')

  const toggle = page.getByRole('button', { name: 'Open menu' })
  const box = await toggle.boundingBox()
  expect(box.height).toBeGreaterThanOrEqual(44)

  await toggle.click()
  const menu = page.getByRole('navigation', { name: 'Mobile' })
  await expect(menu).toBeVisible()

  await menu.getByRole('link', { name: /Pricing/ }).click()
  await expect(page).toHaveURL(/\/pricing\/?$/)
  await expect(page.locator('h1')).toHaveText('AI video pricing')
})
