import { test, expect } from '@playwright/test'
import { mkdirSync } from 'node:fs'

const SHOTS = 'test-results/screenshots'
mkdirSync(SHOTS, { recursive: true })

async function box(page: import('@playwright/test').Page, selector: string) {
  const loc = page.locator(selector).first()
  await expect(loc).toBeVisible()
  const b = await loc.boundingBox()
  if (!b) throw new Error(`No bounding box for ${selector}`)
  return b
}

function expectClose(actual: number, expected: number, label: string, tolerance = 2) {
  expect(Math.abs(actual - expected), `${label}: got ${actual}, expected ${expected}`).toBeLessThanOrEqual(
    tolerance,
  )
}

test('home 1440 boxes match the design and take a screenshot', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  // Pause autoplay for the screenshot.
  await page.hover('.carousel-viewport')
  await page.waitForTimeout(150)

  const bodyH = await page.evaluate(() => document.body.scrollHeight)
  expect(bodyH).toBe(3072)

  const hero = await box(page, '.hero')
  expectClose(hero.y, 100, 'hero y')
  expectClose(hero.height, 800, 'hero height')
  expectClose(hero.width, 1440, 'hero width')

  const title = await box(page, '.hero-title')
  expectClose(title.x, 20, 'hero title x')
  expectClose(title.y, 100, 'hero title y')
  expectClose(title.width, 467, 'hero title width')
  expectClose(title.height, 400, 'hero title height')

  const tagline = await box(page, '.hero-tagline')
  expectClose(tagline.x, 20, 'tagline x')
  expectClose(tagline.y, 690, 'tagline y')
  expectClose(tagline.width, 467, 'tagline width')
  expectClose(tagline.height, 210, 'tagline height')

  const carousel = await box(page, '.hero-carousel')
  expectClose(carousel.x, 487, 'carousel x')
  expectClose(carousel.y, 100, 'carousel y')
  expectClose(carousel.width, 953, 'carousel width')
  expectClose(carousel.height, 800, 'carousel height')

  const cards = page.locator('.carousel-item[data-visible="true"]')
  await expect(cards).toHaveCount(2)
  const c1 = await cards.nth(0).boundingBox()
  const c2 = await cards.nth(1).boundingBox()
  expect(c1 && c2).toBeTruthy()
  expectClose(c1!.x, 487, 'first card x')
  expectClose(c1!.width, 466.5, 'first card width')
  expectClose(c1!.height, 800, 'first card height')
  expectClose(c2!.x - (c1!.x + c1!.width), 20, 'card gap')
  expectClose(c2!.x + c2!.width, 1440, 'second card right edge')

  const art = await box(page, '.project-card-art-clip')
  expectClose(art.x, 508, 'card art x')
  expectClose(art.y, 111, 'card art y')
  expectClose(art.width, 425, 'card art width')
  expectClose(art.height, 580, 'card art height')

  const desc = await box(page, '.project-card-description')
  expectClose(desc.x, 509, 'card description x')
  expectClose(desc.y, 800, 'card description y')
  expectClose(desc.width, 425, 'card description width')
  expectClose(desc.height, 91, 'card description height')

  const allProjects = await box(page, '.all-link-strip-projects')
  expectClose(allProjects.y, 900, 'all projects y')
  expectClose(allProjects.height, 40, 'all projects height')

  const recent = await box(page, '.recent-heading')
  expectClose(recent.y, 940, 'recent heading y')
  expectClose(recent.height, 100, 'recent heading height')

  const headers = await box(page, '.recent-headers')
  expectClose(headers.y, 1040, 'recent headers y')
  expectClose(headers.height, 60, 'recent headers height')
  const headerBoxes = await page.locator('.recent-headers span').evaluateAll((els) =>
    els.map((e) => ({ text: e.textContent, x: e.getBoundingClientRect().x })),
  )
  expectClose(headerBoxes.find((h) => h.text === 'Year')!.x, 10, 'Year header x')
  expectClose(headerBoxes.find((h) => h.text === 'Title')!.x, 298, 'Title header x')
  expectClose(headerBoxes.find((h) => h.text === 'Written by')!.x, 1162, 'Written by x')

  const groups = page.locator('.post-group')
  await expect(groups).toHaveCount(2)
  const g1 = await groups.nth(0).boundingBox()
  const g2 = await groups.nth(1).boundingBox()
  expectClose(g1!.x, 10, 'first group x')
  expectClose(g1!.width, 1420, 'first group width')
  expectClose(g1!.y, 1100, 'first group y')
  expectClose(g1!.height, 200, 'first group height')
  expectClose(g2!.y, 1300, 'second group y')
  expectClose(g2!.height, 100, 'second group height')

  const row = await box(page, '.post-row')
  expectClose(row.x, 298, 'post row x')
  expectClose(row.height, 100, 'post row height')
  const rowTitle = await box(page, '.post-row-title')
  const rowAuthor = await box(page, '.post-row-author')
  expectClose(rowTitle.x, 298, 'post title x')
  expectClose(rowAuthor.x, 1162, 'post author x')
  expectClose(rowAuthor.width, 268, 'post author width')

  const allPosts = await box(page, '.all-link-strip-posts')
  expectClose(allPosts.y, 1400, 'all posts y')
  expectClose(allPosts.height, 40, 'all posts height')

  const teamWrap = await box(page, '.team-home-wrap')
  expectClose(teamWrap.y, 1600, 'team y')
  const teamHeading = await box(page, '.team-heading')
  expectClose(teamHeading.height, 104, 'team heading height')
  const teamHeaders = await box(page, '.team-headers')
  expectClose(teamHeaders.y, 1704, 'team headers y')
  const teamHeaderBoxes = await page.locator('.team-headers span').evaluateAll((els) =>
    els.map((e) => ({ text: e.textContent, x: e.getBoundingClientRect().x })),
  )
  expectClose(teamHeaderBoxes.find((h) => h.text === 'Year')!.x, 10, 'Year team x')
  expectClose(teamHeaderBoxes.find((h) => h.text === 'Core')!.x, 298, 'Core team x')
  expectClose(teamHeaderBoxes.find((h) => h.text === 'Crew')!.x, 874, 'Crew team x')

  const blocks = page.locator('.team-block')
  await expect(blocks).toHaveCount(3)
  const b0 = await blocks.nth(0).boundingBox()
  const b1 = await blocks.nth(1).boundingBox()
  const b2 = await blocks.nth(2).boundingBox()
  expectClose(b0!.y, 1764, 'first team block y')
  expectClose(b0!.height, 168, 'first team block height')
  expectClose(b1!.y, 1932, 'second team block y')
  expectClose(b1!.height, 168, 'second team block height')
  expectClose(b2!.y, 2100, 'third team block y')
  expectClose(b2!.height, 448, 'third team block height')

  const core = await box(page, '.team-column-core')
  const crew = await box(page, '.team-column-crew')
  expectClose(core.x, 298, 'core column x')
  expectClose(core.width, 566, 'core column width')
  expectClose(crew.x, 864, 'crew column x')
  expectClose(crew.width, 566, 'crew column width')

  const memberRows = page.locator('.team-block.is-open .member-row')
  await expect(memberRows.first()).toBeVisible()
  const m0 = await memberRows.first().boundingBox()
  expectClose(m0!.x, 298, 'member row x')
  expectClose(m0!.height, 56, 'member row height')
  await expect(memberRows).toHaveCount(16)

  const allMembers = await box(page, '.all-link-strip-members')
  expectClose(allMembers.y, 2548, 'all members y')
  expectClose(allMembers.height, 40, 'all members height')

  const gap = await box(page, '.team-bottom-gap')
  expectClose(gap.y, 2588, 'team bottom gap y')
  expectClose(gap.height, 256, 'team bottom gap height')

  const footer = await box(page, '.site-footer')
  expectClose(footer.y, 2844, 'footer y')
  expectClose(footer.height, 228, 'footer height')
  expect(footer.y + footer.height).toBe(3072)

  const line = await box(page, '.site-footer-line')
  expectClose(line.x, 20, 'footer line x')
  expectClose(line.y, 2980, 'footer line y')
  expectClose(line.height, 40, 'footer line height')

  await page.screenshot({ path: `${SHOTS}/home-1440.png`, fullPage: true })
})

