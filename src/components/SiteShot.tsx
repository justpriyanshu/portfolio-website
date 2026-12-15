import type { Shot } from '../content'
import { ExtLink } from './atoms'
import { ArrowIcon } from './icons'

/** A real screenshot in a small browser-style frame that links to what it shows. */
export function SiteShot({ shot, label, href, logo }: { shot: Shot; label: string; href: string; logo?: string }) {
  const contain = shot.fit === 'contain'
  return (
    <ExtLink
      href={href}
      aria-label={`Open ${label}`}
      className="group/shot absolute inset-0 flex flex-col focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-[var(--ca-blue)]"
    >
      <span className="flex shrink-0 items-center gap-2.5 border-b-2 border-[var(--ca-ink)] bg-white px-4 py-2.5">
        {logo && <img src={logo} alt="" loading="lazy" className="h-6 w-6 shrink-0 rounded object-cover" />}
        <span className="ca-mono min-w-0 truncate text-xs font-bold leading-6 tracking-wide text-[var(--ca-ink)] underline-offset-4 group-hover/shot:underline sm:text-sm sm:leading-6">{label}</span>
        <ArrowIcon className="ml-auto h-4 w-4 shrink-0" />
      </span>
      <span className={`relative min-h-0 flex-1 overflow-hidden ${shot.dark ? 'bg-[var(--ca-ink)]' : 'bg-white'}`}>
        <img
          src={shot.src}
          alt={shot.alt}
          loading="lazy"
          className={`absolute inset-0 h-full w-full transition-transform duration-500 ease-out group-hover/shot:scale-[1.03] motion-reduce:transition-none ${contain ? 'object-contain p-3 sm:p-4' : 'object-cover object-left-top'}`}
        />
        {shot.credit && (
          <span className="absolute bottom-0 right-0 bg-white/90 px-1.5 py-0.5 text-[11px] text-[var(--ca-ink)]">{shot.credit}</span>
        )}
      </span>
    </ExtLink>
  )
}
