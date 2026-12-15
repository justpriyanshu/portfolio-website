import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { site, socials } from '../content'
import { SocialButton } from '../components/atoms'
import { BoltIcon, DiamondIcon, GridIcon, HeartIcon, MenuIcon, PersonIcon, Smiley, StarIcon } from '../components/icons'

export const NAV = [
  { id: 'home', label: 'Home', Icon: StarIcon },
  { id: 'about', label: 'About', Icon: PersonIcon },
  { id: 'work', label: 'Work', Icon: GridIcon },
  { id: 'opensource', label: 'Open Source', Icon: DiamondIcon },
  { id: 'coding', label: 'CP & DSA', Icon: BoltIcon },
] as const

/** Tracks which section is under the header. */
function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (hit) setActive(hit.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids])
  return active
}

const NAV_LINK =
  'ca-mono flex items-center justify-center gap-2.5 whitespace-nowrap px-5 py-4 text-sm font-bold uppercase leading-none tracking-widest lg:gap-2 lg:px-2.5 lg:tracking-wide xl:gap-2.5 xl:px-5 xl:tracking-widest text-[var(--ca-ink)] transition-colors'

export default function Header() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(NAV.map((n) => n.id))

  return (
    <header className="sticky top-0 z-50 bg-[var(--ca-surface)]/95 backdrop-blur-sm">
      <div className="relative flex items-stretch justify-between border-b border-[var(--ca-ink)]/10 pl-4 pr-3 sm:pl-5">
        <div className="flex items-stretch gap-2">
          <a aria-label={site.name} className="flex items-center pr-2" href="#home">
            <Smiley className="h-7 w-7" />
          </a>
          <nav aria-label="Primary" className="hidden items-stretch lg:flex">
            {NAV.map(({ id, label, Icon }) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? 'page' : undefined}
                className={`${NAV_LINK} ${active === id ? 'bg-[var(--ca-yellow)]' : 'hover:bg-[var(--ca-chrome)]'}`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                {label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2 py-2">
          {socials.slice(0, 3).map((s) => (
            <SocialButton key={s.label} social={s} />
          ))}
          <a
            href="#contact"
            className="ca-mono hidden items-center gap-2.5 border-2 border-[var(--ca-ink)] px-5 py-2 text-sm font-bold uppercase tracking-widest text-[var(--ca-ink)] transition-colors hover:bg-[var(--ca-ink)] hover:text-white sm:inline-flex"
          >
            <HeartIcon className="h-4 w-4" />
            Contact
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="flex h-11 w-11 items-center justify-center border-2 border-[var(--ca-ink)] bg-[var(--ca-surface)] lg:hidden"
          >
            <MenuIcon className="h-5 w-5 text-[var(--ca-ink)]" />
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              aria-label="Mobile"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="absolute inset-x-0 top-full z-50 flex flex-col border-b-2 border-[var(--ca-ink)] bg-[var(--ca-surface)] p-2 lg:hidden"
            >
              {[...NAV, { id: 'contact', label: 'Contact', Icon: HeartIcon }].map(({ id, label, Icon }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className={`${NAV_LINK} justify-start ${active === id ? 'bg-[var(--ca-yellow)]' : 'hover:bg-[var(--ca-chrome)]'}`}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  {label}
                </a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
