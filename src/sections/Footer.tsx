import { site, socials } from '../content'
import { SocialButton } from '../components/atoms'
import { Wave } from '../components/icons'
import { NAV } from './Header'

export default function Footer() {
  return (
    <footer className="ca-grid relative">
      <Wave className="h-16 w-full sm:h-24" />
      <div className="px-4 pb-10 pt-6 sm:px-8 lg:px-20">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="ca-display text-6xl uppercase leading-none tracking-tight text-[var(--ca-ink)] sm:text-8xl">{site.name}</p>
            <p className="ca-mono mt-4 inline-flex items-center gap-2.5 text-sm font-bold uppercase tracking-[0.2em] text-[var(--ca-ink)]">
              <span className="h-3 w-3 rounded-full bg-[var(--ca-blue)]" />
              {site.roleLong}
            </p>
          </div>
          <div className="flex flex-col items-start gap-5 md:items-end">
            <nav aria-label="Footer" className="flex flex-wrap gap-1">
              {NAV.slice(1).map((n) => (
                <a key={n.id} href={`#${n.id}`} className="ca-mono px-3.5 py-2 text-sm font-bold uppercase tracking-widest text-[var(--ca-ink)] transition-colors hover:bg-[var(--ca-blue)] hover:text-white">
                  {n.label}
                </a>
              ))}
            </nav>
            <div className="flex gap-3">
              {socials.map((s) => <SocialButton key={s.label} social={s} size="md" />)}
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 text-sm text-[var(--ca-ink)]/70 sm:flex-row">
          <span>© 2026 {site.name}</span>
          <a href="#home" className="ca-mono inline-flex items-center gap-1.5 rounded-full bg-[var(--ca-chrome)] px-3.5 py-2 font-bold uppercase tracking-wide text-[var(--ca-ink)] transition-opacity hover:opacity-80">
            ✦ Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
