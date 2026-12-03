import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

/* Announcement ticker, then the header: name and links on the left, résumé and contact on the right.
   On the homepage it sits transparent over the hero, then turns solid once you scroll. */
const TICKER = ['Customer obsessed. Commercially minded.', 'Premium craft. Practical thinking.', 'From discovery to production', 'Thinks big. Designs intentionally.', 'Made to make things better.']

export default function StoreHeader() {
  const run = [...TICKER, ...TICKER]
  const { pathname } = useLocation()
  const home = pathname === '/'
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  useEffect(() => setMenu(false), [pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const over = home && !scrolled && !menu
  return (
    <>
      <div className="sx-ticker" aria-label={TICKER.join('. ')}>
        <div className="sx-ticker-track" aria-hidden="true">
          {[0, 1].map((k) => <span key={k} className="sx-ticker-run">{run.map((t, i) => <span key={i}>{t}</span>)}</span>)}
        </div>
      </div>
      <header className={`sx-header ${home ? 'is-home' : ''} ${over ? 'is-over' : ''} ${menu ? 'is-menu' : ''}`}>
        <div className="sx-head-left">
          <Link to="/" className="sx-wordmark" aria-label="Paula White, home">PAULA WHITE.</Link>
          <nav className="sx-nav" id="sx-main-nav" aria-label="Main" onClick={() => setMenu(false)}>
            <Link to="/#skills">Many Hats</Link>
            <Link to="/#work">The Work</Link>
            <Link to="/#about">About</Link>
            <a className="sx-nav-mobile" href="/paula-white-resume.pdf">Résumé</a>
            <a className="sx-nav-mobile" href="mailto:paula-white@hotmail.com">Contact</a>
          </nav>
        </div>
        <nav className="sx-nav sx-nav-end" aria-label="Contact">
          <a href="/paula-white-resume.pdf">Résumé</a>
          <a href="mailto:paula-white@hotmail.com">Contact</a>
        </nav>
        <button type="button" className="sx-menu-btn" aria-expanded={menu} aria-controls="sx-main-nav" onClick={() => setMenu(!menu)}>{menu ? 'Close' : 'Menu'}</button>
      </header>
    </>
  )
}
