import { process } from '../data/content.js'

export default function Process() {
  return (
    <section className="section">
      <div className="container">
        <div className="section__head reveal">
          <span className="section__eyebrow">Notre approche</span>
          <h2 className="section__title">Une méthode simple &amp; efficace</h2>
          <p className="section__subtitle">
            De la première idée à la mise en ligne, nous vous accompagnons à chaque étape.
          </p>
        </div>

        <div className="process__grid">
          {process.map((p) => (
            <div key={p.step} className="process__item reveal">
              <span className="process__step">{p.step}</span>
              <h3 className="process__title">{p.title}</h3>
              <p className="process__text">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
