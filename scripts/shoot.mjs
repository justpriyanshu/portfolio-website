// Screenshot + layout checks against `npm run preview`.
// usage: node scripts/shoot.mjs [outDir] [url]
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const out = process.argv[2] ?? 'shots'
const url = process.argv[3] ?? 'http://localhost:4173/'
const widths = [320, 375, 768, 1024, 1280, 1536]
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
  // header controls must be fully on screen (the root's overflow-x-clip hides this from scrollWidth)
  const headerCut = await page.$$eval('header a, header button', (els) => els.filter((e) => e.offsetParent !== null).map((e) => [e.textContent || e.ariaLabel, Math.round(e.getBoundingClientRect().right)]).filter(([, r]) => r > innerWidth))
  if (headerCut.length) { failed = true; console.log(`FAIL ${w}px: header cut off ${JSON.stringify(headerCut)}`) }
  const codingCut = await page.$$eval('#coding *', (els) => els.filter((e) => !e.closest('.sr-only') && e.getBoundingClientRect().right > innerWidth + 1).length)
  if (codingCut) { failed = true; console.log(`FAIL ${w}px: ${codingCut} coding elements off screen`) }
  // project panels must not clip their content
  const clipped = await page.$$eval('[data-panel]', (els) => els.map((e, i) => [i + 1, e.scrollHeight - e.clientHeight]).filter(([, d]) => d > 1))
  if (clipped.length) { failed = true; console.log(`FAIL ${w}px: panels clipped (panel, px) ${JSON.stringify(clipped)}`) }
  // card tabs must stay within their card
  const tabOver = await page.$$eval('#work article, #opensource article', (arts) => arts.map((a, i) => {
    const tab = a.querySelector('[data-tab]').getBoundingClientRect(); const card = a.querySelector('[data-card]').getBoundingClientRect()
    return [i + 1, Math.round(tab.right - card.right)]
  }).filter(([, d]) => d > 0))
  if (tabOver.length) { failed = true; console.log(`FAIL ${w}px: tabs past card edge (card, px) ${JSON.stringify(tabOver)}`) }
  // hero floating notes/stickers must be fully on screen
  const offscreen = await page.$$eval('#home [data-float]', (els) => els.filter((e) => e.offsetParent !== null).map((e) => { const r = e.getBoundingClientRect(); return [e.textContent, Math.round(r.left), Math.round(r.right)] }).filter(([, l, r]) => l < 0 || r > innerWidth))
  if (offscreen.length) { failed = true; console.log(`FAIL ${w}px: hero notes clipped ${JSON.stringify(offscreen)}`) }
  await page.screenshot({ path: `${out}/full-${w}.png`, fullPage: true })
  await page.screenshot({ path: `${out}/top-${w}.png` })
  await page.close()
}

// short laptop screens: the panel frames shrink with viewport height
for (const [width, height] of [[1024, 700], [1280, 640], [1366, 650]]) {
  const p = await browser.newPage({ viewport: { width, height } })
  await p.goto(url, { waitUntil: 'networkidle' })
  const clipped = await p.$$eval('[data-panel]', (els) => els.map((e, i) => [i + 1, e.scrollHeight - e.clientHeight]).filter(([, d]) => d > 1))
  if (clipped.length) { failed = true; console.log(`FAIL ${width}x${height}: panels clipped (panel, px) ${JSON.stringify(clipped)}`) }
  else console.log(`ok ${width}x${height}: panels fit`)
  await p.close()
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
