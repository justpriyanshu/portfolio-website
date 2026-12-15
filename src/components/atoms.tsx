import type { CSSProperties, ReactNode } from 'react'
import type { Social } from '../content'
import { CodeforcesIcon, CodolioIcon, GithubIcon, LinkedinIcon } from './icons'

export function ExtLink({
  href, className, children, ariaLabel, style,
}: { href: string; className?: string; children: ReactNode; ariaLabel?: string; style?: CSSProperties }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={ariaLabel} style={style}>
      {children}
    </a>
  )
}

const TAPE_SHADOW = 'shadow-[0_1px_3px_rgba(17,18,18,0.15)]'

/** Two crossed tape pieces on the top corners of a polaroid/card. */
export function CornerTape({ left = 'bg-[var(--ca-cyan)]/70', right = 'bg-[var(--ca-yellow-soft)]/70' }: { left?: string; right?: string }) {
  return (
    <>
      <span aria-hidden="true" className={`absolute -left-4 -top-2 z-10 h-5 w-16 -rotate-[38deg] ${left} ${TAPE_SHADOW}`} />
      <span aria-hidden="true" className={`absolute -right-4 -top-2 z-10 h-5 w-16 rotate-[38deg] ${right} ${TAPE_SHADOW}`} />
    </>
  )
}

/** Wide translucent tape across an image frame's top edge. */
export function FrameTape({ width = 'w-24', tilt = 9, tone = 'bg-white/55' }: { width?: string; tilt?: 8 | 9; tone?: string }) {
  const l = tilt === 9 ? '-rotate-[9deg]' : '-rotate-[8deg]'
  const r = tilt === 9 ? 'rotate-[9deg]' : 'rotate-[8deg]'
  return (
    <>
      <span aria-hidden="true" className={`absolute -left-5 -top-3 z-10 h-6 ${width} ${l} ${tone} ${TAPE_SHADOW}`} />
      <span aria-hidden="true" className={`absolute -right-5 -top-3 z-10 h-6 ${width} ${r} ${tone} ${TAPE_SHADOW}`} />
    </>
  )
}

export function Polaroid({ src, caption, className = '' }: { src: string; caption: string; className?: string }) {
  return (
    <figure className={`relative inline-block bg-white p-2 pb-1 shadow-[0_6px_18px_rgba(17,18,18,0.22)] ${className}`}>
      <CornerTape />
      <div className="aspect-[4/5] w-full overflow-hidden">
        <div className="relative h-full w-full overflow-hidden">
          <img src={src} alt={caption} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        </div>
      </div>
      <figcaption className="ca-hand mt-1 text-center text-lg leading-tight text-[var(--ca-ink)]/70">{caption}</figcaption>
    </figure>
  )
}

/** Ragged-edge clip paths lifted from the reference skill chips. */
export const CLIPS = [
  'polygon(2% 6%, 12% 0%, 25% 4%, 40% 1%, 55% 5%, 70% 0%, 85% 4%, 98% 1%, 96% 15%, 100% 30%, 97% 45%, 100% 60%, 96% 75%, 99% 90%, 97% 98%, 85% 96%, 70% 100%, 55% 96%, 40% 100%, 25% 95%, 12% 100%, 3% 97%, 1% 85%, 4% 70%, 0% 55%, 3% 40%, 0% 25%, 2% 12%)',
  'polygon(1% 8%, 10% 2%, 22% 6%, 35% 0%, 48% 5%, 62% 1%, 76% 6%, 90% 1%, 99% 6%, 97% 20%, 100% 35%, 98% 50%, 100% 66%, 97% 80%, 99% 94%, 88% 98%, 74% 94%, 60% 99%, 46% 95%, 32% 100%, 18% 96%, 6% 99%, 2% 88%, 5% 74%, 1% 60%, 4% 46%, 0% 32%, 3% 18%)',
  'polygon(3% 3%, 16% 1%, 28% 5%, 44% 0%, 58% 4%, 72% 1%, 84% 5%, 97% 2%, 100% 18%, 96% 32%, 100% 48%, 97% 64%, 100% 80%, 96% 94%, 98% 99%, 84% 95%, 68% 100%, 52% 96%, 38% 100%, 22% 95%, 8% 99%, 1% 92%, 4% 78%, 0% 62%, 3% 48%, 0% 34%, 4% 20%, 1% 8%)',
]

