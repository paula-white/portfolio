import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { Colour } from './Garments'
import { HATS as SKILLS } from './hats'

/*
 * The portfolio as a store, in black and white.
 * Case studies are tees, each printed with the project; skills are caps, each stitched with the skill.
 */
const WORK: { to: string; name: string; sub: string; when: string; colour: Colour; print: ReactNode; front?: string; side?: string }[] = [
  {
    to: '/work/deputy', name: 'Deputy Tee', sub: 'Company-wide pricing change', when: '2024–Present', colour: 'black',
    print: <g className="px"><text y="0" textAnchor="middle" className="px-big">5→3</text><text y="34" textAnchor="middle" className="px-small">PLANS</text></g>,
  },
  {
    to: '/work/sc-training', name: 'SC Training Tee', sub: 'Two products became one', when: '2022–24', colour: 'white',
    print: <g className="px"><text y="0" textAnchor="middle" className="px-big">2→1</text><text y="34" textAnchor="middle" className="px-small">PLATFORMS</text></g>,
  },
  {
    to: '/work/edapp', name: 'EdApp Tee', front: '/caps/edapp-front.webp', side: '/caps/edapp-side.webp', sub: 'Helping learners find what to learn next', when: '2017–22', colour: 'charcoal',
    print: <g className="px"><text y="0" textAnchor="middle" className="px-mid">200K+</text><text y="34" textAnchor="middle" className="px-small">LEARNERS A MONTH</text></g>,
  },
  {
    to: '/work/digital-resonance', name: 'Digital Resonance Tee', sub: 'Side project · a calm guide after a death', when: '2025–Present', colour: 'ecru',
    print: <g className="px"><path d="M0 22 C -60 -14, -44 -62, 0 -34 C 44 -62, 60 -14, 0 22 Z" className="px-line" /><text y="54" textAnchor="middle" className="px-small">DIGITAL RESONANCE</text></g>,
  },
]

// Campaign hero. Compare options with ?hero=chrome, ?hero=main, ?hero=two, ?hero=three or ?hero=stack
const HEROES: Record<string, { src: string; alt: string; pos?: string; dark?: boolean; fade?: boolean }> = {
  tiled: { src: '/campaign/hero-tiled-red-tall.webp', pos: '70% 86%', alt: 'The Research and Design caps stacked on a red tiled ledge against a deep red wall' },
  chrome: { src: '/campaign/hero-tiled-chrome.webp', pos: '70% 80%', dark: true, alt: 'The Research and Design caps stacked on a red tiled ledge against brushed chrome' },
  main: { src: '/campaign/hero-main.webp', alt: 'The Research and Design caps stacked on a chrome rack against a deep red wall' },
  three: { src: '/campaign/hero-three.webp', pos: '70% 30%', alt: 'The Research, Design and Build caps stacked on a steel shelf against deep red tiles' },
  two: { src: '/campaign/hero-two.webp', alt: 'The Research and Design caps stacked on a steel shelf against deep red tiles' },
  stack: { src: '/campaign/hero.webp', alt: 'All four caps stacked on a chrome rack against deep red tiles' },
}
const HERO = (() => {
  try { return HEROES[new URLSearchParams(window.location.search).get('hero') ?? ''] ?? HEROES.tiled } catch { return HEROES.tiled }
})()

