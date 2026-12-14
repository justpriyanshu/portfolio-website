import { describe, it, expect } from 'vitest'
import * as content from './content'
import { projects, prs, socials, education } from './content'

describe('projects', () => {
  it('has six projects, two per track, in track order', () => {
    expect(projects.map((p) => p.track)).toEqual([
      'Software', 'Software', 'Data Science', 'Data Science', 'Quant', 'Quant',
    ])
  })
})

describe('open-source PRs', () => {
  it('lists exactly the 12 real contributions with PR urls', () => {
    const ids = prs.map((p) => `${p.repo}#${p.number}`).sort()
    expect(ids).toEqual([
      'KartikeyG-world/pycode-intelligence-workbench#155',
      'KartikeyG-world/pycode-intelligence-workbench#156',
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
    'CGPA', 'Specialist', 'CodeChef', 'Vice President', 'Portfoliofy',
  ])('never contains %s', (banned) => {
    expect(all).not.toContain(banned)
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
