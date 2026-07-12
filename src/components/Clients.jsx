import { useContent } from '../context/ContentContext.jsx'

export default function Clients() {
  const { content } = useContent()
  const { clients, sections } = content
  const label = sections.clients?.label || 'Ils nous font confiance'

  return (
    <section className="clients">
      <div className="container">
        <p className="clients__label reveal">{label}</p>
        <div className="clients__row">
          {clients.map((name) => (
            <span key={name} className="clients__logo reveal">{name}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
