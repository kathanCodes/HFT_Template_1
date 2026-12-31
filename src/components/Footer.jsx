import { FIRM, NAV } from '../content'
import './Footer.css'

const COLUMNS = [
  { title: 'Technology', links: NAV.slice(0, 3) },
  { title: 'Company', links: NAV.slice(3) },
]

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-content">
        <div className="footer-brand">
          <p className="footer-logo">{FIRM.name}</p>
          <p className="footer-tagline">{FIRM.tagline}</p>
        </div>

        <div className="footer-links">
          {COLUMNS.map((col) => (
            <nav className="link-column" key={col.title} aria-label={col.title}>
              <h2>{col.title}</h2>
              {col.links.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-divider"></div>
        <p className="footer-notice">{FIRM.notice}</p>
        <p>
          &copy; {new Date().getFullYear()} {FIRM.legalName} (fictional). Template by{' '}
          <a href="https://github.com/kathanCodes">Kathan Zula</a>.
        </p>

        <div className="footer-trails" aria-hidden="true">
          <div className="trail t-1"></div>
          <div className="trail t-2"></div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