test('article 1440 boxes, math and MDX props match the design', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/posts/tracing-a-models-prediction/')
  await page.evaluate(() => document.fonts.ready)

  const title = await box(page, '.article-title')
  expectClose(title.x, 240, 'article title x')
  expectClose(title.y, 176, 'article title y')
  expectClose(title.width, 960, 'article title width')
  const gridTop = title.y + title.height + 80

  const toc = await box(page, '.toc')
  expectClose(toc.x, 56, 'toc x')
  expectClose(toc.y, gridTop, 'toc y')
  expectClose(toc.width, 220, 'toc width')
  const tocItems = page.locator('.toc-item')
  await expect(tocItems).toHaveCount(4)
  expectClose((await tocItems.first().boundingBox())!.height, 66, 'toc item height')

  const hero = await box(page, '.hero-art')
  expectClose(hero.x, 360, 'hero x')
  expectClose(hero.y, gridTop, 'hero y')
  expectClose(hero.width, 720, 'hero width')
  expectClose(hero.height, 404, 'hero height')
  const heroSvg = await box(page, '.hero-art svg')
  expectClose(heroSvg.x, 360, 'hero svg x')
  expectClose(heroSvg.width, 720, 'hero svg width')
  expectClose(
    heroSvg.y - hero.y,
    hero.y + hero.height - (heroSvg.y + heroSvg.height),
    'hero svg vertically centred',
    1,
  )

  const meta = await box(page, '.meta-rail')
  expectClose(meta.x, 1164, 'meta x')
  expectClose(meta.y, gridTop, 'meta y')
  expectClose(meta.width, 220, 'meta width')
  await expect(page.locator('.meta-row')).toHaveCount(3)
  const metaText = await page.locator('.meta-rail').innerText()
  expect(metaText).toContain('Published')
  expect(metaText).toContain('Dec 22, 2026')
  expect(metaText).toContain('Team')
  expect(metaText).toContain('Simulations')
  expect(metaText).toContain('Interpretability')
  expect(metaText).toContain('Attribution graphs')
  expect(metaText).toContain('Methods')

  const related = await box(page, '.related-rail')
  expectClose(related.x, 1164, 'related x')
  expectClose(related.y, meta.y + meta.height + 48, 'related y')
  expectClose(related.width, 220, 'related width')
  await expect(page.locator('.related-item')).toHaveCount(2)

  const body = await box(page, '.article-body')
  expectClose(body.x, 360, 'body x')
  expectClose(body.y, hero.y + hero.height + 80, 'body y')
  expectClose(body.width, 720, 'body width')

  const fig1 = await box(page, '.fig-attribution')
  expectClose(fig1.x, 360, 'attribution x')
  expectClose(fig1.width, 720, 'attribution width')
  expectClose(fig1.height, 378, 'attribution height')
  const fig2 = await box(page, '.fig-cumulative')
  expectClose(fig2.width, 720, 'cumulative width')
  expectClose(fig2.height, 245, 'cumulative height')

  const table = await box(page, '.mdx-data-table')
  expectClose(table.x, 360, 'table x')
  expectClose(table.width, 720, 'table width')
  expectClose(table.height, 143, 'table height', 2)

  // MDX array and object props arrived.
  const fig1Text = await page.locator('.fig-attribution').textContent()
  for (const token of ['Grass', 'is', '…', 'Plant context', '+0.62', 'Color relation', '+0.27', 'Completion cue', '+0.11', 'green']) {
    expect(fig1Text).toContain(token)
  }
  const tableText = await page.locator('.mdx-data-table').innerText()
  for (const token of ['Rank', 'Feature', 'Contribution', 'Cumulative', 'Plant context', '+0.62', '62%', 'Completion cue', '100%']) {
    expect(tableText).toContain(token)
  }

  // Equations: SVG only, no box, border, label or TeX source.
  const eq = page.locator('.mdx-equation')
  await expect(eq).toHaveCount(1)
  await expect(eq.locator('mjx-container mjx-container')).toHaveCount(0)
  await expect(eq.locator('mjx-container')).toHaveCount(1)
  await expect(eq.locator('svg')).toHaveCount(1)
  const eqText = (await eq.textContent())?.trim() ?? ''
  expect(eqText).not.toContain('$$')
  expect(eqText).not.toContain('\\sum')
  expect(eqText.replace(/[0-9swnai=+]/g, '')).toBe('')
  const eqStyle = await eq.evaluate((el) => {
    const cs = getComputedStyle(el)
    return {
      border: cs.borderTopWidth + cs.borderBottomWidth + cs.borderLeftWidth + cs.borderRightWidth,
      bg: cs.backgroundColor,
      height: el.getBoundingClientRect().height,
      fontSize: getComputedStyle(el.querySelector('mjx-container')!).fontSize,
    }
  })
  expect(eqStyle.border).toBe('0px0px0px0px')
  expect(eqStyle.bg).toBe('rgba(0, 0, 0, 0)')
  expectClose(eqStyle.height, 93, 'equation height', 5)
  expect(parseFloat(eqStyle.fontSize)).toBeGreaterThanOrEqual(32)
  expect(parseFloat(eqStyle.fontSize)).toBeLessThanOrEqual(36)

  // Heading ids map to TOC anchors.
  const h2ids = await page.locator('.article-body h2').evaluateAll((els) => els.map((e) => e.id))
  const tocHrefs = await page.locator('.toc-item').evaluateAll((els) => els.map((e) => e.getAttribute('href')))
  expect(tocHrefs).toEqual(h2ids.map((id) => `#${id}`))
  expect(h2ids).toEqual(['reading-the-graph', 'scoring-a-contribution', 'comparing-features', 'outlook'])

  const footer = await box(page, '.site-footer')
  expectClose(footer.y, body.y + body.height + 120, 'footer y')
  expectClose(footer.height, 228, 'footer height')

  await page.screenshot({ path: `${SHOTS}/article-1440.png`, fullPage: true })
})

