import { site, values } from '../data/content.js'
import Icon from './Icon.jsx'

export default function About() {
  return (
    <section id="apropos" className="section section--alt">
      <div className="container about__inner">
        <div className="about__media reveal">
          <img src="https://images.unsplash.com/photo-1573164574511-73c773193279?auto=format&fit=crop&w=760&h=700&q=75" alt="L’équipe TERMINAL 3" loading="lazy" />
          <div className="about__media-badge">
            <strong>5+</strong>
            <span>années<br />d’expérience</span>
          </div>
        </div>

        <div className="about__text reveal">
          <span className="section__eyebrow">Qui sommes-nous</span>
          <h2 className="section__title">Votre partenaire digital de confiance</h2>
          <p>
            {site.name} est une structure spécialisée dans la communication digitale,
            le développement web &amp; mobile, le design et la formation. Nous réunissons
            une équipe jeune et talentueuse, animée par une seule ambition : donner vie
            à vos projets avec exigence et créativité.
          </p>
          <p>
            Notre approche est résolument novatrice : nous prenons le temps de comprendre
            vos besoins pour vous proposer des solutions sur-mesure, et nous nous engageons
            à vos côtés à chaque étape, de la première idée jusqu’à la mise en ligne.
          </p>
        </div>
      </div>

      <div className="container about__values-grid">
        {values.map((v) => (
          <div key={v.title} className="card value-card reveal">
            <div className="value-card__icon">
              <Icon name={v.icon} />
            </div>
            <h3 className="value-card__title">{v.title}</h3>
            <p className="value-card__text">{v.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
