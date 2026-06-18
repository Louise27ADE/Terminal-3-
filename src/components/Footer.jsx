import { site, navLinks } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#accueil" className="navbar__logo">
            <span className="navbar__logo-mark">T3</span>
            <span className="navbar__logo-text">{site.name}</span>
          </a>
          <p className="footer__desc">
            Votre partenaire digital : web, mobile, design,
            formation & communication.
          </p>
        </div>

        <div className="footer__col">
          <h4>Navigation</h4>
          <ul>
            {navLinks.map((l) => (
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
