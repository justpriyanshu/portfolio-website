const BUBBLE =
  'col-start-1 row-start-1 rounded-2xl rounded-tl-none border-2 border-[var(--ca-ink)] bg-[var(--ca-yellow)] px-4 py-3 text-3xl font-medium leading-[1.1] text-[var(--ca-ink)] sm:text-[2.5rem]'

function Typed({ text, start }: { text: string; start: number }) {
  return (
    <>
      {Array.from(text).map((ch, i) => (
        <span key={i} className="ca-splash-char inline-block whitespace-pre" style={{ animationDelay: `${(start + 0.045 * i).toFixed(3)}s` }}>
          {ch}
        </span>
      ))}
    </>
  )
}

/** "Oh, hello!" → "You found me!" intro bubble; pure CSS, gone after ~2.15s. */
export default function Splash() {
  return (
    <div className="ca-splash ca-grid pointer-events-none fixed inset-0 z-[80] grid place-items-center" aria-hidden="true">
      <span className={`ca-splash-b1 ${BUBBLE}`}>
        <Typed text="Oh, hello!" start={0.15} />
      </span>
      <span className={`ca-splash-b2 ${BUBBLE}`}>
        <Typed text="You found me!" start={0.95} />
      </span>
    </div>
  )
}
