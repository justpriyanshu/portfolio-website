import type { Flag } from '../content'

// Each swag holds three flags. Flags hang from the string's curve, so the middle one sits lowest.
const HANG = [
  { top: 13, tilt: 5 },
  { top: 22, tilt: 0 },
  { top: 13, tilt: -5 },
]

function Swag({ flags, offset }: { flags: Flag[]; offset: number }) {
  return (
    <ul className="relative grid w-full max-w-[25rem] grid-cols-3 gap-2 px-3 sm:gap-3 sm:px-5">
      <svg viewBox="0 0 400 30" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 top-0 h-[30px] w-full overflow-visible">
        <path d="M0 2 Q200 46 400 2" fill="none" stroke="var(--ca-ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      {flags.map((f, i) => (
        <li key={f.short} className="relative" style={{ paddingTop: HANG[i].top, rotate: `${HANG[i].tilt}deg`, transformOrigin: 'top' }}>
          <div className="ca-sway drop-shadow-[1px_3px_3px_rgba(17,18,18,0.22)]" style={{ animationDelay: `${(i + offset) * -0.9}s` }}>
            <div
              className="flex h-28 flex-col items-center px-1 pt-3 text-center [clip-path:polygon(0_0,100%_1%,98%_100%,50%_82%,2%_99%)] sm:h-32 sm:pt-4"
              style={{ backgroundColor: f.color, color: f.light ? '#fff' : 'var(--ca-ink)' }}
            >
              <span className="ca-display text-4xl leading-none sm:text-[2.6rem]">{f.short}</span>
              <span className="ca-hand mt-1 text-lg leading-[1.05] sm:text-xl">{f.long}</span>
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}

/** Paper flags on a string: one long run on wide screens, two short ones on phones. */
export function Bunting({ flags }: { flags: Flag[] }) {
  return (
    <div className="flex flex-col items-center justify-center gap-y-6 md:flex-row">
      <Swag flags={flags.slice(0, 3)} offset={0} />
      <Swag flags={flags.slice(3)} offset={3} />
    </div>
  )
}
