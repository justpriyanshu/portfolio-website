import { orgs, prs, type Org, type PR } from '../content'
import { DropIn, LetterReveal } from '../motion'
import { ExtLink } from '../components/atoms'
import { FolderCard } from '../components/FolderCard'
import { Scribble } from '../components/icons'

const GITHUB = 'https://github.com'

function PullRequests({ org, list }: { org: Org; list: PR[] }) {
  return (
    <div className="flex h-full w-full flex-col p-4 tall:sm:p-6">
      <p className="ca-mono flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-[var(--ca-ink)]/75">
        <img src={org.logo} alt="" loading="lazy" className="h-8 w-8 shrink-0 rounded-md bg-white object-cover" />
        <span className="min-w-0 break-words">{org.repo}</span>
      </p>
      <ul className="flex flex-1 flex-col justify-center pt-2">
        {list.map((p) => (
          <li key={p.number} className="border-b border-[var(--ca-ink)]/15 last:border-b-0">
            <ExtLink href={p.url} className="group/pr flex items-start justify-between gap-3 py-1.5 focus-visible:outline-2 focus-visible:outline-[var(--ca-blue)] max-lg:py-3 tall:py-3">
              <span className="min-w-0 text-sm font-semibold leading-snug text-[var(--ca-ink)] underline-offset-4 group-hover/pr:underline xl:tall:text-base">{p.title}</span>
              <span className="ca-mono flex shrink-0 flex-col items-end gap-1 text-xs leading-none text-[var(--ca-ink)]/75">
                <span className={`px-2 py-1 text-[11px] font-bold uppercase tracking-wider ${p.status === 'merged' ? 'bg-[var(--ca-mint)] text-[var(--ca-ink)]' : 'bg-[var(--ca-blue)] text-white'}`}>
                  {p.status === 'merged' ? 'merged' : 'in review'}
                </span>
                #{p.number}
              </span>
            </ExtLink>
          </li>
        ))}
      </ul>
    </div>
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
        <DropIn rotate={-3} className="mt-8 max-w-md">
          <span className="ca-tape inline-block bg-[var(--ca-yellow-soft)] px-6 py-2.5 text-base font-medium leading-snug text-[var(--ca-ink)] shadow-sm [clip-path:polygon(1.5%_0,100%_8%,98.5%_100%,0_92%)]">
            Mostly maps. {prs.filter((p) => p.status === 'merged').length} pull requests merged across {orgs.length} projects.
          </span>
        </DropIn>
      </div>
      <div className="flex flex-col gap-16 px-4 sm:px-8 lg:gap-[12vh] lg:px-20">
        {orgs.map((o, i) => {
          const list = prs.filter((p) => p.repo === o.repo)
          return (
            <FolderCard
              key={o.repo}
              i={i}
              n={orgs.length}
              color={o.color}
              tab={`Repo ${String(i + 1).padStart(2, '0')}`}
              meta={`${list.length} pull request${list.length === 1 ? '' : 's'}`}
              title={o.name}
              blurb={o.blurb}
              links={[
                { label: 'View my PRs', href: `${GITHUB}/${o.repo}/pulls?q=author%3Ajustpriyanshu` },
                { label: 'Repository', href: `${GITHUB}/${o.repo}` },
              ]}
              tags={o.tags}
            >
              <PullRequests org={o} list={list} />
            </FolderCard>
          )
        })}
      </div>
    </section>
  )
}
