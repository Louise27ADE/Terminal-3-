import { services } from '../data/content.js'
import Icon from './Icon.jsx'

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section__head reveal">
          <span className="section__eyebrow">Nos services</span>
          <h2 className="section__title">Ce que nous faisons</h2>
          <p className="section__subtitle">
            Une équipe polyvalente pour couvrir tous vos besoins numériques.
          </p>
        </div>

        <div className="services__grid">
          {services.map((s) => (
            <article key={s.title} className="card service reveal">
              <div className="service__icon">
                <Icon name={s.icon} />
              </div>
              <h3 className="service__title">{s.title}</h3>
              <p className="service__text">{s.text}</p>
              <a href="#contact" className="service__link">En savoir plus →</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
