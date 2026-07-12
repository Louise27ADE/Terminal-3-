import { useContent } from '../context/ContentContext.jsx'
import Logo from './Logo.jsx'

export default function Footer() {
  const { content } = useContent()
  const { site, navLinks } = content
  const links = navLinks.filter((l) => l.enabled !== false)

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#accueil" className="footer__logo-link">
            <Logo variant="footer" />
          </a>
          <p className="footer__desc">{site.footerDesc}</p>
        </div>

        <div className="footer__col">
          <h4>Navigation</h4>
          <ul>
            {links.map((l) => (
              <li key={l.href}><a href={l.href}>{l.label}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>Contact</h4>
          <ul>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></li>
            <li>{site.address}</li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Suivez-nous</h4>
          <div className="footer__social">
            {site.social.facebook !== '#' && (
              <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">FB</a>
            )}
            {site.social.instagram !== '#' && (
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">IG</a>
            )}
            {site.social.linkedin !== '#' && (
              <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">IN</a>
            )}
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          © {new Date().getFullYear()} {site.name}. Tous droits réservés.
        </div>
      </div>
    </footer>
  )
}
