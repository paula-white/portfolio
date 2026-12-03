import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { HATS } from './hats'
import { Panel } from './ProductPage'

/* A hat's product page, with everything a real store page has: price, colour, size, details, care, pairings. */
const SIZES = ['Startup', 'Scale-up', 'Enterprise']

export default function HatPage() {
  const { slug } = useParams()
  const i = HATS.findIndex((h) => h.slug === slug)
  const hat = HATS[i]
  const [size, setSize] = useState('Scale-up')
  if (!hat) return <div className="sx-pdp"><p className="pdp-crumbs"><Link to="/#skills">Back to Many Hats</Link></p></div>
  const shots = [hat.front, hat.side].filter(Boolean) as string[]
  const pair = HATS.find((h) => h.slug === hat.pairs)
  const mail = `mailto:paula-white@hotmail.com?subject=${encodeURIComponent(`${hat.name}, ${size} size`)}`
  return (
    <div className="sx-pdp">
      <nav className="pdp-crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link><span>/</span><Link to="/#skills">Many Hats</Link><span>/</span><span>{hat.name}</span>
      </nav>
      <div className="pdp">
        <div className="pdp-gallery pdp-gallery-hat">
          {shots.map((src, n) => (
            <figure key={src} className="pdp-shot pdp-shot-cap">
              <img src={src} alt={`${hat.name}, ${n === 0 ? 'front' : 'side'}`} />
            </figure>
          ))}
        </div>

        <aside className="pdp-info">
          <p className="pdp-no">No. 0{i + 1} · 001 Collection</p>
          <h1 className="pdp-name">{hat.name}</h1>
          <p className="pdp-price">Price on application</p>
          <p className="pdp-desc">{hat.line}</p>

          <p className="pdp-label">Colour: <span className="pdp-label-v">{hat.colourway}</span></p>
          <div className="pdp-swatches" aria-hidden="true">
            {HATS.map((h) => (
              <Link key={h.slug} to={`/hats/${h.slug}`} className={`pdp-swatch ${h.slug === hat.slug ? 'is-on' : ''}`} title={h.name}>
                <img src={h.front ?? h.side} alt="" />
              </Link>
            ))}
          </div>

          <p className="pdp-label">Size: <span className="pdp-label-v">One size fits all teams</span></p>
          <div className="pdp-sizes" role="radiogroup" aria-label="Team size">
            {SIZES.map((s) => (
              <button key={s} type="button" role="radio" aria-checked={size === s} className={`pdp-size ${size === s ? 'is-on' : ''}`} onClick={() => setSize(s)}>{s}</button>
            ))}
          </div>
          <p className="pdp-stock"><span aria-hidden="true">●</span> In stock, every size</p>

          <a className="pdp-cta" href={mail}>Add to your team</a>
          <Link className="pdp-cta pdp-cta-ghost" to="/#work">See it in the work</Link>

          <div className="pdp-panels">
            <Panel title="Product details" open>
              <ul className="pdp-list">{hat.details.map((d) => <li key={d}>{d}</li>)}</ul>
            </Panel>
            <Panel title="Worn on">
              <ul className="pdp-worn">
                {hat.wornOn.map(([name, to, line]) => (
                  <li key={name}><Link to={to} className="pdp-worn-t">{name} ↗</Link><span>{line}</span></li>
                ))}
              </ul>
            </Panel>
            <Panel title="Composition"><p>{hat.composition}</p></Panel>
            <Panel title="Care instructions"><p>{hat.care}</p></Panel>
            <Panel title="Delivery"><p>Based in Sydney. Works with teams anywhere, remote or in person.</p></Panel>
          </div>
        </aside>
      </div>

      {pair && (
        <section className="pdp-pair">
          <h2 className="pdp-more-t">Pairs well with</h2>
          <Link to={`/hats/${pair.slug}`} className="pdp-pair-card">
            <span className="pdp-pair-img"><img src={pair.front ?? pair.side} alt="" loading="lazy" /></span>
            <span className="pdp-pair-txt">
              <span className="pdp-no">No. 0{HATS.indexOf(pair) + 1}</span>
              <span className="pdp-pair-name">{pair.name}</span>
              <span className="pdp-pair-line">{pair.line}</span>
              <span className="sx-link sx-link-bare">Complete the look</span>
            </span>
          </Link>
        </section>
      )}

      <section className="pdp-more">
        <h2 className="pdp-more-t">The rest of the range</h2>
        <ul className="sx-grid">
          {HATS.filter((h) => h.slug !== hat.slug).map((h) => (
            <li key={h.slug}>
              <Link to={`/hats/${h.slug}`} className="sx-card">
                <span className={`sx-tile ${h.front && h.side ? 'has-side' : ''}`}>
                  <span className="sx-shot">
                    <img className="sx-photo sx-photo-front" src={h.front ?? h.side} alt={`${h.name}, front`} loading="lazy" />
                    {h.front && h.side && <img className="sx-photo sx-photo-side" src={h.side} alt="" loading="lazy" />}
                  </span>
                </span>
                <span className="sx-meta"><span className="sx-name">{h.name}</span><span className="sx-price">No. 0{HATS.indexOf(h) + 1}</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
