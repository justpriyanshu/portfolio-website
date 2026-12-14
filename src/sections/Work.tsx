import type { CardColor, Project } from '../content'
import { projects } from '../content'
import { DropIn, LetterReveal } from '../motion'
import { ExtLink, FrameTape } from '../components/atoms'
import { ArrowIcon, Scribble, SparkleIcon } from '../components/icons'
import { ProjectPanel } from '../components/panels'

/** Tab position for card i of n: the reference's 21% step, capped so all n tabs fit side by side. */
export function tabOffset(i: number, n: number): string {
  if (i === 0) return '0'
  const share = +(i / (n - 1)).toFixed(4)
  return `min(calc(${21 * i}% - 72px), calc((100% - 262px) * ${share}))`
}

export function cardTheme(color: CardColor) {
  return { bg: `var(--ca-${color})`, dark: color === 'blue' || color === 'ink' }
}

// The reference's compact tab size, used at every width so six tabs fit in one row.
const TAB_FIRST = 'pl-5 sm:pl-7 [clip-path:polygon(0_0,calc(100%-44px)_0,100%_100%,0_100%)]'
const TAB_REST = 'pl-16 [clip-path:polygon(44px_0,calc(100%-44px)_0,100%_100%,0_100%)]'

function ProjectCard({ p, i, n }: { p: Project; i: number; n: number }) {
  const { bg, dark } = cardTheme(p.color)
  const text = dark ? 'text-white' : 'text-[var(--ca-ink)]'
  const soft = dark ? 'text-white/90' : 'text-[var(--ca-ink)]/85'
  const line = dark ? '#ffffff' : 'var(--ca-ink)'
  const chip = dark ? 'bg-white text-[var(--ca-ink)]' : 'bg-[var(--ca-ink)] text-white'
  const linkCls = `ca-mono inline-flex items-center gap-2.5 self-start border-b-2 pb-1 text-sm font-bold uppercase tracking-[0.2em] ${text}`

  return (
    <article className="lg:sticky lg:top-28">
      <div className="flex" style={{ marginLeft: tabOffset(i, n) }}>
        <span
          data-tab
          className={`ca-mono inline-flex items-center gap-2 whitespace-nowrap py-3.5 pr-14 text-xs font-bold uppercase tracking-[0.2em] sm:py-4 sm:text-sm ${text} ${i === 0 ? TAB_FIRST : TAB_REST}`}
          style={{ backgroundColor: bg }}
        >
          <SparkleIcon className="h-3 w-3 sm:h-4 sm:w-4" />
          Project {String(i + 1).padStart(2, '0')}
        </span>
      </div>
      <div data-card className="grid grid-cols-1 gap-6 p-6 sm:p-10 lg:min-h-[calc(100vh-14rem)] lg:grid-cols-[1fr_1.1fr] lg:gap-12 lg:p-14" style={{ backgroundColor: bg }}>
        <div className="flex flex-col">
          <span className={`ca-mono inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] ${text}`}>
            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: line }} />
            {p.date} · {p.track}
          </span>
          <h2 className={`mt-6 text-5xl font-semibold tracking-tight sm:text-6xl xl:text-7xl ${text}`}>{p.title}</h2>
          <p className={`mt-5 max-w-lg text-lg leading-relaxed ${soft}`}>{p.blurb}</p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
            <ExtLink href={p.repo} className={linkCls} style={{ borderColor: line }}>
              View project <ArrowIcon className="h-4 w-4" />
            </ExtLink>
            {p.live && (
              <ExtLink href={p.live} className={linkCls} style={{ borderColor: line }}>
                Live demo <ArrowIcon className="h-4 w-4" />
              </ExtLink>
            )}
          </div>
          <div className="mt-auto flex flex-wrap gap-2.5 pt-12">
            {p.tags.map((t) => (
              <span key={t} className={`ca-mono px-4 pb-2 pt-2.5 text-base font-bold uppercase tracking-wide [clip-path:polygon(0_28%,12%_0,100%_0,100%_100%,0_100%)] ${chip}`}>
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="lg:self-center">
          <div className="relative">
            <FrameTape />
            <div
              data-panel
              className="relative min-h-[20rem] w-full overflow-hidden border-4 bg-[var(--ca-surface)] text-[var(--ca-ink)] sm:aspect-[4/3] lg:aspect-auto lg:h-[calc(100vh-21rem)] lg:min-h-[22rem]"
              style={{ borderColor: line }}
            >
              <ProjectPanel kind={p.panel} />
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Work() {
  return (
    <section id="work" className="ca-grid scroll-mt-24 pb-24 pt-10 sm:pt-16">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-4 pb-16 text-center sm:pb-24">
        <div className="flex flex-col items-center text-[var(--ca-ink)]">
          <p className="ca-hand text-2xl sm:text-3xl">explore my work!</p>
          <Scribble className="mt-1 h-3 w-24" />
        </div>
        <span className="mt-6 block text-center">
          <LetterReveal text="FEATURED WORKS" className="ca-display max-w-[9ch] text-center text-6xl leading-[0.92] tracking-tight text-[var(--ca-ink)] sm:text-8xl lg:text-9xl" />
        </span>
        <DropIn rotate={-3} className="mt-8 max-w-md">
          <span className="ca-tape inline-block bg-[var(--ca-yellow-soft)] px-6 py-2.5 text-base font-medium leading-snug text-[var(--ca-ink)] shadow-sm [clip-path:polygon(1.5%_0,100%_8%,98.5%_100%,0_92%)]">
            Two builds each for software, data science and quant. Every number here is backed by the repo.
          </span>
        </DropIn>
      </div>
      <div className="flex flex-col gap-16 px-4 sm:px-8 lg:gap-[12vh] lg:px-20">
        {projects.map((p, i) => <ProjectCard key={p.title} p={p} i={i} n={projects.length} />)}
      </div>
    </section>
  )
}
