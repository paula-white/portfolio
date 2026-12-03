import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Cap, Tee, type Colour } from './Garments'

/*
 * The portfolio as a store, in black and white.
 * Case studies are tees, each printed with the project; skills are caps, each stitched with the skill.
 */
const WORK: { to: string; name: string; sub: string; when: string; colour: Colour; print: ReactNode }[] = [
  {
    to: '/work/deputy', name: 'Deputy Tee', sub: 'Company-wide pricing change', when: '2024–', colour: 'black',
    print: <g className="px"><text y="0" textAnchor="middle" className="px-big">5→3</text><text y="34" textAnchor="middle" className="px-small">PLANS</text></g>,
  },
  {
    to: '/work/sc-training', name: 'SC Training Tee', sub: 'Two products became one', when: '2022–24', colour: 'white',
    print: <g className="px"><text y="0" textAnchor="middle" className="px-big">2→1</text><text y="34" textAnchor="middle" className="px-small">PLATFORMS</text></g>,
  },
  {
    to: '/work/edapp', name: 'EdApp Tee', sub: 'Helping learners find what to learn next', when: '2017–22', colour: 'charcoal',
    print: <g className="px"><text y="0" textAnchor="middle" className="px-mid">200K+</text><text y="34" textAnchor="middle" className="px-small">LEARNERS A MONTH</text></g>,
  },
  {
    to: '/work/digital-resonance', name: 'Digital Resonance Tee', sub: 'Side project · a calm guide after a death', when: '2025–', colour: 'ecru',
    print: <g className="px"><path d="M0 22 C -60 -14, -44 -62, 0 -34 C 44 -62, 60 -14, 0 22 Z" className="px-line" /><text y="54" textAnchor="middle" className="px-small">DIGITAL RESONANCE</text></g>,
  },
]

const SKILLS: { name: string; line: string; colour: Colour; badge: ReactNode; front?: string; side?: string }[] = [
  {
    name: 'Research Cap', colour: 'black', front: '/caps/research-front.webp', side: '/caps/research-side.webp',
    line: 'Designed to get to the root of the problem, not dress up the symptoms. Uncovers what people need, what’s worth solving and where the real value lies.',
    badge: <g><circle cx="-7" cy="-5" r="21" className="em-ring" /><path d="M8 10 L 26 28" className="em-line" /></g>,
  },
  {
    name: 'Design Cap', colour: 'white', front: '/caps/design-front.webp', side: '/caps/design-side.webp',
    line: 'Crafted with an eye for detail and an appreciation for aesthetics. Balances form and function without compromising on quality. Good-looking by design, intuitive by nature.',
    badge: <text x="0" y="18" textAnchor="middle" className="em-type">Aa</text>,
  },
  {
    name: 'Build Cap', colour: 'charcoal', front: '/caps/build-front.webp', side: '/caps/build-side.webp',
    line: 'Made for more than handing over Figma files. From rapid prototyping to pushing production code, turns ideas into working products.',
    badge: <g><rect x="-30" y="2" width="28" height="21" rx="3" className="em-fill" /><rect x="2" y="2" width="28" height="21" rx="3" className="em-fill" /><rect x="-14" y="-23" width="28" height="21" rx="3" className="em-fill" /></g>,
  },
  {
    name: 'Ship Cap', colour: 'ecru', front: '/caps/ship-front.webp', side: '/caps/ship-side.webp',
    line: 'Built for momentum. Gets products into people’s hands, measures what matters and makes informed improvements. Because shipped doesn’t mean finished.',
    badge: <g><circle r="26" className="em-ring" /><path d="M-10 10 L 10 -10 M-3 -10 H 10 V 3" className="em-line" /></g>,
  },
]

export default function StoreHome() {
  return (
    <div className="sx-home">
      {/* Hero: two product shots, one line, one link */}
      <section className="sx-hero">
        <div className="sx-hero-half"><Tee colour="black" print={WORK[0].print} /></div>
        <div className="sx-hero-half sx-hero-mid"><img className="sx-hero-photo" src="/caps/design-front.webp" alt="" /></div>
        <div className="sx-hero-copy">
          <h1 className="sx-hero-title">I wear many hats.</h1>
          <span className="sx-hero-links">
            <a href="#skills" className="sx-link">Shop the hats</a>
            <a href="#work" className="sx-link">Shop the work</a>
          </span>
        </div>
      </section>

      <section id="skills" className="sx-collection">
        <header className="sx-coll-head">
          <h2 className="sx-coll-title">Many Hats <sup>({SKILLS.length})</sup></h2>
          <p className="sx-coll-note">Research, design, build, ship.</p>
        </header>
        <ul className="sx-grid">
          {SKILLS.map((s, i) => (
            <li key={s.name}>
              <div className="sx-card sx-card-hat">
                <span className={`sx-tile ${s.front && s.side ? 'has-side' : ''}`}>
                  <span className="sx-shot">
                    {s.front || s.side ? (
                      <>
                        <img className="sx-photo sx-photo-front" src={s.front ?? s.side} alt={`${s.name}, front`} />
                        {s.front && s.side && <img className="sx-photo sx-photo-side" src={s.side} alt="" loading="lazy" />}
                      </>
                    ) : <Cap colour={s.colour} badge={s.badge} />}
                  </span>
                  <span className="sx-quick">{s.line}</span>
                </span>
                <span className="sx-meta">
                  <span className="sx-name">{s.name}</span>
                  <span className="sx-price">No. 0{i + 1}</span>
                </span>
                <span className="sx-sub sx-hat-line">{s.line}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="work" className="sx-collection">
        <header className="sx-coll-head">
          <h2 className="sx-coll-title">The Work <sup>({WORK.length})</sup></h2>
          <p className="sx-coll-note">Three case studies and a side project.</p>
        </header>
        <ul className="sx-grid">
          {WORK.map((w) => (
            <li key={w.to}>
              <Link to={w.to} className="sx-card">
                <span className="sx-tile">
                  <Tee colour={w.colour} print={w.print} />
                  <span className="sx-plus" aria-hidden="true">+</span>
                </span>
                <span className="sx-meta">
                  <span className="sx-name">{w.name}</span>
                  <span className="sx-price">{w.when}</span>
                </span>
                <span className="sx-sub">{w.sub}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="about" className="sx-editorial">
        <p className="sx-ed-line">Naturally curious.<br />Intentionally simple.<br />Relentlessly hands-on.</p>
        <a href="/paula-white-resume.pdf" className="sx-link sx-link-light">Download the résumé</a>
      </section>
    </div>
  )
}
