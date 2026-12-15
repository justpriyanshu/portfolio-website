import type { ReactNode } from 'react'
import type { CardColor } from '../content'
import { ExtLink, FrameTape } from './atoms'
import { ArrowIcon, SparkleIcon } from './icons'

/** Tab position for card i of n: spread evenly so all n tabs fit side by side. */
export function tabOffset(i: number, n: number): string {
  if (i === 0) return '0'
  return `calc((100% - 262px) * ${+(i / (n - 1)).toFixed(4)})`
}

export function cardTheme(color: CardColor) {
  return { bg: `var(--ca-${color})`, dark: color === 'blue' || color === 'ink' }
}

// The reference's compact tab size, used at every width so six tabs fit in one row.
const TAB_FIRST = 'pl-5 sm:pl-7 [clip-path:polygon(0_0,calc(100%-44px)_0,100%_100%,0_100%)]'
const TAB_REST = 'pl-16 [clip-path:polygon(44px_0,calc(100%-44px)_0,100%_100%,0_100%)]'

export type FolderCardProps = {
  i: number
  n: number
  color: CardColor
  tab: ReactNode
  meta: string
  title: string
  blurb: string
  links: { label: string; href: string }[]
  tags: readonly string[]
  /** Contents of the taped frame on the right. */
  children: ReactNode
}

/** Sticky folder-tab card shared by Featured Works and Open Source. */
export function FolderCard({ i, n, color, tab, meta, title, blurb, links, tags, children }: FolderCardProps) {
  const { bg, dark } = cardTheme(color)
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
          <span>{tab}</span>
        </span>
      </div>
      <div data-card className="grid grid-cols-1 gap-6 p-6 sm:p-10 lg:min-h-[calc(100vh-14rem)] lg:grid-cols-[1fr_1.1fr] lg:gap-12 lg:p-14" style={{ backgroundColor: bg }}>
        <div className="flex flex-col">
          <span className={`ca-mono inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] ${text}`}>
            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: line }} />
            {meta}
          </span>
          <h2 className={`mt-6 text-5xl font-semibold tracking-tight sm:text-6xl xl:text-7xl ${text}`}>{title}</h2>
          <p className={`mt-5 max-w-lg text-lg leading-relaxed ${soft}`}>{blurb}</p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
            {links.map((l) => (
              <ExtLink key={l.label} href={l.href} className={linkCls} style={{ borderColor: line }}>
                {l.label} <ArrowIcon className="h-4 w-4" />
              </ExtLink>
            ))}
          </div>
          <div className="mt-auto flex flex-wrap gap-2.5 pt-12">
            {tags.map((t) => (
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
              {children}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
