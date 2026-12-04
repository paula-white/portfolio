import { Link } from 'react-router-dom'
import { HATS } from './hats'
import { PRODUCTS } from './ProductPage'

/*
 * The work as a magazine. Every issue shares one masthead and a black-and-white cover,
 * so each product's own branding only appears inside, on the spreads.
 */
export const MASTHEAD = 'Many Hats'

// EdApp customers during 2017–22 (from Paula). Australian Open left out: that was SC Training.
const USED_BY = ['Coca-Cola', 'Gucci', 'Pernod Ricard', 'Merivale']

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

export default function IssuePage({ slug }: { slug: string }) {
  const issue = ISSUES.find((x) => x.slug === slug)!
  const p = PRODUCTS[slug]
  const next = ISSUES.find((x) => x.slug === 'deputy')!
  return (
    <article className="mg">
      <nav className="pdp-crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link><span>/</span><Link to="/#work">The Journal</Link><span>/</span><span>Issue {issue.no}, {issue.name}</span>
      </nav>

      {/* Cover and contents */}
      <section className="mg-spread mg-open">
        <div className="mg-open-cover"><Cover issue={issue} big /></div>
        <div className="mg-open-text">
          <p className="mg-kicker">Issue {issue.no} — {issue.when}</p>
          <h1 className="mg-title">{p.sub}</h1>
          <p className="mg-standfirst">{p.intro}</p>
          <dl className="mg-facts">
            {p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <div className="mg-used">
            <p className="mg-label">Used by teams at</p>
            <p className="mg-used-names">{USED_BY.join(' · ')}</p>
          </div>
          <div className="mg-contents">
            <p className="mg-label">In this issue</p>
            <ol>
              <li><a href="#homescreen"><span>p. 02</span>The homescreen</a></li>
              <li><a href="#learner"><span>p. 04</span>The learner app</a></li>
              <li><a href="#unitar"><span>p. 06</span>EdApp × UNITAR</a></li>
              <li><a href="#notes"><span>p. 08</span>Notes and credits</a></li>
            </ol>
          </div>
        </div>
      </section>

      {/* Spread: before and after */}
      <section id="homescreen" className="mg-spread mg-ba">
        <header className="mg-head">
          <p className="mg-folio">02</p>
          <h2 className="mg-h">The homescreen</h2>
          <p className="mg-dek">From one long list, three courses at a time, to rows for in progress, up next and completed. Tested behind a feature flag with 50+ accounts, then rolled out in stages.</p>
        </header>
        <div className="mg-ba-pair">
          <figure><img src="/work/edapp/before.webp" alt="The old homescreen: one long list, three courses at a time" loading="lazy" /><figcaption>Before</figcaption></figure>
          <figure><img src="/work/edapp/after.webp" alt="The new homescreen: in progress, up next and completed rows" loading="lazy" /><figcaption>After</figcaption></figure>
        </div>
      </section>

      {/* Spread: the learner app, on black */}
      <section id="learner" className="mg-spread mg-dark">
        <header className="mg-head">
          <p className="mg-folio">04</p>
          <h2 className="mg-h">The learner app</h2>
          <p className="mg-dek">Paths, up next and a lesson ready to start.</p>
        </header>
        <div className="mg-phones">
          <img src="/work/edapp/screen-1.webp" alt="The Training homescreen with paths and up next" loading="lazy" />
          <img src="/work/edapp/screen-2.webp" alt="A path opened, with its lessons and a resume button" loading="lazy" />
          <img src="/work/edapp/screen-4.webp" alt="A lesson cover ready to start" loading="lazy" />
        </div>
      </section>

      {/* Feature: UNITAR */}
      <section id="unitar" className="mg-spread mg-feature">
        <figure className="mg-bleed"><img src="/work/edapp/unitar-phones.webp" alt="UNITAR courses on EdApp, a grid of phones showing lessons on the Sustainable Development Goals" loading="lazy" /></figure>
        <div className="mg-feature-grid">
          <header className="mg-head">
            <p className="mg-folio">06</p>
            <h2 className="mg-h">EdApp × UNITAR</h2>
            <p className="mg-dek">A content library, designed end to end, and courses branded with UNITAR and instructional designers. Plus the press images for the partnership.</p>
            {p.links?.map(([label, href]) => <a key={href} className="mg-ext" href={href} target="_blank" rel="noreferrer">{label} ↗</a>)}
          </header>
          <figure className="mg-tall"><img src="/work/edapp/unitar-addcourse.webp" alt="Two UNITAR courses in the EdApp library, ready to add" loading="lazy" /></figure>
        </div>
        <div className="mg-pair">
          <figure><img src="/work/edapp/unitar-educateall.webp" alt="Join us to #educateall, a global initiative of EdApp and UNITAR" loading="lazy" /></figure>
          <figure><img src="/work/edapp/unitar-courses.webp" alt="UNITAR’s Addressing Global Challenges courses in the EdApp library" loading="lazy" /></figure>
        </div>
      </section>

      {/* Pull quote */}
      {p.reference && (
        <section className="mg-spread mg-quote">
          <blockquote>
            <p>“{p.reference.quote}”</p>
            <footer><b>{p.reference.name}</b>, {p.reference.role}</footer>
          </blockquote>
        </section>
      )}

      {/* Notes and credits */}
      <section id="notes" className="mg-spread mg-notes">
        <header className="mg-head"><p className="mg-folio">08</p><h2 className="mg-h">Notes and credits</h2></header>
        <div className="mg-cols">
          {p.worked.map(([group, items]) => (
            <div key={group}>
              <p className="mg-label">{group}</p>
              <ul>{items.map((w) => <li key={w}>{w}</li>)}</ul>
            </div>
          ))}
          <div>
            <p className="mg-label">Hats worn</p>
            <div className="pdp-hats">
              {p.hats.map((s) => {
                const h = HATS.find((x) => x.slug === s)
                return h ? (
                  <Link key={s} to={`/hats/${s}`} className="pdp-hat" title={h.name}>
                    <img src={h.front ?? h.side} alt="" /><span>{h.name.replace(/^The | Cap$/g, '')}</span>
                  </Link>
                ) : null
              })}
            </div>
            <a className="pdp-cta" href={`mailto:paula-white@hotmail.com?subject=${encodeURIComponent(`About ${issue.name}`)}`}>Ask me about this project</a>
            <p className="pdp-note">The full story is made to order. Just ask.</p>
          </div>
        </div>
      </section>

      {/* Back page */}
      <section className="mg-spread mg-back">
        <p className="mg-label">Next issue</p>
        <div className="mg-back-cover"><Cover issue={next} /></div>
      </section>
    </article>
  )
}
