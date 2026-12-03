import { Link } from 'react-router-dom'

/* Service strip, then footer columns, like a label's site. */
export default function StoreFooter() {
  return (
    <footer className="sx-footer" id="contact">
      <ul className="sx-service">
        <li>Based in Sydney<br />Working with teams anywhere</li>
        <li>Ten years in product<br />Avoka, EdApp, SC Training, Deputy</li>
        <li>Résumé<br /><a href="/paula-white-resume.pdf">Free download</a></li>
      </ul>
      <div className="sx-cols">
        <div>
          <p className="sx-col-t">Contact</p>
          <a href="mailto:paula-white@hotmail.com">Email</a>
          <a href="https://www.linkedin.com/in/paula-white" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="/paula-white-resume.pdf">Résumé</a>
        </div>
        <div>
          <p className="sx-col-t">The Work</p>
          <Link to="/work/deputy">Deputy</Link>
          <Link to="/work/sc-training">SC Training</Link>
          <Link to="/work/edapp">EdApp</Link>
          <Link to="/work/digital-resonance">Digital Resonance</Link>
        </div>
        <div>
          <p className="sx-col-t">How I Work</p>
          <Link to="/#skills">Research</Link>
          <Link to="/#skills">Design</Link>
          <Link to="/#skills">Build</Link>
          <Link to="/#skills">Ship</Link>
        </div>
        <form className="sx-hello" action="mailto:paula-white@hotmail.com" method="get" encType="text/plain">
          <p className="sx-col-t">Say hello</p>
          <label className="sx-field">
            <span className="sx-sr">Subject</span>
            <input name="subject" placeholder="What are you working on?" />
            <button type="submit" aria-label="Send">→</button>
          </label>
          <p className="sx-small">Opens your email with your message ready to go.</p>
        </form>
      </div>
      <p className="sx-ack">I acknowledge the Traditional Custodians of the land where I live and work, and pay my respects to Elders past and present.</p>
      <p className="sx-copy">© Paula White {new Date().getFullYear()}</p>
    </footer>
  )
}
