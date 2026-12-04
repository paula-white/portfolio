



/*
 * The work as a magazine. Every issue shares one masthead and a black-and-white cover,
 * so each product's own branding only appears inside, on the spreads.
 */
export const MASTHEAD = 'Many Hats'
export type Issue = {
  slug: string; no: string; name: string; when: string
  cover?: string; coverPos?: string
  coverLine: string; coverSub: string[]
}

export const ISSUES: Issue[] = [
  { slug: 'deputy', no: '03', name: 'Deputy', when: '2024–Present', coverLine: 'Deputy', coverSub: [] },
  { slug: 'sc-training', no: '02', name: 'SafetyCulture Training', when: '2022–24', coverLine: 'SC Training', coverSub: [] },
  {
    slug: 'edapp', no: '01', name: 'EdApp', when: '2017–22', cover: '/work/edapp/unitar-phones.webp', coverPos: '40% 50%',
    coverLine: 'EdApp', coverSub: ['From startup to acquisition', 'Designer No. 2', '200K+ learners a month', 'The UNITAR partnership'],
  },
  { slug: 'digital-resonance', no: '04', name: 'Digital Resonance', when: '2025–Present', coverLine: 'Digital Resonance', coverSub: [] },
]

export function Cover({ issue, big = false }: { issue: Issue; big?: boolean }) {
  return (
    <span className={`mg-cover ${big ? 'is-big' : ''} ${issue.cover ? '' : 'is-blank'}`}>
      {issue.cover && (
        <>
          <img className="mg-cover-img" src={issue.cover} alt="" style={{ objectPosition: issue.coverPos }} />
          <img className="mg-cover-img mg-cover-colour" src={issue.cover} alt="" style={{ objectPosition: issue.coverPos }} aria-hidden="true" />
        </>
      )}
      <span className="mg-cover-top">
        <span className="mg-cover-meta"><span>Issue {issue.no}</span><span>{issue.when}</span></span>
        <span className="mg-mast">{MASTHEAD}</span>
      </span>
      <span className="mg-cover-bottom">
        {issue.cover ? (
          <>
            <span className="mg-cover-line">{issue.coverLine}</span>
            <span className="mg-cover-subs">{issue.coverSub.map((s) => <span key={s}>{s}</span>)}</span>
          </>
        ) : <span className="mg-cover-soon">Coming soon</span>}
      </span>
    </span>
  )
}