test('other pages render with landmarks and one h1', async ({ page }) => {
  const cases: { path: string; h1: string }[] = [
    { path: '/posts/', h1: 'Posts' },
    { path: '/projects/', h1: 'Projects' },
    { path: '/projects/penrose/', h1: 'Penrose' },
    { path: '/team/', h1: 'Team' },
    { path: '/404.html', h1: '404' },
  ]
  for (const c of cases) {
    await page.goto(c.path)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('h1')).toHaveText(c.h1)
    await expect(page.locator('header.site-nav')).toBeVisible()
    await expect(page.locator('main')).toHaveCount(1)
    await expect(page.locator('footer')).toBeVisible()
  }
  await page.goto('/posts/')
  await expect(page.locator('.post-row')).toHaveCount(3)
  await page.goto('/projects/')
  const cols = await page.locator('.projects-grid').evaluate((el) => getComputedStyle(el).gridTemplateColumns)
  expect(cols.split(' ').length).toBe(2)
  await expect(page.locator('.projects-grid .project-card')).toHaveCount(2)
  await page.goto('/projects/penrose/')
  await expect(page.locator('.meta-rail')).toHaveCount(0)
  await expect(page.locator('.article-title')).toHaveText('Penrose')
  await expect(page.locator('.hero-art')).toBeVisible()
  await page.goto('/404.html')
  const code = await page.locator('.not-found-code').evaluate((el) => ({
    text: el.textContent?.trim(),
    border: getComputedStyle(el).borderTopWidth,
    font: getComputedStyle(el).fontFamily,
  }))
  expect(code.text).toBe('404')
  expect(code.border).toBe('1px')
})

