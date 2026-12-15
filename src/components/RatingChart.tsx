import { useState, type KeyboardEvent, type PointerEvent } from 'react'
import type { Contest } from '../content'

const fmtDate = (t: number) =>
  new Date(t * 1000).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
const fmtMonth = (t: number) =>
  new Date(t * 1000).toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' })

/** One platform's rating after each contest. Hover, or focus and use the arrow keys, to read a point. */
export function RatingChart({ history, label }: { history: Contest[]; label: string }) {
  const [active, setActive] = useState<number | null>(null)
  const last = history.length - 1
  const t0 = history[0].t
  const span = history[last].t - t0 || 1
  const ratings = history.map((h) => h.rating)
  const step = Math.max(...ratings) - Math.min(...ratings) > 500 ? 500 : 100
  const lo = Math.floor(Math.min(...ratings) / step) * step
  const hi = Math.ceil(Math.max(...ratings) / step) * step
  const x = (h: Contest) => ((h.t - t0) / span) * 100
  const y = (h: Contest) => 100 - ((h.rating - lo) / (hi - lo)) * 100
  const points = history.map((h) => `${x(h).toFixed(2)},${y(h).toFixed(2)}`).join(' ')
  const cur = history[active ?? last]

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = ((e.clientX - r.left) / r.width) * 100
    let best = 0
    history.forEach((h, i) => { if (Math.abs(x(h) - px) < Math.abs(x(history[best]) - px)) best = i })
    setActive(best)
  }
  const onKeyDown = (e: KeyboardEvent) => {
    const at = active ?? last
    const next = { ArrowLeft: at - 1, ArrowRight: at + 1, Home: 0, End: last }[e.key]
    if (next === undefined) return
    e.preventDefault()
    setActive(Math.min(last, Math.max(0, next)))
  }

  return (
    <div>
      <div className="flex gap-2">
        <div className="ca-mono flex h-28 w-8 shrink-0 flex-col justify-between text-right text-[11px] leading-none text-[var(--ca-ink)]/75" aria-hidden="true">
          <span>{hi}</span><span>{lo}</span>
        </div>
        <div
          role="slider"
          tabIndex={0}
          aria-label={label}
          aria-valuemin={1}
          aria-valuemax={history.length}
          aria-valuenow={(active ?? last) + 1}
          aria-valuetext={`${cur.rating}, ${cur.name}, ${fmtDate(cur.t)}`}
          onPointerMove={onPointerMove}
          onPointerDown={onPointerMove}
          onPointerLeave={() => setActive(null)}
          onFocus={() => setActive((a) => a ?? last)}
          onBlur={() => setActive(null)}
          onKeyDown={onKeyDown}
          className="relative h-28 min-w-0 flex-1 cursor-crosshair touch-pan-y outline-offset-8 focus-visible:outline-2 focus-visible:outline-[var(--ca-blue)]"
        >
          <span className="absolute inset-x-0 top-0 h-px bg-[var(--ca-ink)]/15" />
          <span className="absolute inset-x-0 bottom-0 h-px bg-[var(--ca-ink)]/30" />
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
            <polygon points={`0,100 ${points} 100,100`} fill="var(--ca-blue)" opacity="0.1" />
            <polyline points={points} fill="none" stroke="var(--ca-blue)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          {active !== null && <span className="absolute inset-y-0 w-px bg-[var(--ca-ink)]/50" style={{ left: `${x(cur)}%` }} />}
          <span
            className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[var(--ca-blue)]"
            style={{ left: `${x(cur)}%`, top: `${y(cur)}%` }}
          />
        </div>
      </div>
      {/* Readout has a fixed height so hovering never shifts the card. */}
      <div className="mt-3 h-10 pl-10 text-sm leading-5 text-[var(--ca-ink)]">
        {active === null ? (
          <p className="ca-mono flex justify-between text-[11px] text-[var(--ca-ink)]/75">
            <span>{fmtMonth(t0)}</span><span>{fmtMonth(history[last].t)}</span>
          </p>
        ) : (
          <>
            <p><strong className="font-semibold">{cur.rating}</strong> <span className="text-[var(--ca-ink)]/75">on {fmtDate(cur.t)}</span></p>
            <p className="truncate text-[var(--ca-ink)]/75">{cur.name}</p>
          </>
        )}
      </div>
    </div>
  )
}
