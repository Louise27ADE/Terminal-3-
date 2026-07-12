import { useContent } from '../context/ContentContext.jsx'

export default function Hero() {
  const { content } = useContent()
  const { site, hero } = content

  return (
    <section id="accueil" className="hero">
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__blob hero__blob--1" />
        <span className="hero__blob hero__blob--2" />
        <span className="hero__grid" />
      </div>

      <div className="container hero__inner">
        <div className="hero__content reveal">
          <span className="hero__eyebrow">● {hero.eyebrow || site.tagline}</span>
          <h1 className="hero__title">
            {hero.titleLine1}<br />
            <span className="text-accent">{hero.titleHighlight}</span>
          </h1>
          <p className="hero__text">{hero.text}</p>
          <div className="hero__actions">
            <a href="#contact" className="btn btn--primary">{hero.ctaPrimary}</a>
            <a href="#services" className="btn btn--ghost">{hero.ctaSecondary}</a>
          </div>
          {hero.miniStats?.length > 0 && (
            <div className="hero__mini-stats">
              {hero.miniStats.map((s) => (
                <div key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="hero__visual reveal" aria-hidden="true">
          <div className="hero__card-img">
            <img
              src={hero.image}
              alt={`Équipe ${site.name} au travail`}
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
            <span className="hero__float-dot" /> {hero.floatBadge}
          </div>
        </div>
      </div>
    </section>
  )
}
