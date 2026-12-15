// Refreshes src/data/codolio.json from the public Codolio profile: npm run codolio
import { writeFileSync } from 'node:fs'

const USER = 'priyanshu3011'
const PLATFORMS = ['codeforces', 'leetcode', 'codechef', 'geeksforgeeks']
const DAY = 86400

const res = await fetch(`https://api.codolio.com/profile?userKey=${USER}`)
if (!res.ok) throw new Error(`Codolio answered ${res.status}`)
const profiles = (await res.json()).data.platformProfiles.platformProfiles

const platforms = {}
const days = new Set()
// Only the fields the site shows are kept; the response also holds private contact details.
for (const key of PLATFORMS) {
  const p = profiles.find((x) => x.platform === key)
  if (!p) throw new Error(`No ${key} profile in the Codolio response`)
  const q = p.totalQuestionStats
  platforms[key] = {
    handle: p.userStats.handle,
    rating: p.userStats.currentRating,
    max: p.userStats.maxRating,
    solved: q.totalQuestionCounts,
    easy: q.easyQuestionCounts,
    medium: q.mediumQuestionCounts,
    hard: q.hardQuestionCounts,
    history: (p.contestActivityStats?.contestActivityList ?? [])
      .map((c) => ({ t: c.contestDate, rating: c.rating, name: c.contestName }))
      .sort((a, b) => a.t - b.t),
  }
  for (const [t, n] of Object.entries(p.dailyActivityStatsResponse?.submissionCalendar ?? {}))
    if (n > 0) days.add(Math.floor(t / DAY))
}

let maxStreak = 0
let run = 0
let prev = NaN
for (const d of [...days].sort((a, b) => a - b)) {
  run = d === prev + 1 ? run + 1 : 1
  maxStreak = Math.max(maxStreak, run)
  prev = d
}

const asOf = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' })
writeFileSync('src/data/codolio.json', JSON.stringify({ asOf, activeDays: days.size, maxStreak, platforms }, null, 1) + '\n')
console.log(asOf, `${days.size} active days, best streak ${maxStreak}`)
for (const [k, p] of Object.entries(platforms)) console.log(`${k}: ${p.solved} solved, rating ${p.rating ?? '-'} (peak ${p.max ?? '-'}), ${p.history.length} contests`)
