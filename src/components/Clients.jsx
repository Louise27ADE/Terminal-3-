import { clients } from '../data/content.js'

export default function Clients() {
  return (
    <section className="clients">
      <div className="container">
        <p className="clients__label">Ils nous font confiance</p>
        <div className="clients__row">
          {clients.map((c) => (
            <span key={c} className="clients__logo">{c}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
