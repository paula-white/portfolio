import { Link } from 'react-router-dom'

/* Announcement ticker, then a label-style header: links left, wordmark centred, contact right. */
const TICKER = ['Product designer · Sydney, Australia', 'Ten years in product', 'Four case studies, one side project', 'Résumé: free download']

export default function StoreHeader() {
  const run = [...TICKER, ...TICKER]
  return (
    <>
      <div className="sx-ticker" aria-label={TICKER.join('. ')}>
        <div className="sx-ticker-track" aria-hidden="true">
          {[0, 1].map((k) => <span key={k} className="sx-ticker-run">{run.map((t, i) => <span key={i}>{t}</span>)}</span>)}
        </div>
      </div>
      <header className="sx-header">
        <nav className="sx-nav sx-nav-left" aria-label="Shop">
          <Link to="/#work">The Work</Link>
          <Link to="/#skills">How I Work</Link>
          <Link to="/#about">About</Link>
        </nav>
        <Link to="/" className="sx-wordmark" aria-label="Paula White, home">PAULA WHITE.</Link>
        <nav className="sx-nav sx-nav-right" aria-label="Contact">
          <a href="/paula-white-resume.pdf">Résumé</a>
          <a href="mailto:paula-white@hotmail.com">Contact</a>
        </nav>
      </header>
    </>
  )
}
