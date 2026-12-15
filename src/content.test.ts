import { existsSync } from 'node:fs'
import { describe, it, expect } from 'vitest'
import * as content from './content'
import { orgs, projects, toolbox, socials, education, coding } from './content'

describe('projects', () => {
  it('has six projects, two per track, in track order', () => {
    expect(projects.map((p) => p.track)).toEqual([
      'Software', 'Software', 'Data Science', 'Data Science', 'Quant', 'Quant',
    ])
  })
})

describe('image assets', () => {
  it('has a file in public/ for every tool logo and project screenshot', () => {
    const files = [...toolbox.flatMap((g) => g.tools.map((t) => t.logo)), ...orgs.flatMap((o) => [o.logo, o.shot.src]), ...projects.map((p) => p.shot.src), ...content.site.heroPhotos.map((p) => p.src)]
    for (const f of files) expect(existsSync(`public/${f.replace(/^\.?\//, '')}`), f).toBe(true)
  })
})

describe('content hygiene', () => {
  const all = JSON.stringify(content)
  it.each([
    'GPA',
    'Specialist', 'Vice President', 'pycode', 'PyCode', 'Portfoliofy',
  ])('never contains %s', (banned) => {
    expect(all).not.toContain(banned)
  })
  it('never contains a phone number', () => {
    expect(all).not.toMatch(/(?<!\d)[6-9]\d{4}[ -]?\d{5}(?!\d)/)
  })
})

describe('socials', () => {
  it('uses the links from the resume', () => {
    expect(Object.fromEntries(socials.map((s) => [s.label, s.url]))).toEqual({
      GitHub: 'https://github.com/justpriyanshu',
      LinkedIn: 'https://www.linkedin.com/in/priyanshu-ranjan-a83718286/',
      Codeforces: 'https://codeforces.com/profile/priyanshu3011',
      Codolio: 'https://codolio.com/profile/priyanshu3011',
    })
  })
})

describe('education', () => {
  it('has three rows and no grades', () => {
    expect(education).toHaveLength(3)
    for (const e of education) {
      const digits = JSON.stringify(e).match(/\d+/g) ?? []
      for (const d of digits) expect(d).toMatch(/^(19|20)\d\d$/)
    }
  })
})

describe('coding profiles', () => {
  it('platform totals add up to the Codolio headline numbers', () => {
    expect(coding.platforms.map((p) => p.name)).toEqual(['Codeforces', 'LeetCode', 'CodeChef', 'GeeksforGeeks'])
    expect(coding.platforms.reduce((n, p) => n + p.solved, 0)).toBe(coding.solved)
    expect(coding.platforms.reduce((n, p) => n + p.history.length, 0)).toBe(coding.contests)
    // GeeksforGeeks also has unlisted "basic" problems, so the split can fall short of the total.
    const [, leetcode, , gfg] = coding.platforms
    const split = coding.difficulty.reduce((n, d) => n + d.count, 0)
    expect(split).toBeGreaterThan(leetcode.solved)
    expect(split).toBeLessThanOrEqual(leetcode.solved + gfg.solved)
  })

  it('shown ratings match the contest history being charted', () => {
    for (const p of coding.platforms.filter((p) => p.history.length)) {
      expect(p.history.at(-1)!.rating).toBe(p.rating)
      expect(Math.max(...p.history.map((h) => h.rating))).toBe(p.max)
    }
  })
})

describe('tone', () => {
  it('uses no emoji in the copy', () => {
    const emoji = /(?!©)\p{Extended_Pictographic}/u
    expect(JSON.stringify(content)).not.toMatch(emoji)
  })
})
