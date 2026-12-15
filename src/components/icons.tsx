type P = { className?: string }

export const StarIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" stroke="#ffffff" strokeWidth={3} strokeLinejoin="round" paintOrder="stroke" className={`overflow-visible [filter:drop-shadow(1px_1.5px_0_rgba(25,21,16,0.28))] ${className ?? ''}`} aria-hidden="true">
    <path d="M12 2l2.9 6.26 6.85.72-5.1 4.62 1.44 6.7L12 17.6l-6.09 3.7 1.44-6.7-5.1-4.62 6.85-.72z" />
  </svg>
)
export const PersonIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" stroke="#ffffff" strokeWidth={3} strokeLinejoin="round" paintOrder="stroke" className={`overflow-visible [filter:drop-shadow(1px_1.5px_0_rgba(25,21,16,0.28))] ${className ?? ''}`} aria-hidden="true">
    <path d="M12 3a3.6 3.6 0 100 7.2A3.6 3.6 0 0012 3zM4.8 20a7.2 7.2 0 0114.4 0z" />
  </svg>
)
export const GridIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" stroke="#ffffff" strokeWidth={3} strokeLinejoin="round" paintOrder="stroke" className={`overflow-visible [filter:drop-shadow(1px_1.5px_0_rgba(25,21,16,0.28))] ${className ?? ''}`} aria-hidden="true">
    <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />
  </svg>
)
export const DiamondIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" stroke="#ffffff" strokeWidth={3} strokeLinejoin="round" paintOrder="stroke" className={`overflow-visible [filter:drop-shadow(1px_1.5px_0_rgba(25,21,16,0.28))] ${className ?? ''}`} aria-hidden="true">
    <path d="M12 2l10 10-10 10L2 12z" />
  </svg>
)

export const GithubIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3" />
  </svg>
)
export const LinkedinIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)
export const CodeforcesIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <rect x="1.5" y="9" width="5.5" height="12.5" rx="1.2" />
    <rect x="9.25" y="3" width="5.5" height="18.5" rx="1.2" />
    <rect x="17" y="12" width="5.5" height="9.5" rx="1.2" />
  </svg>
)
export const CodolioIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" className={className} aria-hidden="true">
    <path d="M18 6.5A8 8 0 1 0 18 17.5" />
    <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
  </svg>
)

export const ArrowIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} className={className} aria-hidden="true">
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
)
export const HeartIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 22" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 21C5 16 1 12 1 7.5 1 4 3.6 1.5 6.8 1.5c2 0 3.9 1 5.2 2.6 1.3-1.6 3.2-2.6 5.2-2.6C20.4 1.5 23 4 23 7.5 23 12 19 16 12 21Z" />
  </svg>
)
export const MenuIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className={className} aria-hidden="true">
    <path d="M3 6h18M3 12h18M3 18h18" />
  </svg>
)
export const SparkleIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2c1 5 4 8 9 9-5 1-8 4-9 9-1-5-4-8-9-9 5-1 8-4 9-9Z" />
  </svg>
)
export const BoltIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" stroke="#ffffff" strokeWidth={3} strokeLinejoin="round" paintOrder="stroke" className={`overflow-visible [filter:drop-shadow(1px_1.5px_0_rgba(25,21,16,0.28))] ${className ?? ''}`} aria-hidden="true">
    <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
  </svg>
)

export const Smiley = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={`overflow-visible [filter:drop-shadow(1px_1.5px_0_rgba(25,21,16,0.28))] ${className ?? ''}`} aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="var(--ca-magenta)" stroke="#ffffff" strokeWidth="2.5" paintOrder="stroke" />
    <circle cx="8.5" cy="10.5" r="1.35" fill="#ffffff" />
    <circle cx="15.5" cy="10.5" r="1.35" fill="#ffffff" />
    <path d="M8 14Q12 18 16 14" fill="none" stroke="#ffffff" strokeWidth={2} strokeLinecap="round" />
  </svg>
)

export const BigSmiley = ({ className }: P) => (
  <svg viewBox="0 0 200 200" className={`overflow-visible ${className ?? ''}`} aria-hidden="true">
    <circle cx="100" cy="100" r="88" fill="var(--ca-yellow)" stroke="var(--ca-ink)" strokeWidth="3" />
    <circle cx="56" cy="120" r="12" fill="var(--ca-magenta)" opacity="0.45" />
    <circle cx="144" cy="120" r="12" fill="var(--ca-magenta)" opacity="0.45" />
    <g className="ca-blink">
      <rect x="65" y="68" width="16" height="42" rx="8" fill="var(--ca-ink)" />
      <rect x="119" y="68" width="16" height="42" rx="8" fill="var(--ca-ink)" />
    </g>
    <path d="M62 130 Q100 172 138 130" fill="none" stroke="var(--ca-ink)" strokeWidth="6" strokeLinecap="round" />
  </svg>
)

export const SpinTarget = ({ className }: P) => (
  <svg viewBox="0 0 40 40" className={`inline-block align-[-0.08em] ca-spin-slow h-[0.85em] w-[0.85em] ${className ?? ''}`} aria-hidden="true">
    <circle cx="20" cy="20" r="18" fill="var(--ca-green)" stroke="var(--ca-ink)" strokeWidth="2" />
    <circle cx="20" cy="20" r="11" fill="var(--ca-surface)" />
    <circle cx="20" cy="20" r="5" fill="var(--ca-green)" />
    <circle cx="14" cy="9" r="2.4" fill="var(--ca-ink)" />
  </svg>
)

export const SpinFlower = ({ className }: P) => (
  <svg viewBox="0 0 40 40" className={`inline-block align-[-0.08em] ca-spin-slow h-[0.85em] w-[0.85em] ${className ?? ''}`} aria-hidden="true">
    {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => (
      <ellipse key={r} cx="20" cy="8" rx="4.6" ry="8" fill="var(--ca-magenta)" transform={`rotate(${r} 20 20)`} />
    ))}
    <circle cx="20" cy="20" r="4" fill="var(--ca-ink)" />
  </svg>
)

/** Double-stroke scribble under hand-written labels. */
export const Scribble = ({ className }: P) => (
  <svg viewBox="0 0 64 12" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" className={className} aria-hidden="true">
    <path d="M3 4c18-3 40-3 58 0" />
    <path d="M9 9c14-2.5 32-2.5 46 0" />
  </svg>
)

/** Curvy arrow next to hero stickers. */
export const CurlArrow = ({ className }: P) => (
  <svg viewBox="0 0 40 40" fill="none" stroke="var(--ca-ink)" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M34 33 C 25 24, 15 21, 9 9" />
    <path d="M8 21 L 7 7 L 21 11" />
  </svg>
)

export const Wave = ({ className }: P) => (
  <svg viewBox="0 0 1440 130" fill="none" preserveAspectRatio="none" className={className} aria-hidden="true">
    <path d="M-10 120C420 10 1030 4 1450 80" stroke="var(--ca-tick)" strokeWidth="1.5" />
  </svg>
)
