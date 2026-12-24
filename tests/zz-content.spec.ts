import { test, expect } from '@playwright/test'
import { execFileSync } from 'node:child_process'
import { existsSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const postsDir = path.resolve('content/posts')
const temp2028 = path.join(postsDir, 'temp-2028-test.mdx')
const invalid = path.join(postsDir, 'zz-invalid-frontmatter-test.mdx')

function runBuild() {
  return execFileSync('pnpm', ['build'], {
    encoding: 'utf8',
    stdio: 'pipe',
    env: { ...process.env },
  })
}

function cleanup() {
  for (const f of [temp2028, invalid]) {
    if (existsSync(f)) rmSync(f)
  }
}

test.describe('content build checks', () => {
  test.describe.configure({ mode: 'serial' })
  test.setTimeout(240_000)

  test.afterAll(() => {
    cleanup()
    runBuild()
  })

  test('adding a temporary 2028 post adds a 2028 group on / after rebuild', async ({ page, request }) => {
    cleanup()
    writeFileSync(
      temp2028,
      `---
title: Temporary 2028 post
date: 2028-01-01
author: Test Author
team: Test Team
topics: [Testing]
category: { label: Testing, color: green }
summary: A temporary post used by the acceptance test.
hero: { type: network, layers: [[150,310,470],[110,240,380,510],[310]] }
---

This temporary post exists only during the build test.
`,
    )
    try {
      runBuild()
      const html = await (await request.get('http://127.0.0.1:4173/')).text()
      expect(html).toContain('2028')
      expect(html).toContain('Temporary 2028 post')
      await page.goto('/?cachebust=2028')
      const years = await page.locator('.year-text').allTextContents()
      expect(years[0]).toBe('2028')
      await expect(page.locator('.post-row-title').first()).toHaveText('Temporary 2028 post')
    } finally {
      cleanup()
    }
  })

  test('invalid frontmatter fails the build with a clear message', () => {
    cleanup()
    writeFileSync(
      invalid,
      `---
title: Invalid test post
date: 2026-13-99
author: Test
team: Test
topics: [Test]
category: { label: Test, color: purple }
summary: Missing fields and bad values.
---

Body.
`,
    )
    try {
      let output = ''
      let failed = false
      try {
        runBuild()
      } catch (err: any) {
        failed = true
        output = `${err.stdout ?? ''}\n${err.stderr ?? ''}`
        if (err.stdout) output += `\n${err.stdout.toString()}`
        if (err.stderr) output += `\n${err.stderr.toString()}`
      }
      expect(failed, 'invalid frontmatter should fail the build').toBe(true)
      expect(output).toContain('Invalid frontmatter in')
      expect(output).toContain('zz-invalid-frontmatter-test.mdx')
      expect(output).toMatch(/date|category\.color/)
    } finally {
      cleanup()
    }
  })
})
