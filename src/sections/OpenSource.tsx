import { orgs } from '../content'
import { LetterReveal } from '../motion'
import { FolderCard } from '../components/FolderCard'
import { SiteShot } from '../components/SiteShot'
import { Scribble } from '../components/icons'

const GITHUB = 'https://github.com'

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
              <SiteShot shot={o.shot} label={new URL(o.site).host} href={o.site} logo={o.logo} />
            </FolderCard>
        ))}
      </div>
    </section>
  )
}
