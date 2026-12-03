import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { Colour } from './Garments'

/*
 * A case study as a product page: images down the left, the details on the right.
 * "What I worked on" is the feature list; "The story" is the one moment that shows the thinking;
 * reviews are real customer feedback.
 */
type Product = {
  slug: string; name: string; when: string; sub: string; colour: Colour; colourName: string; print: ReactNode
  facts: [string, string][]
  story: ReactNode
  worked: string[]
  reviews: string[]
  images: { src: string; alt: string; kind?: 'phone' | 'cap' }[]
}

export const PRODUCTS: Record<string, Product> = {
  edapp: {
    slug: 'edapp', name: 'The EdApp Cap', when: '2017–22', sub: 'Helping learners find what to learn next', colour: 'charcoal', colourName: 'Washed denim, light blue embroidery',
    print: <g className="px"><text y="0" textAnchor="middle" className="px-mid">200K+</text><text y="34" textAnchor="middle" className="px-small">LEARNERS A MONTH</text></g>,
    facts: [
      ['Role', 'Senior product designer, sole mobile designer for five years'],
      ['Scale', '200K+ monthly learners in 90+ countries'],
      ['Team', 'Product manager, engineering lead'],
      ['Outcome', 'Acquired by SafetyCulture'],
    ],
    story: (
      <>
        <p><b>The problem.</b> Learners opened the app and couldn’t tell what to do next. The homescreen showed three courses at a time, with nothing to say what was in progress, up next or done, and admins were ordering 100+ courses by hand.</p>
        <p><b>What I did.</b> I mapped every way customers already ordered courses and worked with engineering on one rule that ranks them, so the right course rises to the top without admin effort.</p>
        <p><b>How we shipped it.</b> A front-end-only build behind a feature flag with 50+ accounts, six months of customer feedback until it worked for the 80%, then a staged roll-out.</p>
      </>
    ),
    worked: [
      'Learner homescreen overhaul, end to end',
      'Sign-up, log-in and branded registration',
      'Gamification: achievements and leaderboards',
      'Learning paths and course banners',
      'Brand, website and investor decks, through to acquisition',
    ],
    reviews: [
      'Love it, it’s much easier to identify mandatory training.',
      'Really nice to see what is due and coming soon. Love the transitions and carousel.',
      'It’s great. Logical and uncluttered. Good overview. I like the look and feel.',
    ],
    images: [
      { src: '/caps/edapp-front.webp', alt: 'The EdApp Cap, front', kind: 'cap' },
      { src: '/caps/edapp-side.webp', alt: 'The EdApp Cap, side', kind: 'cap' },
      { src: '/work/edapp/after.webp', alt: 'The new homescreen: in progress, up next and completed rows', kind: 'phone' },
      { src: '/work/edapp/before.webp', alt: 'The old homescreen: one long list, three courses at a time', kind: 'phone' },
      { src: '/work/edapp/screen-1.webp', alt: 'The new Training homescreen with paths and up next', kind: 'phone' },
      { src: '/work/edapp/screen-2.webp', alt: 'A path opened, with its lessons and a resume button', kind: 'phone' },
      { src: '/work/edapp/screen-3.webp', alt: 'In progress, up next and completed rows', kind: 'phone' },
      { src: '/work/edapp/screen-4.webp', alt: 'A lesson cover ready to start', kind: 'phone' },
    ],
  },
}

export function Panel({ title, children, open = false }: { title: string; children: ReactNode; open?: boolean }) {
  const [on, setOn] = useState(open)
  return (
    <div className={`pp-panel-x ${on ? 'is-on' : ''}`}>
      <button type="button" className="pp-panel-t" aria-expanded={on} onClick={() => setOn(!on)}>
        <span>{title}</span><span aria-hidden="true">{on ? '–' : '+'}</span>
      </button>
      {on && <div className="pp-panel-b">{children}</div>}
    </div>
  )
}

export default function ProductPage({ slug }: { slug: string }) {
  const p = PRODUCTS[slug]
  return (
    <div className="sx-pdp">
      <nav className="pdp-crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link><span>/</span><Link to="/#work">The Work</Link><span>/</span><span>{p.name}</span>
      </nav>
      <div className="pdp">
        <div className="pdp-gallery">
          {p.images.map((im) => (
            <figure key={im.src} className={`pdp-shot ${im.kind === 'phone' ? 'is-phone' : ''} ${im.kind === 'cap' ? 'pdp-shot-capwide' : ''}`}>
              <img src={im.src} alt={im.alt} loading="lazy" />
            </figure>
          ))}
        </div>

        <aside className="pdp-info">
          <h1 className="pdp-name">{p.name}</h1>
          <p className="pdp-price">{p.when}</p>
          <p className="pdp-sub">{p.sub}</p>

          <p className="pdp-label">Colour: {p.colourName}</p>
          <dl className="pdp-facts">
            {p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>

          <a className="pdp-cta" href={`mailto:paula-white@hotmail.com?subject=${encodeURIComponent(`About ${p.name.replace(/^The | Cap$/g, '')}`)}`}>Ask me about this project</a>
          <p className="pdp-note">Full walkthrough available on request.</p>

          <div className="pdp-panels">
            <Panel title="The story" open>{p.story}</Panel>
            <Panel title="What I worked on">
              <ul className="pdp-list">{p.worked.map((w) => <li key={w}>{w}</li>)}</ul>
            </Panel>
            <Panel title={`Reviews (${p.reviews.length})`}>
              <ul className="pdp-reviews">
                {p.reviews.map((r) => <li key={r}><q>{r}</q><span className="pdp-who">Customer, during testing</span></li>)}
              </ul>
            </Panel>
          </div>
        </aside>
      </div>
    </div>
  )
}
