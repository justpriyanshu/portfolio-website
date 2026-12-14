import { orgs, prs } from '../content'
import { FadeUp, LetterReveal, ScaleIn } from '../motion'
import { ExtLink, Row } from '../components/atoms'
import { Scribble } from '../components/icons'

const TILTS = ['-rotate-2', 'rotate-1', 'rotate-2', '-rotate-1']
const TONES = ['var(--ca-yellow-soft)', 'var(--ca-mint)', 'var(--ca-cyan)', 'var(--ca-pink-soft)']
const TAPE_CLIP = 'polygon(2% 10%, 40% 4%, 98% 8%, 96% 30%, 100% 50%, 96% 70%, 99% 92%, 60% 96%, 8% 93%, 4% 71%, 0% 50%, 4% 30%)'

/** Repo slug (owner/name) from a GitHub url. */
const slug = (url: string) => url.replace('https://github.com/', '')

export default function OpenSource() {
  return (
    <section id="opensource" className="ca-grid scroll-mt-24 px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <FadeUp className="flex flex-col items-center text-[var(--ca-ink)]">
          <p className="ca-hand text-center text-3xl sm:text-4xl">contributed to</p>
          <Scribble className="mt-1 h-3 w-24" />
        </FadeUp>

        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 sm:gap-8 lg:grid-cols-5">
          {orgs.map((o, i) => (
            <ScaleIn key={o.name} delay={(i % 6) * 0.06}>
              <ExtLink href={o.url} className={`relative flex min-h-16 items-center justify-center gap-2 px-4 py-2 transition-transform sm:gap-3 sm:px-6 duration-200 hover:-translate-y-0.5 ${TILTS[i % TILTS.length]}`}>
                <span aria-hidden="true" className="ca-tape-strip absolute inset-0" style={{ backgroundColor: TONES[i % TONES.length], clipPath: TAPE_CLIP }} />
                <img src={o.logo} alt="" loading="lazy" className="relative z-10 h-8 w-8 shrink-0 rounded-md object-cover" />
                <span className="ca-mono relative z-10 text-[11px] font-bold uppercase leading-tight tracking-wider text-[var(--ca-ink)] sm:text-sm sm:tracking-widest">{o.name}</span>
              </ExtLink>
            </ScaleIn>
          ))}
        </div>

        <div className="mx-auto mt-20 max-w-4xl">
          <div className="text-center">
            <LetterReveal text="MERGED PRS" className="ca-display text-6xl leading-[0.92] tracking-tight text-[var(--ca-ink)] sm:text-8xl" />
          </div>
          <div className="mt-10 flex flex-col gap-10">
            {orgs.map((o) => {
              const list = prs.filter((p) => p.repo === slug(o.url))
              if (!list.length) return null
              return (
                <div key={o.name}>
                  <FadeUp>
                    <p className="ca-mono inline-flex items-center gap-2.5 bg-[var(--ca-ink)] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-white">
                      <img src={o.logo} alt="" className="h-4 w-4 rounded-sm bg-white object-cover" />
                      {o.name}
                    </p>
                  </FadeUp>
                  {list.map((p, i) => (
                    <FadeUp key={p.number} delay={0.05 * i}>
                      <Row
                        title={p.title}
                        sub={`${p.repo} · #${p.number}`}
                        badge={p.status === 'merged' ? 'merged' : 'in review'}
                        badgeColor={p.status === 'merged' ? 'var(--ca-green)' : 'var(--ca-blue)'}
                        href={p.url}
                      />
                    </FadeUp>
                  ))}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
