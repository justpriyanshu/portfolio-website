import { education, focus, site, toolbox } from '../content'
import { DropIn, FadeUp } from '../motion'
import { CLIPS, CornerTape, Polaroid, Row } from '../components/atoms'
import { Wave } from '../components/icons'

function Toolbox() {
  return (
    <div className="mt-20 text-left sm:mt-24">
      <FadeUp>
        <p className="ca-hand text-center text-3xl text-[var(--ca-ink)] sm:text-4xl">my toolbox</p>
      </FadeUp>
      <div className="relative mt-8 bg-[var(--ca-yellow-soft)] px-4 py-10 shadow-[2px_6px_18px_rgba(17,18,18,0.18)] sm:px-8 sm:py-12 lg:px-10">
        <CornerTape left="bg-[var(--ca-cyan)]/70" right="bg-[var(--ca-pink-soft)]/70" />
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-12">
          {toolbox.map((g, i) => (
            <FadeUp key={g.title} delay={0.06 * (i % 3)}>
              <h3 className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-[var(--ca-ink)]">
                <span aria-hidden="true" className="h-4 w-4 shrink-0 -rotate-6" style={{ backgroundColor: g.color, clipPath: CLIPS[i % CLIPS.length] }} />
                {g.title}
              </h3>
              <ul className="mt-4 grid grid-cols-3 gap-2.5">
                {g.tools.map((t) => (
                  <li
                    key={t.name}
                    className="flex flex-col items-center gap-2.5 bg-white px-0.5 pb-3 pt-4 text-center shadow-[1px_2px_4px_rgba(17,18,18,0.12)] transition-transform duration-200 ease-out hover:-translate-y-1 hover:-rotate-2 motion-reduce:transform-none motion-reduce:transition-none"
                  >
                    <img src={t.logo} alt="" loading="lazy" className="h-9 w-9 object-contain sm:h-10 sm:w-10" />
                    <span className="text-xs font-semibold leading-tight tracking-tight text-[var(--ca-ink)]">{t.name}</span>
                  </li>
                ))}
              </ul>
            </FadeUp>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function About() {
  const [p0, p1] = site.polaroids
  return (
    <section id="about" className="ca-grid relative scroll-mt-24 px-4 pb-20 sm:pb-28">
      <Wave className="-mx-4 h-16 w-[calc(100%+2rem)] sm:h-24" />
      <p className="ca-hand pl-[8%] text-2xl text-[var(--ca-ink)] sm:text-3xl">about me!</p>

      <div className="pointer-events-none absolute inset-0 z-0 hidden lg:block">
        <DropIn rotate={-7} className="absolute left-[3%] top-60 w-56 xl:left-[5%] xl:w-64">
          <span className="pointer-events-auto block w-full"><Polaroid src={p0.src} caption={p0.caption} className="w-full" /></span>
        </DropIn>
        <DropIn rotate={8} delay={0.1} className="absolute right-[3%] top-36 w-56 xl:right-[5%] xl:w-64">
          <span className="pointer-events-auto block w-full"><Polaroid src={p1.src} caption={p1.caption} className="w-full" /></span>
        </DropIn>
      </div>

      <div className="relative z-10 mx-auto mt-10 max-w-5xl sm:mt-16">
        <FadeUp className="relative mx-auto max-w-xl bg-white px-6 py-8 text-left shadow-[2px_6px_18px_rgba(17,18,18,0.14)] sm:px-10 sm:py-10 lg:max-w-[28rem] xl:max-w-[36rem]">
          <CornerTape />
          <p className="text-pretty text-xl font-medium leading-snug tracking-[-0.015em] text-[var(--ca-ink)] sm:text-2xl">{site.bio[0]}</p>
          <p className="mt-4 text-pretty text-base leading-relaxed text-[var(--ca-ink)]/80">{site.bio[1]}</p>
          <dl className="mt-7 border-t border-[var(--ca-ink)]/15">
            {focus.map((f) => (
              <div key={f.area} className="grid gap-x-6 gap-y-0.5 border-b border-[var(--ca-ink)]/15 py-3 last:border-b-0 last:pb-0 sm:grid-cols-[7rem_1fr]">
                <dt className="text-[15px] font-semibold text-[var(--ca-ink)]">{f.area}</dt>
                <dd className="text-[15px] leading-normal text-[var(--ca-ink)]/80">{f.detail}</dd>
              </div>
            ))}
          </dl>
        </FadeUp>

        <div className="mt-10 flex justify-center gap-6 lg:hidden">
          <Polaroid src={p0.src} caption={p0.caption} className="w-40 -rotate-3" />
          <Polaroid src={p1.src} caption={p1.caption} className="w-40 rotate-3" />
        </div>

        <Toolbox />

        <div className="mx-auto mt-20 max-w-3xl text-left sm:mt-24">
          <FadeUp>
            <p className="ca-hand text-3xl text-[var(--ca-ink)] sm:text-4xl">where I study</p>
          </FadeUp>
          <div className="mt-4">
            {education.map((e, i) => (
              <FadeUp key={e.title} delay={0.05 * i}>
                <Row title={e.title} sub={e.place} badge={e.period} />
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