test('carousel shows two cards, steps, and loops five times without blank frames', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await expect(page.locator('.carousel-item[data-visible="true"]')).toHaveCount(2)
  const firstSlug = async () =>
    page.locator('.carousel-item[data-visible="true"]').first().locator('.project-card').getAttribute('href')
  const initial = await firstSlug()
  const pressRight = async () => {
    await page.locator('.carousel-item[data-visible="true"] a').first().focus()
    await page.keyboard.press('ArrowRight')
  }
  await pressRight()
  await page.waitForTimeout(900)
  const afterOne = await firstSlug()
  expect(afterOne).not.toBe(initial)
  const visible = page.locator('.carousel-item[data-visible="true"]')
  await expect(visible).toHaveCount(2)
  const b0 = await visible.nth(0).boundingBox()
  const b1 = await visible.nth(1).boundingBox()
  expectClose(b0!.x, 487, 'stepped first x')
  expectClose(b1!.x, 973.5, 'stepped second x')
  expectClose(b1!.x + b1!.width, 1440, 'stepped right edge')

  for (let i = 0; i < 5; i++) {
    await pressRight()
    await page.waitForTimeout(850)
    await expect(page.locator('.carousel-item[data-visible="true"]')).toHaveCount(2)
    const boxes = await page.locator('.carousel-item[data-visible="true"]').evaluateAll((els) =>
      els.map((el) => {
        const r = el.getBoundingClientRect()
        const card = el.querySelector('.project-card')
        return { x: r.x, w: r.width, h: r.height, href: card?.getAttribute('href') ?? '' }
      }),
    )
    expectClose(boxes[0].x, 487, `step ${i} first x`)
    expectClose(boxes[1].x, 973.5, `step ${i} second x`)
    expect(boxes.every((b) => b.w > 400 && b.h === 800 && b.href)).toBe(true)
  }
})

