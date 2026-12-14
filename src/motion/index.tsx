import { useCallback, useEffect, useRef, type MouseEvent, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

/** Reference easing: cubic-bezier(.22, 1, .36, 1). */
export const EASE = [0.22, 1, 0.36, 1] as const

type Wrap = { children: ReactNode; className?: string }

export function dropInInitial(rotate: number, y: number) {
  return { opacity: 0, y, rotate: 1.8 * rotate }
}

/** Letters rise in one by one (reference "Q" primitive). */
export function LetterReveal({
  text, className, stagger = 0.04, delay = 0, y = '0.5em',
}: { text: string; className?: string; stagger?: number; delay?: number; y?: string }) {
  const reduced = useReducedMotion()
  if (reduced) return <span className={className}>{text}</span>
  const words = text.split(' ')
  return (
    <motion.span
      className={className}
      style={{ display: 'inline-block' }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 'some' }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      <span className="sr-only">{text}</span>
      {words.map((w, wi) => (
        <span key={wi}>
          <span aria-hidden="true" className="inline-block whitespace-nowrap">
            {Array.from(w).map((ch, ci) => (
              <motion.span
                key={ci}
                className="inline-block"
                variants={{ hidden: { opacity: 0, y }, show: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                {ch}
              </motion.span>
            ))}
          </span>
          {wi < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </motion.span>
  )
}

/** Fade + rise on scroll into view (reference "b"). */
export function FadeUp({ children, className, delay = 0, y = 28 }: Wrap & { delay?: number; y?: number }) {
  const reduced = useReducedMotion()
  if (reduced) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

/** Pop in from a smaller scale (reference "p"). */
export function ScaleIn({ children, className, delay = 0.2, from = 0.8 }: Wrap & { delay?: number; from?: number }) {
  const reduced = useReducedMotion()
  if (reduced) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: from }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

/** Sticker drop with a springy settle (reference "o"). */
export function DropIn({
  children, className, rotate = -4, y = -28, delay = 0, damping = 13,
}: Wrap & { rotate?: number; y?: number; delay?: number; damping?: number }) {
  const reduced = useReducedMotion()
  if (reduced) return <div className={className} style={{ transform: `rotate(${rotate}deg)` }}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={dropInInitial(rotate, y)}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ type: 'spring', stiffness: 210, damping, delay }}
    >
      {children}
    </motion.div>
  )
}

/** Endless gentle bob (reference "n"). */
export function Float({
  children, className, amplitude = 6, duration = 4, rotate = 0, delay = 0,
}: Wrap & { amplitude?: number; duration?: number; rotate?: number; delay?: number }) {
  const reduced = useReducedMotion()
  if (reduced) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -amplitude, 0], rotate: rotate ? [-rotate, rotate, -rotate] : 0 }}
      transition={{ repeat: Infinity, duration, ease: 'easeInOut', delay }}
    >
      {children}
    </motion.div>
  )
}

const UNDERLINE = 'M2 7 C 22 3, 44 9, 66 5 S 104 3, 118 6'

/** Hand-drawn underline that draws itself in. */
export function DrawUnderline({ className }: { className?: string }) {
  const reduced = useReducedMotion()
  return (
    <svg viewBox="0 0 120 12" fill="none" className={className} aria-hidden="true">
      {reduced ? (
        <path d={UNDERLINE} stroke="currentColor" strokeWidth={3} strokeLinecap="round" />
      ) : (
        <motion.path
          d={UNDERLINE}
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.25 }}
        />
      )}
    </svg>
  )
}

/** Cursor-following invert lens; positions the lens as % of the hovered container. */
export function useLens(clamp: [number, number] = [18, 82]) {
  const lensRef = useRef<HTMLSpanElement>(null)
  const frame = useRef(0)
  const reduced = useReducedMotion()
  useEffect(() => () => cancelAnimationFrame(frame.current), [])
  const onMove = useCallback(
    (e: MouseEvent<HTMLElement>) => {
      const lens = lensRef.current
      if (!lens || reduced) return
      const target = e.currentTarget
      const { clientX, clientY } = e
      cancelAnimationFrame(frame.current)
      frame.current = requestAnimationFrame(() => {
        const r = target.getBoundingClientRect()
        const x = Math.min(clamp[1], Math.max(clamp[0], ((clientX - r.left) / r.width) * 100))
        const y = Math.min(clamp[1], Math.max(clamp[0], ((clientY - r.top) / r.height) * 100))
        lens.style.left = `${x}%`
        lens.style.top = `${y}%`
      })
    },
    [clamp, reduced],
  )
  return { lensRef, onMove }
}

/** The invert-lens element; place inside a `group/<name>` container. */
export function Lens({ lensRef, group }: { lensRef: React.RefObject<HTMLSpanElement | null>; group: 'name' | 'talk' }) {
  const hover = group === 'name'
    ? 'group-hover/name:scale-100 group-hover/name:opacity-100'
    : 'group-hover/talk:scale-100 group-hover/talk:opacity-100'
  return (
    <span
      ref={lensRef}
      aria-hidden="true"
      className={`pointer-events-none absolute left-1/2 top-1/2 z-30 hidden h-72 w-72 -translate-x-1/2 -translate-y-1/2 scale-[0.35] opacity-0 transition-[opacity,scale] duration-300 ease-out [backdrop-filter:invert(1)] lg:block ${hover}`}
    >
      <span className="absolute -left-2 -top-2 h-4 w-4 bg-[var(--ca-ink)]" />
      <span className="absolute -right-2 -top-2 h-4 w-4 bg-[var(--ca-ink)]" />
      <span className="absolute -bottom-2 -left-2 h-4 w-4 bg-[var(--ca-ink)]" />
      <span className="absolute -bottom-2 -right-2 h-4 w-4 bg-[var(--ca-ink)]" />
    </span>
  )
}
