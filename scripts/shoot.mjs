// Screenshot + layout checks against `npm run preview`.
// usage: node scripts/shoot.mjs [outDir] [url]
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const out = process.argv[2] ?? 'shots'
const url = process.argv[3] ?? 'http://localhost:4173/'
const widths = [375, 768, 1280, 1536]
mkdirSync(out, { recursive: true })

const browser = await chromium.launch({ executablePath: process.env.CHROME ?? '/usr/bin/google-chrome' })
let failed = false

for (const w of widths) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 } })
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.waitForTimeout(3500)
  // scroll through so whileInView animations fire, then back to top
  const h = await page.evaluate(() => document.body.scrollHeight)
  for (let y = 0; y < h; y += 600) {
    await page.evaluate((y) => window.scrollTo(0, y), y)
    await page.waitForTimeout(250)
  }
  await page.waitForTimeout(1200)
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(400)
  const { sw, iw } = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }))
  if (sw > iw) { failed = true; console.log(`FAIL ${w}px: horizontal overflow scrollWidth=${sw} > ${iw}`) }
  else console.log(`ok ${w}px: no horizontal overflow`)
  await page.screenshot({ path: `${out}/full-${w}.png`, fullPage: true })
  await page.screenshot({ path: `${out}/top-${w}.png` })
  await page.close()
}

const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1280, height: 900 } })
const page = await ctx.newPage()
await page.goto(url, { waitUntil: 'networkidle' })
await page.waitForTimeout(500)
const hidden = await page.evaluate(() =>
  [...document.querySelectorAll('main *')].filter((el) => getComputedStyle(el).opacity === '0' && !el.closest('[aria-hidden="true"]') && !el.className.toString().includes('ca-emoji-b') && !el.className.toString().includes('opacity-0')).length,
)
if (hidden) { failed = true; console.log(`FAIL reduced-motion: ${hidden} elements stuck at opacity 0`) }
else console.log('ok reduced-motion: nothing hidden')
await page.screenshot({ path: `${out}/reduced-1280.png`, fullPage: true })

await browser.close()
process.exit(failed ? 1 : 0)
