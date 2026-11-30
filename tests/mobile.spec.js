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

test('image page headers are taller on mobile', async ({ page }) => {
  await page.goto('/services/')

  const metrics = await page.evaluate(() => {
    const header = document.querySelector('#main header')
    const inner = header.querySelector('div.relative.mx-auto')
    return {
      topPadding: Number.parseFloat(getComputedStyle(inner).paddingTop),
      height: header.getBoundingClientRect().height,
    }
  })

  expect(metrics.topPadding).toBeGreaterThanOrEqual(160)
  expect(metrics.height).toBeGreaterThanOrEqual(440)
})

test('page sections share one flat background colour', async ({ page }) => {
  for (const { path } of routes) {
    await page.goto(path)

    const surfaces = page.locator('#main .glass-section')
    expect(await surfaces.count(), `${path} has no glass section`).toBeGreaterThan(0)

    const styles = await surfaces.evaluateAll((elements) =>
      elements.map((element) => {
        const style = getComputedStyle(element)
        return {
          color: style.backgroundColor,
          image: style.backgroundImage,
          backdrop: style.backdropFilter,
        }
      }),
    )

    expect(
      new Set(styles.map((style) => style.color)).size,
      `${path} has inconsistent section colours`,
    ).toBe(1)

    for (const style of styles) {
      expect(style.image, `${path} has a section gradient`).toBe('none')
      expect(style.backdrop, `${path} has a section backdrop filter`).toBe('none')
    }
  }
})

test('page sections have no divider borders', async ({ page }) => {
  for (const { path } of routes) {
    await page.goto(path)

    const styles = await page.locator('#main .glass-section').evaluateAll((elements) =>
      elements.map((element) => {
        const style = getComputedStyle(element)
        return {
          top: style.borderTopWidth,
          bottom: style.borderBottomWidth,
          shadow: style.boxShadow,
        }
      }),
    )

    for (const style of styles) {
      expect(style.top, `${path} has a top border`).toBe('0px')
      expect(style.bottom, `${path} has a bottom border`).toBe('0px')
      expect(style.shadow, `${path} has an inset highlight`).toBe('none')
    }
  }
})

test('page headers keep their images and the hero keeps its video', async ({ page }) => {
  await page.goto('/pricing/')
  await expect(page.locator('#main header img')).toHaveAttribute(
    'src',
    '/media/mars-opposition.jpg',
  )

  await page.goto('/')
  const heroVideo = page.locator('#top video')
  await expect(heroVideo).toHaveAttribute('src', '/media/Mars%20Opposition_V5.mp4')
  await expect(heroVideo).toHaveAttribute('poster', '/media/mars-opposition.jpg')
})

test('page headings and their content have breathing room on mobile', async ({ page }) => {
  await page.goto('/pricing/')

  const metrics = await page.evaluate(() => {
    const heading = document.querySelector('#main header h1')
    const intro = document.querySelector('#main header p')
    const action = document.querySelector('#main header a')
    const style = getComputedStyle(heading)
    const box = (element) => element.getBoundingClientRect()

    return {
      leading: Number.parseFloat(style.lineHeight) / Number.parseFloat(style.fontSize),
      introGap: box(intro).top - box(heading).bottom,
      actionGap: box(action).top - box(intro).bottom,
    }
  })

  expect(metrics.leading).toBeGreaterThanOrEqual(1.05)
  expect(metrics.introGap).toBeGreaterThanOrEqual(14)
  expect(metrics.actionGap).toBeGreaterThanOrEqual(14)
})

test('services page cards are generously sized on mobile', async ({ page }) => {
  await page.goto('/services/')

  const cards = page.locator('#main section a[href^="/services/"]')
  expect(await cards.count()).toBe(4)

  const metrics = await cards.evaluateAll((elements) =>
    elements.map((element) => ({
      height: element.getBoundingClientRect().height,
      padding: Number.parseFloat(getComputedStyle(element).paddingTop),
    })),
  )

  for (const card of metrics) {
    expect(card.height, 'service card is too short').toBeGreaterThanOrEqual(383)
    expect(card.padding, 'service card has too little padding').toBeGreaterThanOrEqual(24)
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

test('service card descriptions stay readable on desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/services/')

  const sizes = await page
    .locator('#main section a[href^="/services/"] p')
    .evaluateAll((elements) =>
      elements.map((element) => Number.parseFloat(getComputedStyle(element).fontSize)),
    )

  expect(sizes.length).toBe(4)
  for (const size of sizes) {
    expect(size, 'service card description is too small').toBeGreaterThanOrEqual(16)
  }
})

test('footer contact details stay left-aligned on desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/services/')

  const metrics = await page.evaluate(() => {
    const column = document.querySelector('footer div > div > div')
    const email = column.querySelector('a[href^="mailto:"]')
    const place = [...column.querySelectorAll('p')].find((p) => p.textContent.includes('India'))
    const box = (element) => element.getBoundingClientRect()
    return {
      offset: box(place).left - box(column).left,
      gap: box(place).top - box(email).bottom,
    }
  })

  expect(Math.abs(metrics.offset), 'footer place is indented').toBeLessThanOrEqual(1)
  expect(metrics.gap, 'footer place sits beside the email').toBeGreaterThanOrEqual(0)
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
