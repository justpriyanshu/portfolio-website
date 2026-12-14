import { site } from '../content'
import { FadeUp, LetterReveal, Lens, ScaleIn, useLens } from '../motion'
import { CornerTape, FrameTape } from '../components/atoms'
import { ArrowIcon, BigSmiley, StarIcon } from '../components/icons'

export default function Contact() {
  const { lensRef, onMove } = useLens()
  return (
    <section id="contact" className="ca-grid relative scroll-mt-24">
      <div className="group/talk relative mx-auto flex max-w-3xl flex-col items-center gap-5 px-4 pb-4 pt-16 text-center sm:gap-6 sm:pt-20" onMouseMove={onMove}>
        <ScaleIn from={0.85}>
          <BigSmiley className="h-52 w-52 sm:h-64 sm:w-64" />
        </ScaleIn>
        <LetterReveal text="Let's talk" stagger={0.05} className="ca-display text-7xl uppercase leading-[0.9] tracking-tight text-[var(--ca-ink)] sm:text-9xl" />
        <FadeUp delay={0.1}>
          <p className="ca-hand mx-auto max-w-xl text-2xl leading-snug text-[var(--ca-ink)]/80 sm:text-3xl">{site.contactBlurb}</p>
        </FadeUp>
        <Lens lensRef={lensRef} group="talk" />
      </div>

      <div className="px-4 pb-20 pt-10 sm:px-8 lg:px-20">
        <div className="relative mx-auto max-w-4xl">
          <FadeUp className="relative z-20 mb-6 flex justify-center lg:absolute lg:-left-24 lg:-top-14 lg:mb-0 lg:block lg:w-80">
            <div className="relative w-full max-w-sm -rotate-2 bg-[var(--ca-cyan)] p-5 pt-6 text-left shadow-[2px_6px_18px_rgba(17,18,18,0.22)]">
              <CornerTape left="bg-[var(--ca-yellow-soft)]/70" right="bg-[var(--ca-pink-soft)]/70" />
              <div className="flex items-start gap-3">
                <span className="h-10 w-10 shrink-0 overflow-hidden rounded-full">
                  <img src={site.avatar} alt={site.name} loading="lazy" className="h-full w-full object-cover" />
                </span>
                <div>
                  <p className="font-semibold text-[var(--ca-ink)]">{site.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ca-ink)]/75">{site.contactNote}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-[var(--ca-blue)] px-2.5 py-1 text-xs font-bold text-[var(--ca-ink)]">
                    <StarIcon className="h-3.5 w-3.5 text-[var(--ca-yellow)]" />1
                  </span>
                </div>
              </div>
            </div>
          </FadeUp>

          <FadeUp>
            <a aria-label="Email Priyanshu" className="group relative block" href={`mailto:${site.email}`}>
              <FrameTape width="w-28" tilt={8} tone="bg-white/60" />
              <div className="ca-doodle-box relative flex flex-col items-center gap-2 border-[3px] border-[var(--ca-ink)] bg-[var(--ca-yellow)] px-6 py-16 text-center shadow-[8px_12px_0_var(--ca-ink)] sm:gap-3 sm:py-24">
                <p className="ca-hand text-3xl text-[var(--ca-ink)] sm:text-4xl">let's make something together</p>
                <span className="ca-display text-7xl uppercase leading-none tracking-tight text-[var(--ca-ink)] sm:text-[9rem]">Contact</span>
                <span className="ca-mono mt-3 inline-flex items-center gap-2 border-b-2 border-[var(--ca-ink)] pb-1 text-sm font-bold uppercase tracking-[0.2em] text-[var(--ca-ink)] transition-transform duration-200 group-hover:translate-x-1">
                  drop a line <ArrowIcon className="h-4 w-4" />
                </span>
                <span className="ca-mono mt-1 break-all text-xs font-bold tracking-widest text-[var(--ca-ink)]/70 sm:text-sm">{site.email}</span>
              </div>
            </a>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
