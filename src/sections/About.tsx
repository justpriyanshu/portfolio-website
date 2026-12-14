import { education, site, skills, stack } from '../content'
import { DropIn, FadeUp, ScaleIn } from '../motion'
import { CLIPS, CornerTape, DoodleBox, EmojiSquare, Polaroid, RaggedChip, Row } from '../components/atoms'
import { Wave } from '../components/icons'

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

        <div className="mt-20 grid gap-14 text-left lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <FadeUp>
            <p className="ca-hand text-3xl text-[var(--ca-ink)] sm:text-4xl">my toolbox</p>
            <div className="relative mt-6 -rotate-1 bg-[var(--ca-yellow-soft)] p-6 pt-8 shadow-[2px_6px_18px_rgba(17,18,18,0.18)]">
              <CornerTape left="bg-[var(--ca-cyan)]/70" right="bg-[var(--ca-pink-soft)]/70" />
              <ul className="flex flex-wrap gap-2">
                {stack.map((t) => (
                  <li
                    key={t}
                    className="ca-mono bg-white px-3 pb-1.5 pt-2 text-sm font-bold uppercase tracking-wide text-[var(--ca-ink)] [clip-path:polygon(0_28%,12%_0,100%_0,100%_100%,0_100%)]"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>

          <div>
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
      </div>
    </section>
  )
}
