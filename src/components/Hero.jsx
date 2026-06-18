import { site } from '../data/content.js'

export default function Hero() {
  return (
    <section id="accueil" className="hero">
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__blob hero__blob--1" />
        <span className="hero__blob hero__blob--2" />
        <span className="hero__grid" />
      </div>

      <div className="container hero__inner">
        <div className="hero__content reveal">
          <span className="hero__eyebrow">● {site.tagline}</span>
          <h1 className="hero__title">
            Nous construisons vos<br />
            <span className="text-accent">solutions digitales</span>
          </h1>
          <p className="hero__text">
            {site.name} est votre partenaire digital.<br />
            Du développement web &amp; mobile au design, à la formation et au community
            management, nous réunissons les talents pour donner vie à vos idées.
          </p>
          <div className="hero__actions">
            <a href="#contact" className="btn btn--primary">Démarrer un projet →</a>
            <a href="#services" className="btn btn--ghost">Nos services</a>
          </div>
          <div className="hero__mini-stats">
            <div><strong>5+</strong><span>Ans d’expérience</span></div>
            <div><strong>20+</strong><span>Projets</span></div>
            <div><strong>100%</strong><span>Passion</span></div>
          </div>
        </div>

        <div className="hero__visual reveal" aria-hidden="true">
          <div className="hero__card-img">
            <img
              src="https://images.unsplash.com/photo-1655720357872-ce227e4164ba?auto=format&fit=crop&w=760&h=540&q=75"
              alt="Équipe TERMINAL 3 au travail"
              loading="eager"
            />
            <div className="hero__card-bar">
              <span /><span /><span />
            </div>
          </div>

          <div className="hero__float hero__float--code">
            <pre>{`$ npm run launch
✓ déployé`}</pre>
          </div>
          <div className="hero__float hero__float--badge">
            <span className="hero__float-dot" /> En ligne 24/7
          </div>
        </div>
      </div>
    </section>
  )
}
