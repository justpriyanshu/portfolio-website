import { education, site, skills, toolbox } from '../content'
import { DropIn, FadeUp, ScaleIn } from '../motion'
import { CLIPS, CornerTape, DoodleBox, EmojiSquare, Polaroid, RaggedChip, Row } from '../components/atoms'
import { Wave } from '../components/icons'

function Toolbox() {
  return (
    <div className="mt-20 text-left sm:mt-24">
      <FadeUp>
        <p className="ca-hand text-center text-4xl text-[var(--ca-ink)] sm:text-5xl">my toolbox</p>
      </FadeUp>
      <div className="relative mt-8 bg-[var(--ca-yellow-soft)] px-4 py-10 shadow-[2px_6px_18px_rgba(17,18,18,0.18)] sm:px-8 sm:py-12 lg:px-10">
        <CornerTape left="bg-[var(--ca-cyan)]/70" right="bg-[var(--ca-pink-soft)]/70" />
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-12">
          {toolbox.map((g, i) => (
            <FadeUp key={g.title} delay={0.06 * (i % 3)}>
              <h3 className="flex items-center gap-2.5 text-xl font-semibold tracking-tight text-[var(--ca-ink)]">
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
        <DropIn rotate={-7} className="absolute left-[3%] top-[12%] w-56 xl:left-[5%] xl:w-64">
          <span className="pointer-events-auto block w-full"><Polaroid src={p0.src} caption={p0.caption} className="w-full" /></span>
        </DropIn>
        <DropIn rotate={8} delay={0.1} className="absolute right-[3%] top-[6%] w-56 xl:right-[5%] xl:w-64">
          <span className="pointer-events-auto block w-full"><Polaroid src={p1.src} caption={p1.caption} className="w-full" /></span>
        </DropIn>
      </div>

      <div className="relative z-10 mx-auto mt-10 max-w-5xl sm:mt-16">
        <div className="flex flex-col items-center text-center">
          <DoodleBox color="var(--ca-ink)" className="px-5 py-2">
            <span className="text-3xl font-medium text-[var(--ca-ink)] sm:text-4xl">{site.bioBadge}</span>
          </DoodleBox>

          <FadeUp className="mt-10">
            <p className="ca-hand mx-auto max-w-3xl text-3xl font-medium leading-[1.2] text-[var(--ca-ink)] sm:text-4xl lg:text-5xl">
              {site.bio[0]} <span aria-hidden="true">{site.bioEmoji[0]}</span> {site.bio[1]}{' '}
              <span aria-hidden="true">{site.bioEmoji[1]}</span>
            </p>
          </FadeUp>

          <div className="mt-10 flex justify-center gap-6 lg:hidden">
            <Polaroid src={p0.src} caption={p0.caption} className="w-40 -rotate-3" />
            <Polaroid src={p1.src} caption={p1.caption} className="w-40 rotate-3" />
          </div>

          <div className="mt-12 flex max-w-3xl flex-wrap items-center justify-center gap-3 sm:mt-14">
            {skills.map((s, i) => (
              <ScaleIn key={s.label} delay={(i % 4) * 0.07} className="flex items-center gap-3">
                <RaggedChip label={s.label} color={s.color} dark={s.dark} clip={CLIPS[i % CLIPS.length]} />
                <EmojiSquare emoji={s.emoji} color={s.color} clip={CLIPS[(i + 1) % CLIPS.length]} />
              </ScaleIn>
            ))}
          </div>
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
