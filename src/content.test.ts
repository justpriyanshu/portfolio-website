import { describe, it, expect } from 'vitest'
import * as content from './content'
import { projects, prs, socials, education, coding } from './content'

describe('projects', () => {
  it('has six projects, two per track, in track order', () => {
    expect(projects.map((p) => p.track)).toEqual([
      'Software', 'Software', 'Data Science', 'Data Science', 'Quant', 'Quant',
    ])
  })
})

describe('open-source PRs', () => {
  it('lists exactly the 10 contributions shown with PR urls', () => {
    const ids = prs.map((p) => `${p.repo}#${p.number}`).sort()
    expect(ids).toEqual([
      'fossgis/3dmr#105',
      'fossgis/3dmr#106',
      'kiwix/kiwix-desktop#1631',
      'kiwix/kiwix-desktop#1636',
      'komoot/photon#1151',
      'osm-search/Nominatim#4177',
      'osm-search/Nominatim#4203',
      'osm-search/Nominatim#4224',
      'osm-search/Nominatim#4260',
      'osm-search/Nominatim#4262',
    ])
    for (const p of prs) expect(p.url).toBe(`https://github.com/${p.repo}/pull/${p.number}`)
  })

  it('marks only kiwix #1636 as in review', () => {
    expect(prs.filter((p) => p.status === 'review').map((p) => p.number)).toEqual([1636])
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
    expect(coding.difficulty.reduce((n, d) => n + d.count, 0)).toBe(231)
  })

  it('shown ratings match the contest history being charted', () => {
    for (const p of coding.platforms.filter((p) => p.history.length)) {
      expect(p.history.at(-1)!.rating).toBe(p.rating)
      expect(Math.max(...p.history.map((h) => h.rating))).toBe(p.max)
    }
  })
})