export function RaggedChip({ label, color, dark, clip }: { label: string; color: string; dark: boolean; clip: string }) {
  return (
    <span
      className={`inline-flex h-14 items-center whitespace-nowrap px-5 text-xl font-semibold tracking-tight sm:h-[4.5rem] sm:px-8 sm:text-3xl ${dark ? 'text-white' : 'text-[var(--ca-ink)]'}`}
      style={{ backgroundColor: color, clipPath: clip }}
    >
      {label}
    </span>
  )
}

export function EmojiSquare({ emoji, color, clip }: { emoji: [string, string]; color: string; clip: string }) {
  return (
    <span className="relative inline-block h-14 w-14 shrink-0 sm:h-[4.5rem] sm:w-[4.5rem]" style={{ backgroundColor: color, clipPath: clip }} aria-hidden="true">
      <span className="ca-emoji-a absolute inset-0 flex items-center justify-center text-3xl sm:text-4xl">{emoji[0]}</span>
      <span className="ca-emoji-b absolute inset-0 flex items-center justify-center text-3xl sm:text-4xl">{emoji[1]}</span>
    </span>
  )
}

/** Hand-font sticky note (hero role/location). */
export function Sticker({ text, color, className = 'text-2xl' }: { text: string; color: string; className?: string }) {
  return (
    <span className={`ca-hand inline-block px-4 py-2 leading-snug text-[var(--ca-ink)] shadow-[2px_3px_8px_rgba(17,18,18,0.18)] ${className}`} style={{ backgroundColor: color }}>
      {text}
    </span>
  )
}

/** Mono pill with thick white border (hero notes). */
export function Pill({ text, color }: { text: string; color: string }) {
  return (
    <span className="ca-mono inline-block rounded-full border-[3px] border-white px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-[var(--ca-ink)] shadow-[0_4px_10px_rgba(25,21,16,0.25)]" style={{ backgroundColor: color }}>
      {text}
    </span>
  )
}

const SOCIAL_ICON = { GitHub: GithubIcon, LinkedIn: LinkedinIcon, Codeforces: CodeforcesIcon, Codolio: CodolioIcon }

export function SocialButton({ social, size = 'sm' }: { social: Social; size?: 'sm' | 'md' }) {
  const Icon = SOCIAL_ICON[social.label]
  const box = size === 'sm' ? 'h-10 w-10' : 'h-11 w-11'
  const icon = size === 'sm' ? 'h-4 w-4' : 'h-[18px] w-[18px]'
  return (
    <ExtLink
      href={social.url}
      ariaLabel={social.label}
      style={{ backgroundColor: social.color }}
      className={`flex ${box} items-center justify-center rounded-full border-2 border-white text-[var(--ca-ink)] shadow-[1.5px_1.5px_0_rgba(25,21,16,0.25)] transition-transform duration-200 hover:-translate-y-0.5`}
    >
      <Icon className={icon} />
    </ExtLink>
  )
}

export function DoodleBox({ color, thick, className = '', children }: { color: string; thick?: boolean; className?: string; children: ReactNode }) {
  return (
    <div className={`ca-doodle-box relative inline-block ${thick ? 'border-[3px]' : 'border-2'} ${className}`} style={{ borderColor: color }}>
      {children}
    </div>
  )
}

/** Blue-dot row used for education and PR lists (reference experience row). */
export function Row({ title, sub, badge, badgeColor = 'var(--ca-blue)', href }: {
  title: string; sub: string; badge: string; badgeColor?: string; href?: string
}) {
  const body = (
    <div className="flex flex-col gap-1.5 border-b border-[var(--ca-ink)]/10 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
      <div className="flex items-baseline gap-3 sm:gap-4">
        <span className="h-3 w-3 shrink-0 translate-y-[1px] rounded-full bg-[var(--ca-blue)]" />
        <div>
          <p className="text-lg font-semibold leading-snug text-[var(--ca-ink)] sm:text-xl">{title}</p>
          <p className="ca-mono mt-0.5 text-xs font-medium uppercase tracking-widest text-[var(--ca-ink)]/70">{sub}</p>
        </div>
      </div>
      <span className="ca-mono ml-6 inline-block shrink-0 self-start px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white sm:ml-0 sm:self-auto" style={{ backgroundColor: badgeColor }}>
        {badge}
      </span>
    </div>
  )
  return href ? <ExtLink href={href} className="block transition-colors hover:bg-[var(--ca-ink)]/5">{body}</ExtLink> : body
}