test('carousel autoplay advances and pauses on hover', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  const firstHref = () =>
    page.locator('.carousel-item[data-visible="true"] .project-card').first().getAttribute('href')
  const initial = await firstHref()
  await page.hover('.hero-carousel')
  await page.waitForTimeout(4300)
  expect(await firstHref()).toBe(initial)
  await page.mouse.move(10, 850)
  await page.waitForTimeout(5000)
  expect(await firstHref()).not.toBe(initial)
})

test('accordion opens one year and collapses the previous', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  const blocks = page.locator('.team-block')
  const buttons = page.locator('.team-block .year-button')
  // Build uses defaultOpenYear=2025 for deterministic acceptance screenshots.
  await expect(buttons.nth(2)).toHaveAttribute('aria-expanded', 'true')
  await expect(blocks.nth(2)).toHaveClass(/is-open/)
  await expect(buttons.nth(0)).toHaveAttribute('aria-expanded', 'false')

  await buttons.nth(0).click()
  await expect(buttons.nth(0)).toHaveAttribute('aria-expanded', 'true')
  await expect(buttons.nth(2)).toHaveAttribute('aria-expanded', 'false')
  await expect(blocks.nth(0)).toHaveClass(/is-open/)
  await expect(blocks.nth(2)).toHaveClass(/is-collapsed/)
  await expect(page.locator('.team-block.is-open')).toHaveCount(1)

  await buttons.nth(1).click()
  await expect(buttons.nth(1)).toHaveAttribute('aria-expanded', 'true')
  await expect(buttons.nth(0)).toHaveAttribute('aria-expanded', 'false')
  await expect(page.locator('.team-block.is-open')).toHaveCount(1)

  // Clicking the already open year does nothing.
  await buttons.nth(1).click()
  await expect(buttons.nth(1)).toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('.team-block.is-open')).toHaveCount(1)

  // Opening by clicking a collapsed block also works.
  await blocks.nth(2).click({ position: { x: 400, y: 100 } })
  await expect(buttons.nth(2)).toHaveAttribute('aria-expanded', 'true')
  await expect(buttons.nth(1)).toHaveAttribute('aria-expanded', 'false')
})

test('no element has non-zero border radius', async ({ page }) => {
  const routes = ['/', '/posts/', '/projects/', '/team/', '/posts/tracing-a-models-prediction/', '/projects/penrose/', '/404.html']
  for (const route of routes) {
    await page.goto(route)
    const offenders = await page.evaluate(() => {
      const out: { tag: string; cls: string; radius: string }[] = []
      for (const el of document.querySelectorAll('*')) {
        const cs = getComputedStyle(el)
        const values = [
          cs.borderTopLeftRadius,
          cs.borderTopRightRadius,
          cs.borderBottomLeftRadius,
          cs.borderBottomRightRadius,
        ]
        if (values.some((v) => parseFloat(v) !== 0)) {
          out.push({ tag: el.tagName, cls: el.getAttribute('class') || '', radius: values.join(' ') })
        }
      }
      return out
    })
    expect(offenders, `${route}: ${JSON.stringify(offenders.slice(0, 5))}`).toEqual([])
  }
})

test('no horizontal overflow at 320, 768, 1024, 1440 and 1920', async ({ page }) => {
  const routes = ['/', '/posts/', '/projects/', '/team/', '/posts/tracing-a-models-prediction/', '/projects/penrose/', '/404.html']
  for (const width of [320, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 })
    for (const route of routes) {
      await page.goto(route)
      const widths = await page.evaluate(() => ({
        doc: document.documentElement.scrollWidth,
        body: document.body.scrollWidth,
        inner: innerWidth,
      }))
      expect(widths.doc, `${route} @ ${width}`).toBeLessThanOrEqual(width)
      expect(widths.body, `${route} @ ${width}`).toBeLessThanOrEqual(width)
    }
  }
})

