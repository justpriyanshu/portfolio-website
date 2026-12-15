import { projects } from '../content'
import { DropIn, LetterReveal } from '../motion'
import { FolderCard } from '../components/FolderCard'
import { Scribble } from '../components/icons'
import { SiteShot } from '../components/SiteShot'

export default function Work() {
  return (
    <section id="work" className="ca-grid scroll-mt-24 pb-24 pt-10 sm:pt-16">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-4 pb-16 text-center sm:pb-24">
        <div className="flex flex-col items-center text-[var(--ca-ink)]">
          <p className="ca-hand text-2xl sm:text-3xl">explore my work!</p>
          <Scribble className="mt-1 h-3 w-24" />
        </div>
        <span className="mt-6 block text-center">
          <LetterReveal text="FEATURED WORKS" className="ca-display max-w-[9ch] text-center text-6xl leading-[0.92] tracking-tight text-[var(--ca-ink)] sm:text-8xl lg:text-9xl" />
        </span>
        <DropIn rotate={-3} className="mt-8 max-w-md">
          <span className="ca-tape inline-block bg-[var(--ca-yellow-soft)] px-6 py-2.5 text-base font-medium leading-snug text-[var(--ca-ink)] shadow-sm [clip-path:polygon(1.5%_0,100%_8%,98.5%_100%,0_92%)]">
            Two builds each for software, data science and quant. Every number here is backed by the repo.
          </span>
        </DropIn>
      </div>
      <div className="flex flex-col gap-16 px-4 sm:px-8 lg:gap-[12vh] lg:px-20">
        {projects.map((p, i) => (
          <FolderCard
            key={p.title}
            i={i}
            n={projects.length}
            color={p.color}
            // Six tabs are tight on laptops, so "Project" drops to screen readers only there.
            tab={<><span className="lg:max-[1400px]:sr-only">Project </span>{String(i + 1).padStart(2, '0')}</>}
            meta={`${p.date} · ${p.track}`}
            title={p.title}
            blurb={p.blurb}
            links={[{ label: 'View project', href: p.repo }, ...(p.live ? [{ label: 'Live demo', href: p.live }] : [])]}
            tags={p.tags}
          >
            <SiteShot shot={p.shot} label={p.shot.label} href={p.live ?? p.repo} />
          </FolderCard>
        ))}
      </div>
    </section>
  )
}
