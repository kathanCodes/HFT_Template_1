import AxeBuilder from '@axe-core/playwright'
import { expect, test } from './fixtures.js'

const WCAG = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']
const summary = (violations) => violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)
const SECTIONS = [
  'Core Competencies',
  'Market Microstructure',
  'Global infrastructure',
  'Bare-Metal Execution',
  'Research & Whitepapers',
  'The Brain Trust',
  'Talk to the Desk',
]

test.describe('page', () => {
  test('renders every section without console errors or CSP violations', async ({ page, problems }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Precision\s*at the speed\s*of light\./)
    for (const name of SECTIONS) await expect(page.getByRole('heading', { level: 2, name })).toHaveCount(1)
    await page.mouse.wheel(0, 20000)
    await expect(page.locator('footer')).toContainText('fictional')
    expect(problems).toEqual([])
  })

  test('loads no media from third-party hosts', async ({ page }) => {
    const external = []
    page.on('request', (r) => {
      const url = new URL(r.url())
      if (url.hostname !== 'localhost' && !/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname))
        external.push(r.url())
    })
    await page.goto('/')
    await page.mouse.wheel(0, 20000)
    await page.waitForTimeout(500)
    expect(external).toEqual([])
  })

  test('has metadata, favicon, social image, robots and sitemap', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/ApexFlow/)
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /fictional/)
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /^https:\/\/.+\/og-image\.jpg$/)
    for (const path of ['/favicon.svg', '/og-image.jpg', '/robots.txt', '/sitemap.xml', '/media/hero.mp4']) {
      expect((await page.request.get(path)).ok(), path).toBe(true)
    }
  })

  test('is served with security headers', async ({ page }) => {
    const headers = (await page.goto('/')).headers()
    expect(headers['content-security-policy']).toContain("script-src 'self'")
    expect(headers['content-security-policy']).not.toContain('unsafe-inline')
    expect(headers['x-content-type-options']).toBe('nosniff')
  })

  test('the hero video is local, muted and has a poster', async ({ page }) => {
    await page.goto('/')
    const video = page.locator('.hero-video')
    await expect(video).toHaveAttribute('src', '/media/hero.mp4')
    await expect(video).toHaveAttribute('poster', '/media/hero-poster.webp')
    expect(await video.evaluate((v) => v.muted && v.playsInline)).toBe(true)
  })

  test('the market chart is labelled as simulated and fills its frame sharply', async ({ page }) => {
    await page.goto('/#markets')
    const canvas = page.getByRole('img', { name: /Simulated candlestick price chart/ })
    await expect(canvas).toBeVisible()
    await expect(page.getByText('SIMULATED DATA')).toBeVisible()
    const { cssWidth, backing, dpr } = await canvas.evaluate((c) => ({
      cssWidth: c.getBoundingClientRect().width,
      backing: c.width,
      dpr: Math.min(window.devicePixelRatio, 2),
    }))
    expect(Math.abs(backing - cssWidth * dpr)).toBeLessThanOrEqual(1)
  })

  test('the chart animates on screen and pauses off screen', async ({ page }) => {
    await page.goto('/#markets')
    const canvas = page.locator('canvas')
    await expect(canvas).toBeInViewport()
    const snap = () => canvas.evaluate((c) => c.toDataURL())
    const first = await snap()
    await expect.poll(snap, { timeout: 3000 }).not.toBe(first)

    await page.evaluate(() => window.scrollTo(0, 0))
    await page.waitForTimeout(400)
    const paused = await snap()
    await page.waitForTimeout(600)
    expect(await snap()).toBe(paused)
  })

  test('is static for visitors who prefer reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/#markets')
    const canvas = page.locator('canvas')
    const first = await canvas.evaluate((c) => c.toDataURL())
    await page.waitForTimeout(800)
    expect(await canvas.evaluate((c) => c.toDataURL())).toBe(first)
    expect(await page.locator('.hero-video').evaluate((v) => v.autoplay)).toBe(false)
  })

  test('formulas are readable text, not LaTeX source', async ({ page }) => {
    await page.goto('/#research')
    const research = page.locator('#research')
    await expect(research).not.toContainText('\\mu')
    await expect(research).toContainText('dSₜ = μ Sₜ dt')
  })

  test('team names are visible without hovering on touch screens', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'touch only')
    await page.goto('/#team')
    const overlay = page.locator('.portrait-overlay').first()
    await overlay.scrollIntoViewIfNeeded()
    await expect(overlay.getByRole('heading', { level: 3, name: 'Elena Rostova' })).toBeInViewport()
    expect(await overlay.evaluate((el) => getComputedStyle(el).transform)).toBe('none')
  })

  test('team portraits load when scrolled into view', async ({ page }) => {
    await page.goto('/')
    for (const img of await page.locator('.portrait-image').all()) {
      await img.scrollIntoViewIfNeeded()
      await expect(img).toHaveAttribute('alt', /^Portrait of /)
      await expect.poll(() => img.evaluate((el) => el.complete && el.naturalWidth)).toBeGreaterThan(0)
    }
  })

  test('card titles fit on one line', async ({ page }) => {
    await page.goto('/')
    for (const title of await page.locator('.vp-title').all()) {
      const lines = await title.evaluate((el) =>
        Math.round(el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight || 0) || 1),
      )
      const fits = await title.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)
      expect(fits).toBe(true)
      expect(lines).toBeLessThanOrEqual(1)
    }
  })

  for (const width of [320, 375, 768, 1440]) {
    test(`does not scroll horizontally at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.goto('/')
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0)
    })
  }
})

test.describe('boot sequence', () => {
  test('plays once per session and then reveals the page', async ({ page, problems }) => {
    await page.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false }))
    await page.goto('/')
    await expect(page.locator('.preloader-overlay')).toBeVisible()
    await expect(page.locator('.preloader-overlay')).toHaveCount(0, { timeout: 5000 })
    await expect(page.locator('.hero-content')).toHaveClass(/hero-booted/)
    await page.reload()
    await expect(page.locator('.preloader-overlay')).toHaveCount(0)
    expect(problems).toEqual([])
  })
})

test.describe('navigation', () => {
  test('the skip link moves focus to the main content', async ({ page }) => {
    await page.goto('/')
    await page.keyboard.press('Tab')
    await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.locator('main')).toBeFocused()
  })

  test('the menu is a keyboard-accessible modal dialog', async ({ page }) => {
    await page.goto('/')
    const open = page.getByRole('button', { name: 'Open menu' })
    await expect(open).toHaveAttribute('aria-expanded', 'false')
    await open.click()
    const menu = page.getByRole('dialog', { name: 'Site menu' })
    await expect(menu).toBeVisible()
    await expect(menu.getByRole('button', { name: 'Close menu' })).toBeFocused()
    for (let i = 0; i < 12; i++) await page.keyboard.press('Tab')
    expect(await menu.evaluate((el) => el.contains(document.activeElement))).toBe(true)
    await page.keyboard.press('Escape')
    await expect(menu).toBeHidden()
    await expect(open).toBeFocused()
  })

  test('menu links close the menu and scroll to their section', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Open menu' }).click()
    await page.getByRole('dialog').getByRole('link', { name: 'Research' }).click()
    await expect(page.getByRole('dialog')).toBeHidden()
    await expect(page).toHaveURL(/#research$/)
    await expect(page.getByRole('heading', { name: 'Research & Whitepapers' })).toBeInViewport()
  })

  test('menu link text stays readable on hover and focus', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Open menu' }).click()
    const link = page.getByRole('dialog').getByRole('link', { name: 'Markets' })
    await link.focus()
    // The highlight bar must cover the whole word, since the text turns black.
    const covered = await link.evaluate((el) => {
      const bar = getComputedStyle(el, '::before')
      return parseFloat(bar.height) >= el.getBoundingClientRect().height - 1
    })
    expect(covered).toBe(true)
  })

  test('every in-page link has a target and there are no "#" links', async ({ page }) => {
    await page.goto('/')
    const hrefs = await page.$$eval('a[href^="#"]', (links) => [...new Set(links.map((a) => a.getAttribute('href')))])
    expect(hrefs.length).toBeGreaterThan(5)
    for (const href of hrefs) {
      expect(href).not.toBe('#')
      await expect(page.locator(href), href).toHaveCount(1)
    }
  })

  test('contact links open pre-addressed e-mails', async ({ page }) => {
    await page.goto('/#contact')
    await expect(page.getByRole('link', { name: /contact@example\.com/ })).toHaveAttribute(
      'href',
      /^mailto:contact@example\.com\?subject=/,
    )
    await expect(page.getByRole('link', { name: /careers@example\.com/ })).toHaveAttribute(
      'href',
      /^mailto:careers@example\.com\?subject=/,
    )
  })
})

test.describe('WCAG 2.2 AA (axe)', () => {
  test('the page has no violations', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    const { violations } = await new AxeBuilder({ page }).withTags(WCAG).analyze()
    expect(summary(violations)).toEqual([])
  })

  test('the open menu has no violations', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await page.getByRole('button', { name: 'Open menu' }).click()
    const { violations } = await new AxeBuilder({ page }).include('#site-menu').withTags(WCAG).analyze()
    expect(summary(violations)).toEqual([])
  })
})

test('deep links scroll to their section on first load', async ({ page }) => {
  await page.goto('/#research')
  await expect(page.getByRole('heading', { name: 'Research & Whitepapers' })).toBeInViewport()
})
