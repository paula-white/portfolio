import { Link, useParams } from 'react-router-dom'
import { HATS } from './hats'

/* A hat's product page: front and side shots, the description, and the rest of the range. */
export default function HatPage() {
  const { slug } = useParams()
  const i = HATS.findIndex((h) => h.slug === slug)
  const hat = HATS[i]
  if (!hat) return <div className="sx-pdp"><p className="pdp-crumbs"><Link to="/#skills">Back to Many Hats</Link></p></div>
  const shots = [hat.front, hat.side].filter(Boolean) as string[]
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
          <p className="pdp-no">No. 0{i + 1}</p>
          <h1 className="pdp-name">{hat.name}</h1>
          <p className="pdp-desc">{hat.line}</p>
          <Link className="pdp-cta" to="/#work">See it in the work</Link>
          <a className="pdp-cta pdp-cta-ghost" href={`mailto:paula-white@hotmail.com?subject=${encodeURIComponent(hat.name)}`}>Ask me about it</a>
        </aside>
      </div>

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