test('responsive layout rules hold at tablet and mobile widths', async ({ page }) => {
  // 640-1023: nav links 18px, hero stacked, article single column in order, TOC not sticky.
  await page.setViewportSize({ width: 768, height: 900 })
  await page.goto('/')
  const navFont = await page.locator('.site-nav-link').first().evaluate((el) => getComputedStyle(el).fontSize)
  expect(navFont).toBe('18px')
  const heroOrder = await page.evaluate(() => {
    const left = document.querySelector('.hero-left')!.getBoundingClientRect()
    const car = document.querySelector('.hero-carousel')!.getBoundingClientRect()
    return { leftBottom: left.bottom, carTop: car.top }
  })
  expect(heroOrder.carTop).toBeGreaterThanOrEqual(heroOrder.leftBottom - 1)

  await page.goto('/posts/tracing-a-models-prediction/')
  const tabletOrder = await page.evaluate(() => {
    const y = (s: string) => document.querySelector(s)!.getBoundingClientRect().top
    return {
      title: y('.article-title'),
      hero: y('.article-hero'),
      meta: y('.meta-rail'),
      toc: y('.toc'),
      body: y('.article-body'),
      related: y('.related-rail'),
      tocPos: getComputedStyle(document.querySelector('.toc')!).position,
    }
  })
  expect(tabletOrder.title).toBeLessThan(tabletOrder.hero)
  expect(tabletOrder.hero).toBeLessThan(tabletOrder.meta)
  expect(tabletOrder.meta).toBeLessThan(tabletOrder.toc)
  expect(tabletOrder.toc).toBeLessThan(tabletOrder.body)
  expect(tabletOrder.body).toBeLessThan(tabletOrder.related)
  expect(tabletOrder.tocPos).toBe('static')

  // <640: menu opens full-screen, carousel shows one card with a 32px peek, team stacks Core then Crew.
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto('/')
  await expect(page.locator('.site-nav-links')).toBeHidden()
  await page.click('.site-nav-mobile summary')
  await expect(page.locator('.site-nav-mobile')).toHaveAttribute('open', '')
  const menu = await box(page, '.site-nav-mobile-list')
  expect(menu.x).toBe(0)
  expect(menu.y).toBe(0)
  expect(menu.width).toBe(320)
  expect(menu.height).toBe(800)
  await page.click('.site-nav-mobile-list a[href="/"]')
  await expect(page.locator('.site-nav-mobile')).not.toHaveAttribute('open', '')

  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto('/')
  const firstCard = await box(page, '.carousel-item[data-visible="true"]')
  expectClose(firstCard.width, 268, 'mobile card width')
  const peek = await page.evaluate(() => {
    const items = document.querySelectorAll('.carousel-item')
    const next = items[1]?.getBoundingClientRect()
    return next ? innerWidth - next.x : 0
  })
  expectClose(peek, 32, 'mobile peek', 1)

  await box(page, '.team-block.is-open .team-column-core')
  const stacked = await page.evaluate(() => {
    const block = document.querySelector('.team-block.is-open')!
    const core = block.querySelector('.team-column-core')!.getBoundingClientRect()
    const crew = block.querySelector('.team-column-crew')!.getBoundingClientRect()
    return { coreBottom: core.bottom, crewTop: crew.top, coreX: core.x, crewX: crew.x }
  })
  expect(stacked.crewTop).toBeGreaterThanOrEqual(stacked.coreBottom - 1)
  expectClose(stacked.crewX - stacked.coreX, 0, 'core/crew aligned', 1)

  // Tapping a member with links reveals the icon tray below the name on mobile.
  await page.goto('/team/')
  await page.locator('.year-button').first().click()
  await expect(page.locator('.year-button').first()).toHaveAttribute('aria-expanded', 'true')
  const linked = page.locator('.member-identity[aria-label]').first()
  await linked.click()
  const row = page.locator('.member-row.tray-open').first()
  await expect(row).toHaveCount(1)
  const tray = await row.locator('.member-tray').boundingBox()
  const name = await linked.boundingBox()
  expect(tray!.y).toBeGreaterThan(name!.y + name!.height - 1)
})

test('reduced motion disables carousel autoplay and uses scroll-snap', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await expect(page.locator('.carousel-track-static')).toBeVisible()
  const first = await page.locator('.carousel-track-static .project-card').first().getAttribute('href')
  await page.waitForTimeout(4800)
  expect(await page.locator('.carousel-track-static .project-card').first().getAttribute('href')).toBe(first)
  const snap = await page.locator('.carousel-track-static').evaluate((el) => getComputedStyle(el).scrollSnapType)
  expect(snap).toContain('x')
})
