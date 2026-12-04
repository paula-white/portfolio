import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { Colour } from './Garments'
import { HATS } from './hats'
import { ISSUES, Cover } from './Issue'
import { useReveal } from './reveal'

/*
 * A project as a product page: an overview of what I worked on there over the years, not a single case study.
 * The basics at a glance, the hats I wore (linking to the skills), what I worked on, a few highlights,
 * and real customer feedback as reviews.
 */
type Product = {
  slug: string; name: string; when: string; sub: string; colour: Colour; colourName: string; print: ReactNode
  facts: [string, string][]
  hats: string[]
  worked: [string, string[]][]
  intro?: string
  highlights: string[]
  reviews: string[]
  reference?: { quote: string; name: string; role: string }
  images: { src: string; alt: string; kind?: 'phone' | 'cap' | 'wide' | 'photo' }[]
  links?: [string, string][]
  strip?: Cell[][]
}

/* A big strip of interface images under the product details. Each row is one or two cells:
   a photo that fills its cell, or phone screens set on grey or black. */
type Cell = { src: string; alt: string; ratio?: string }[] | { photo: string; alt: string; ratio?: string }


export const PRODUCTS: Record<string, Product> = {
  edapp: {
    slug: 'edapp', name: 'The EdApp Issue', when: 'Issue 01 / 2017–22', sub: 'Scaling a product, from startup to acquisition', colour: 'charcoal', colourName: 'Washed denim, light blue embroidery',
    print: <g className="px"><text y="0" textAnchor="middle" className="px-mid">200K+</text><text y="34" textAnchor="middle" className="px-small">LEARNERS A MONTH</text></g>,
    intro: 'I joined EdApp as its second designer, reporting directly to the founder and helping build his vision. Over five years I designed across the whole product, admin and learner, mobile and web, and the brand around it, as it grew to 200K+ monthly learners and was acquired by SafetyCulture.',
    facts: [
      ['Role', 'Designer No. 2, reporting directly to the founder'],
      ['Scope', 'Admin and learner experiences, mobile and web'],
      ['Scale', '200K+ monthly learners in 90+ countries'],
      ['Outcome', 'Acquired by SafetyCulture'],
      ['Used by', 'Coca-Cola, Gucci, Pernod Ricard, Merivale'],
    ],
    hats: ['research', 'design', 'build', 'ship'],
    worked: [
      ['Product', [
        'Admin and learner experiences, across mobile and web',
        'Onboarding, log-in and first-time experiences for every role',
        'New features from idea to launch: gamification, learning paths, course banners, Brain Boost and Rapid Refresh quizzes',
        'The learner homescreen overhaul',
        'The content library, designed end to end',
      ]],
      ['Brand and growth', [
        'The EdApp brand',
        'Designed and built edapp.com',
        'Investor decks, through to acquisition',
        'Customer pitches and sales decks',
        'Branding the library’s courses, with UNITAR and instructional designers',
        'Press images for the UNITAR partnership',
        'App Store and Google Play images',
      ]],
    ],
    highlights: [
      '200K+ monthly learners in 90+ countries',
      'Homescreen overhaul tested behind a feature flag with 50+ accounts, then rolled out in stages',
      'Helped take EdApp through to acquisition by SafetyCulture',
    ],
    reference: {
      quote: 'Collaborating with Paula is always a seamless experience. She takes her time to immerse herself in the product’s purpose, target audience, and requirements, designing solutions that not only meet but often exceed expectations. Paula consistently demonstrates a keen sense of empathy for end users, ensuring that every design decision is rooted in providing real value.',
      name: 'Matt Kot', role: 'Senior Software Engineering Manager, EdApp',
    },
    reviews: [],
    links: [['UNITAR × EdApp, on unitar.org', 'https://unitar.org/elearning-authors']],
    images: [
    ],
    strip: [
      [{ photo: '/work/edapp/unitar-phones.webp', alt: 'UNITAR courses on EdApp, a grid of phones showing lessons on the Sustainable Development Goals', ratio: '16 / 7' }],
      [
        [
          { src: '/work/edapp/before.webp', alt: 'The old homescreen: one long list, three courses at a time' },
          { src: '/work/edapp/after.webp', alt: 'The new homescreen: in progress, up next and completed rows' },
        ],
        { photo: '/work/edapp/unitar-addcourse.webp', alt: 'Two UNITAR courses in the EdApp library, ready to add' },
      ],
      [{ photo: '/work/edapp/unitar-educateall.webp', alt: 'Join us to #educateall, a global initiative of EdApp and UNITAR', ratio: '2 / 1' }],
      [
        [
          { src: '/work/edapp/screen-1.webp', alt: 'The new Training homescreen with paths and up next' },
          { src: '/work/edapp/screen-2.webp', alt: 'A path opened, with its lessons and a resume button' },
          { src: '/work/edapp/screen-4.webp', alt: 'A lesson cover ready to start' },
        ],
      ],
      [{ photo: '/work/edapp/unitar-courses.webp', alt: 'UNITAR’s Addressing Global Challenges courses in the EdApp library', ratio: '21 / 10' }],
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
  useReveal('.pdp-strip-cell, .pdp-shot-issue')
  return (
    <div className="sx-pdp">
      <nav className="pdp-crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link><span>/</span><Link to="/#work">The Work</Link><span>/</span><span>{p.name}</span>
      </nav>
      <div className="pdp">
        <div className="pdp-gallery">
          {ISSUES.find((x) => x.slug === p.slug)?.cover && (
            <figure className="pdp-shot pdp-shot-issue"><Cover issue={ISSUES.find((x) => x.slug === p.slug)!} /></figure>
          )}
          {p.images.map((im) => (
            <figure key={im.src} className={`pdp-shot ${im.kind === 'phone' ? 'is-phone' : ''} ${im.kind === 'cap' ? 'pdp-shot-capwide' : ''} ${im.kind === 'wide' ? 'pdp-shot-wide' : ''} ${im.kind === 'photo' ? 'pdp-shot-photo' : ''}`}>
              <img src={im.src} alt={im.alt} loading="lazy" />
            </figure>
          ))}
        </div>

        <aside className="pdp-info">
          <h1 className="pdp-name">{p.name}</h1>
          <p className="pdp-price">{p.when}</p>
          <p className="pdp-sub">{p.sub}</p>
          {p.intro && <p className="pdp-desc">{p.intro}</p>}

          <dl className="pdp-facts">
            {p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>

          <p className="pdp-label">Hats worn</p>
          <div className="pdp-hats">
            {p.hats.map((slug) => {
              const h = HATS.find((x) => x.slug === slug)
              return h ? (
                <Link key={slug} to={`/hats/${slug}`} className="pdp-hat" title={h.name}>
                  <img src={h.front ?? h.side} alt="" />
                  <span>{h.name.replace(/^The | Cap$/g, '')}</span>
                </Link>
              ) : null
            })}
          </div>

          <a className="pdp-cta" href={`mailto:paula-white@hotmail.com?subject=${encodeURIComponent(`About ${p.name.replace(/^The | Issue$/g, '')}`)}`}>Ask me about this project</a>
          <p className="pdp-note">The full story is made to order. Just ask.</p>

          <div className="pdp-panels">
            <Panel title="What I worked on" open>
              {p.worked.map(([group, items]) => (
                <div key={group} className="pdp-group">
                  <p className="pdp-group-t">{group}</p>
                  <ul className="pdp-list">{items.map((w) => <li key={w}>{w}</li>)}</ul>
                </div>
              ))}
              {p.links?.map(([label, href]) => (
                <p key={href} className="pdp-ext"><a href={href} target="_blank" rel="noreferrer">{label} ↗</a></p>
              ))}
            </Panel>
            <Panel title="Highlights">
              <ul className="pdp-list">{p.highlights.map((w) => <li key={w}>{w}</li>)}</ul>
            </Panel>
            <Panel title={`Reviews (${p.reviews.length + (p.reference ? 1 : 0)})`} open={!!p.reference}>
              <ul className="pdp-reviews">
                {p.reference && (
                  <li className="pdp-ref"><q>{p.reference.quote}</q><span className="pdp-who"><b>{p.reference.name}</b>, {p.reference.role}</span></li>
                )}
                {p.reviews.map((r) => <li key={r}><q>{r}</q><span className="pdp-who">Customer, during testing</span></li>)}
              </ul>
            </Panel>
          </div>
        </aside>
      </div>

      {p.strip && (
        <section className="pdp-strip" aria-label="Interfaces">
          {p.strip.map((row, r) => (
            <div key={r} className={`pdp-strip-row is-${row.length}`}>
              {row.map((cell, c) => Array.isArray(cell) ? (
                <figure key={c} className={`pdp-strip-cell is-phones ${r % 2 ? 'is-ink' : ''}`}>
                  {cell.map((im) => <img key={im.src} src={im.src} alt={im.alt} loading="lazy" />)}
                </figure>
              ) : (
                <figure key={c} className="pdp-strip-cell is-photo" style={cell.ratio ? { aspectRatio: cell.ratio } : undefined}>
                  <img src={cell.photo} alt={cell.alt} loading="lazy" />
                </figure>
              ))}
            </div>
          ))}
        </section>
      )}
    </div>
  )
}
