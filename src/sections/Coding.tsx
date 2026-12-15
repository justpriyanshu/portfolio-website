import { coding, type Platform } from '../content'
import { DropIn, FadeUp, LetterReveal, ScaleIn } from '../motion'
import { CornerTape, ExtLink } from '../components/atoms'
import { ArrowIcon, Scribble } from '../components/icons'
import { RatingChart } from '../components/RatingChart'

const STATS = [
  { value: coding.solved, label: 'problems solved', color: 'var(--ca-yellow)', tilt: '-rotate-2' },
  { value: coding.contests, label: 'contests', color: 'var(--ca-mint)', tilt: 'rotate-1' },
  { value: coding.activeDays, label: 'active days', color: 'var(--ca-cyan)', tilt: '-rotate-1' },
  { value: coding.maxStreak, label: 'day best streak', color: 'var(--ca-pink-soft)', tilt: 'rotate-2' },
]
// One hue, light to dark: difficulty is ordered.
const DIFFICULTY_TONES = ['#b7c6ef', '#5f82e3', '#1c3c9c']
const CARD_TILTS = ['lg:-rotate-1', 'lg:rotate-1', 'lg:rotate-1', 'lg:-rotate-1']
const LINK = 'ca-mono inline-flex items-center gap-2 border-b-2 border-[var(--ca-ink)] pb-1 text-sm font-bold uppercase tracking-widest text-[var(--ca-ink)]'

function DifficultyBar() {
  const total = coding.difficulty.reduce((n, d) => n + d.count, 0)
  return (
    <div>
      <div className="flex h-5 gap-0.5" aria-hidden="true">
        {coding.difficulty.map((d, i) => (
          <span key={d.label} className="rounded-[4px]" style={{ flexGrow: d.count, backgroundColor: DIFFICULTY_TONES[i] }} title={`${d.label}: ${d.count} of ${total}`} />
        ))}
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-base text-[var(--ca-ink)]">
        {coding.difficulty.map((d, i) => (
          <li key={d.label} className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-[3px]" style={{ backgroundColor: DIFFICULTY_TONES[i] }} />
            {d.label} <strong className="font-semibold">{d.count}</strong>
          </li>
        ))}
      </ul>
    </div>
  )
}

function PlatformCard({ p, i }: { p: Platform; i: number }) {
  return (
    <article aria-label={p.name} className={`relative flex h-full flex-col bg-white p-6 pt-8 shadow-[2px_6px_18px_rgba(17,18,18,0.18)] sm:p-8 ${CARD_TILTS[i]}`}>
      <CornerTape left="bg-[var(--ca-cyan)]/70" right="bg-[var(--ca-yellow-soft)]/70" />
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="inline-block px-2 py-0.5 text-2xl font-semibold tracking-tight text-[var(--ca-ink)]" style={{ backgroundColor: p.color }}>{p.name}</h3>
          <p className="ca-mono mt-1.5 text-sm text-[var(--ca-ink)]/75">@{p.handle}</p>
        </div>
        <ExtLink href={p.url} ariaLabel={`${p.name} profile`} className={LINK}>
          Profile <ArrowIcon className="h-4 w-4" />
        </ExtLink>
      </div>

      <div className="mt-6 flex flex-wrap items-baseline gap-x-3 text-[var(--ca-ink)]">
        <span className="text-5xl font-semibold tracking-tight">{p.rating ?? p.solved}</span>
        {p.rating ? <span className="text-base">peak {p.max}</span> : <span className="text-base">problems solved</span>}
      </div>

      {p.history.length > 0 && (
        <>
          <p className="mt-1 text-sm text-[var(--ca-ink)]/75">{p.solved} solved, {p.history.length} contests</p>
          <div className="mt-6"><RatingChart history={p.history} label={`${p.name} rating history`} /></div>
        </>
      )}
      {p.history.length === 0 && (
        <div className="mt-auto pt-8">
          <p className="mb-3 text-sm text-[var(--ca-ink)]/75">
            DSA by difficulty, LeetCode and {p.name} together
          </p>
          <DifficultyBar />
        </div>
      )}
    </article>
  )
}

export default function Coding() {
  const maxTopic = Math.max(...coding.topics.map((t) => t.count))
  return (
    <section id="coding" className="ca-grid scroll-mt-24 px-4 py-16 sm:px-8 sm:py-24 lg:px-12">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-center text-center text-[var(--ca-ink)]">
          <p className="ca-hand text-2xl sm:text-3xl">one more problem, then bed</p>
          <Scribble className="mt-1 h-3 w-24" />
          <h2 className="mt-6">
            <LetterReveal text="CP & DSA" className="ca-display text-6xl leading-[0.92] tracking-tight sm:text-8xl lg:text-9xl" />
          </h2>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <DropIn key={s.label} rotate={0} delay={0.08 * i}>
              <div className={`flex flex-col-reverse p-4 text-center text-[var(--ca-ink)] shadow-[2px_3px_8px_rgba(17,18,18,0.18)] sm:p-5 ${s.tilt}`} style={{ backgroundColor: s.color }}>
                <dt className="ca-hand text-2xl leading-tight">{s.label}</dt>
                <dd className="text-4xl font-semibold tracking-tight sm:text-5xl">{s.value}</dd>
              </div>
            </DropIn>
          ))}
        </dl>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          {coding.platforms.map((p, i) => (
            <ScaleIn key={p.name} from={0.92} delay={(i % 2) * 0.07}><PlatformCard p={p} i={i} /></ScaleIn>
          ))}
        </div>

        <FadeUp className="mx-auto mt-16 max-w-3xl">
          <h3 className="ca-hand text-3xl text-[var(--ca-ink)] sm:text-4xl">what I practise most</h3>
          <p className="mt-1 text-sm text-[var(--ca-ink)]/75">Problems solved per topic on LeetCode and GeeksforGeeks. One problem can count under several topics.</p>
          <ul className="mt-6 flex flex-col gap-2.5">
            {coding.topics.map((t) => (
              <li key={t.label} className="grid grid-cols-[8.5rem_1fr] items-center gap-3 text-sm text-[var(--ca-ink)] sm:grid-cols-[11rem_1fr] sm:text-base">
                <span className="text-right">{t.label}</span>
                <span className="flex items-center gap-2 pr-9">
                  <span className="h-5 rounded-r-[4px] bg-[var(--ca-blue)]" style={{ width: `${(t.count / maxTopic) * 100}%` }} />
                  <span className="-mr-9 w-7 font-semibold tabular-nums">{t.count}</span>
                </span>
              </li>
            ))}
          </ul>
        </FadeUp>

        <p className="mt-12 flex flex-wrap items-baseline justify-center gap-x-5 gap-y-3 text-center text-sm text-[var(--ca-ink)]/75">
          <span>Numbers as of {coding.asOf}</span>
          <ExtLink href={coding.profile} className={LINK}>Live on Codolio <ArrowIcon className="h-4 w-4" /></ExtLink>
        </p>
      </div>
    </section>
  )
}
