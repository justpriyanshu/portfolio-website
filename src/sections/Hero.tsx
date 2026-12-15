import { site } from '../content'
import { DropIn, LetterReveal, Lens, ScaleIn, useLens } from '../motion'
import { DoodleBox, Pill, Polaroid, Sticker } from '../components/atoms'
import { ArrowIcon, CurlArrow, Scribble } from '../components/icons'

// Two photos lean together on each side of the headline. The bottom offsets include the
// 56px header, which pushes the hero's lower edge below the first screen.
const PHOTO_SPOTS = [
  'left-[max(4%,calc(50%-43rem))] bottom-[6.5rem] -rotate-6',
  'left-[calc(max(4%,50%-43rem)+8.5rem)] bottom-[5rem] rotate-3',
  'right-[calc(max(4%,50%-43rem)+8.5rem)] bottom-[5rem] -rotate-3',
  'right-[max(4%,calc(50%-43rem))] bottom-[6.5rem] rotate-6',
]

// The lens roams the whole hero, so it can reach the notes around the name.
const LENS_RANGE: [number, number] = [0, 100]

export default function Hero() {
  const { lensRef, onMove } = useLens(LENS_RANGE)
  const name = site.first.toUpperCase()
  const [n1, n2] = site.notes

  return (
    <section id="home" onMouseMove={onMove} className="group/name ca-grid relative flex min-h-[100svh] scroll-mt-24 flex-col justify-center overflow-hidden px-4 pb-12 pt-4 sm:pb-16">
      <div className="relative mx-auto flex max-w-5xl flex-col items-center pt-1 text-center sm:pt-2">
        <div className="relative flex w-full flex-col items-center">
          <div className="flex flex-col items-center text-[var(--ca-ink)]">
            <p className="ca-hand text-2xl sm:text-3xl">my name is</p>
            <Scribble className="mt-1 h-3 w-20" />
          </div>

          {/* notes, inline below xl */}
          <div className="mt-4 flex flex-wrap justify-center gap-2 xl:hidden">
            <DropIn rotate={-4} delay={0}><Pill text={n1.text} color={n1.color} /></DropIn>
            <DropIn rotate={4} delay={0.1}><Pill text={n2.text} color={n2.color} /></DropIn>
          </div>

          <div className="relative mt-5">
            <ScaleIn from={0.55} delay={1.7}>
              <DoodleBox color="var(--ca-orange)" thick className="px-5 py-1 sm:px-10 sm:py-2">
                <LetterReveal
                  text={name}
                  className="ca-display text-[16vw] leading-[0.95] tracking-tight text-[var(--ca-ink)] sm:text-9xl lg:text-[11rem]"
                  stagger={0.06}
                  delay={1.95}
                  y="0.7em"
                />
              </DoodleBox>
            </ScaleIn>

            {/* floating notes + stickers around the name, xl and up */}
            <div className="pointer-events-none absolute -inset-x-24 -inset-y-6 hidden xl:block">
              <div className="absolute inset-0">
                <div className="pointer-events-auto absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2">
                  <DropIn rotate={-8} delay={0}><span data-float><Pill text={n1.text} color={n1.color} /></span></DropIn>
                </div>
                <div className="pointer-events-auto absolute right-0 top-0 -translate-y-1/2 translate-x-1/2">
                  <DropIn rotate={7} delay={0.12}><span data-float><Pill text={n2.text} color={n2.color} /></span></DropIn>
                </div>
              </div>
              <div className="pointer-events-auto absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2">
                <DropIn y={-140} rotate={-4} damping={8} delay={2}>
                  <span data-float className="relative inline-block">
                    <Sticker text={site.role} color="var(--ca-yellow)" />
                    <CurlArrow className="absolute -right-7 -top-4 h-8 w-8 -scale-x-100" />
                  </span>
                </DropIn>
              </div>
              <div className="pointer-events-auto absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2">
                <DropIn y={-140} rotate={2} damping={8} delay={2.15}>
                  <span data-float className="relative inline-block">
                    <CurlArrow className="absolute -left-6 -top-6 h-8 w-8" />
                    <Sticker text={site.location} color="var(--ca-mint)" />
                  </span>
                </DropIn>
              </div>
            </div>
          </div>

          <p className="ca-mono mt-6 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--ca-ink)] sm:text-sm">
            <span className="h-3 w-3 rounded-full bg-[var(--ca-blue)]" />
            {site.status}
          </p>
        </div>

        {/* stickers inline below xl */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-5 xl:hidden">
          <DropIn y={-90} rotate={-3} damping={9} delay={2}>
            <Sticker text={site.role} color="var(--ca-yellow)" className="text-xl sm:text-2xl" />
          </DropIn>
          <DropIn y={-90} rotate={2} damping={9} delay={2.15}>
            <Sticker text={site.location} color="var(--ca-mint)" className="text-xl sm:text-2xl" />
          </DropIn>
        </div>

        <h1 className="mt-9 max-w-[26ch] text-balance text-2xl font-medium leading-[1.3] tracking-[-0.02em] text-[var(--ca-ink)] sm:mt-11 sm:text-[2rem]">
          {site.heroTitle}
        </h1>

        <a
          href="#contact"
          className="group/cta ca-mono relative mt-9 inline-flex items-center gap-3 border-2 border-[var(--ca-ink)] bg-[var(--ca-ink)] py-2.5 pl-2.5 pr-6 text-sm font-bold uppercase tracking-[0.2em] text-white transition-colors duration-200 hover:bg-transparent hover:text-[var(--ca-ink)]"
        >
          <span className="flex h-9 w-9 items-center justify-center bg-[var(--ca-blue)] text-[var(--ca-ink)] transition-colors duration-200 group-hover/cta:bg-[var(--ca-magenta)] group-hover/cta:text-[var(--ca-blue)]">
            <ArrowIcon className="h-4 w-4" />
          </span>
          Contact me
        </a>
      </div>

      <div className="mx-auto mt-14 grid grid-cols-2 gap-x-8 gap-y-9 sm:grid-cols-4 roomy:static roomy:m-0 roomy:block">
        {site.heroPhotos.map((p, i) => (
          <div key={p.src} data-hero-photo className={`roomy:absolute ${PHOTO_SPOTS[i]}`}>
            <DropIn rotate={0} delay={0.12 * i}><Polaroid src={p.src} caption={p.caption} className="w-32 sm:w-36" /></DropIn>
          </div>
        ))}
      </div>

      <Lens lensRef={lensRef} group="name" />
    </section>
  )
}
