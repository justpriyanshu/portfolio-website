import { orgs, type Org } from '../content'
import { LetterReveal } from '../motion'
import { ExtLink } from '../components/atoms'
import { FolderCard } from '../components/FolderCard'
import { ArrowIcon, Scribble } from '../components/icons'

const GITHUB = 'https://github.com'

/** The project's own site or app, in a small browser-style frame that links to it. */
function SiteShot({ org }: { org: Org }) {
  const host = new URL(org.site).host
  return (
    <ExtLink
      href={org.site}
      aria-label={`Visit ${host}`}
      className="group/shot absolute inset-0 flex flex-col focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-[var(--ca-blue)]"
    >
      <span className="flex shrink-0 items-center gap-2.5 border-b-2 border-[var(--ca-ink)] bg-white px-4 py-2.5">
        <img src={org.logo} alt="" loading="lazy" className="h-6 w-6 shrink-0 rounded object-cover" />
        <span className="ca-mono min-w-0 truncate text-xs font-bold tracking-wide text-[var(--ca-ink)] underline-offset-4 group-hover/shot:underline sm:text-sm">{host}</span>
        <ArrowIcon className="ml-auto h-4 w-4 shrink-0" />
      </span>
      <span className="relative min-h-0 flex-1 overflow-hidden">
        <img
          src={org.shot.src}
          alt={org.shot.alt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-left-top transition-transform duration-500 ease-out group-hover/shot:scale-[1.03] motion-reduce:transition-none"
        />
        {org.shot.credit && (
          <span className="absolute bottom-0 right-0 bg-white/90 px-1.5 py-0.5 text-[11px] text-[var(--ca-ink)]">{org.shot.credit}</span>
        )}
      </span>
    </ExtLink>
  )
}

export default function OpenSource() {
  return (
    <section id="opensource" className="ca-grid scroll-mt-24 pb-24 pt-10 sm:pt-16">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-4 pb-16 text-center sm:pb-24">
        <div className="flex flex-col items-center text-[var(--ca-ink)]">
          <p className="ca-hand text-2xl sm:text-3xl">contributed to</p>
          <Scribble className="mt-1 h-3 w-24" />
        </div>
        <span className="mt-6 block text-center">
          <LetterReveal text="OPEN SOURCE" className="ca-display max-w-[9ch] text-center text-6xl leading-[0.92] tracking-tight text-[var(--ca-ink)] sm:text-8xl lg:text-9xl" />
        </span>
      </div>
      <div className="flex flex-col gap-16 px-4 sm:px-8 lg:gap-[12vh] lg:px-20">
        {orgs.map((o, i) => (
            <FolderCard
              key={o.repo}
              i={i}
              n={orgs.length}
              color={o.color}
              tab={`Repo ${String(i + 1).padStart(2, '0')}`}
              meta="Contributor"
              title={o.name}
              blurb={o.blurb}
              links={[
                { label: 'View my PRs', href: `${GITHUB}/${o.repo}/pulls?q=author%3Ajustpriyanshu` },
                { label: 'Repository', href: `${GITHUB}/${o.repo}` },
              ]}
              tags={o.tags}
            >
              <SiteShot org={o} />
            </FolderCard>
        ))}
      </div>
    </section>
  )
}