export default function StoreHome() {
  return (
    <div className="sx-home">
      {/* Hero: two product shots, one line, one link */}
      {/* Campaign hero: a full-bleed shot, big type left, a quiet link right */}
      <section className={`sx-shoot ${HERO.dark ? 'is-dark-type' : ''} ${HERO.fade ? 'is-fade' : ''}`}>
        <img className="sx-shoot-img" src={HERO.src} alt={HERO.alt} style={HERO.pos ? { objectPosition: HERO.pos } : undefined} />
        <div className="sx-shoot-copy">
          <p className="sx-camp-kicker">Senior product designer</p>
          <h1 className="sx-camp-title">I wear<br />many hats.</h1>
          <p className="sx-camp-line">Design is my discipline. Not my boundary.</p>
          <p className="sx-camp-part">001 — A multidisciplinary collection</p>
          <a href="#skills" className="sx-link sx-link-bare sx-shoot-link">Shop the hats</a>
        </div>
      </section>

      <section id="skills" className="sx-collection">
        <header className="sx-coll-head">
          <h2 className="sx-coll-title">Many Hats <sup>({SKILLS.length})</sup></h2>
          <p className="sx-coll-note">A collection of complementary capabilities.</p>
        </header>
        <ul className="sx-grid">
          {SKILLS.map((s, i) => (
            <li key={s.name}>
              <Link to={`/hats/${s.slug}`} className="sx-card">
                <span className={`sx-tile ${s.front && s.side ? 'has-side' : ''}`}>
                  <span className="sx-shot">
                    {s.front || s.side ? (
                      <>
                        <img className="sx-photo sx-photo-front" src={s.front ?? s.side} alt={`${s.name}, front`} />
                        {s.front && s.side && <img className="sx-photo sx-photo-side" src={s.side} alt="" loading="lazy" />}
                      </>
                    ) : <Cap colour={s.colour} badge={s.badge} />}
                  </span>
                </span>
                <span className="sx-meta sx-meta-stack">
                  <span className="sx-name">{s.name}</span>
                  <span className="sx-price">Style 0{i + 1} / Collection 001</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Product placement: the Design cap up close, the whole range stacked */}
      <section className="sx-place">
        <Link to="/hats/design" className="sx-place-half sx-place-photo">
          <img src="/campaign/design-cap.webp" alt="The Design Cap resting on a tan leather chair beside a coffee" loading="lazy" style={{ objectPosition: '42% 50%' }} />
          <span className="sx-link sx-link-bare sx-place-label sx-place-label-top">The Design Cap</span>
        </Link>
        <a href="#skills" className="sx-place-half sx-place-photo" aria-label="The full range of hats">
          <img src="/campaign/all-caps.webp" alt="All four caps stacked on a chrome rack against deep red tiles" loading="lazy" />
          <span className="sx-link sx-link-bare sx-place-label sx-place-label-top">The full range</span>
        </a>
      </section>

      <section id="work" className="sx-collection">
        <header className="sx-coll-head">
          <h2 className="sx-coll-title">The Work <sup>({WORK.length})</sup></h2>
          <p className="sx-coll-note">Three case studies and a side project.</p>
        </header>
        {/* Each project gets its own cap; the rest are placeholders for now */}
        <ul className="sx-grid">
          {WORK.map((w) => {
            const name = `The ${w.name.replace(' Tee', '')} Cap`
            return (
              <li key={w.to}>
                {w.front ? (
                  <Link to={w.to} className="sx-card">
                    <span className={`sx-tile ${w.side ? 'has-side' : ''}`}>
                      <span className="sx-shot">
                        <img className="sx-photo sx-photo-front" src={w.front} alt={`${name}, front`} />
                        {w.side && <img className="sx-photo sx-photo-side" src={w.side} alt="" loading="lazy" />}
                      </span>
                    </span>
                    <span className="sx-meta sx-meta-stack">
                      <span className="sx-name">{name}</span>
                      <span className="sx-price">{w.when} / Collection 001</span>
                    </span>
                  </Link>
                ) : (
                  <div className="sx-card sx-card-blank" aria-label={`${name}, coming soon`}>
                    <span className="sx-tile"><span className="sx-soon">Coming soon</span></span>
                    <span className="sx-meta sx-meta-stack">
                      <span className="sx-name">{name}</span>
                      <span className="sx-price">{w.when} / Collection 001</span>
                    </span>
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      </section>

      <section id="about" className="sx-editorial">
        <p className="sx-ed-line">Naturally curious.<br />Intentionally simple.<br />Relentlessly hands-on.</p>
        <a href="/paula-white-resume.pdf" className="sx-link sx-link-light">Download the résumé</a>
      </section>
    </div>
  )
}
