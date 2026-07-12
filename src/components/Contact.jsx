import { useState } from 'react'
import { useContent } from '../context/ContentContext.jsx'
import { api } from '../api/client.js'

export default function Contact() {
  const { content } = useContent()
  const { site, sections } = content
  const meta = sections.contact || {}
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (loading) return
    setLoading(true)
    setError(null)

    const form = e.target
    const data = {
      name: form.name.value,
      email: form.email.value,
      phone: form.phone?.value || '',
      subject: form.subject.value,
      message: form.message.value,
      type: form.type?.value || 'contact',
    }

    try {
      const result = await api.submitContact(data)
      if (!result?.id || result.id < 1) {
        throw new Error('Envoi non confirmé. Vérifiez que le serveur backend est démarré.')
      }
      setSent(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="section section--alt">
      <div className="container contact__inner">
        <div className="contact__info reveal">
          <span className="section__eyebrow">{meta.eyebrow}</span>
          <h2 className="section__title">{meta.title}</h2>
          <p>{meta.description}</p>

          <ul className="contact__list">
            <li>
              <span className="contact__label">Email</span>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <span className="contact__label">Téléphone</span>
              <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
            </li>
            <li>
              <span className="contact__label">Adresse</span>
              <span>{site.address}</span>
            </li>
          </ul>
        </div>

        <form className="card contact__form reveal" onSubmit={handleSubmit}>
          {sent ? (
            <div className="contact__success">
              <h3>Merci !</h3>
              <p>Votre message a bien été pris en compte. Nous vous recontactons vite.</p>
            </div>
          ) : (
            <>
              {error && <p className="contact__error">{error}</p>}
              <div className="field">
                <label htmlFor="type">Type de demande</label>
                <select id="type" name="type" defaultValue="devis">
                  <option value="devis">Demande de devis</option>
                  <option value="contact">Message général</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="name">Nom complet</label>
                <input id="name" name="name" type="text" required placeholder="Votre nom" />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" required placeholder="vous@email.com" />
              </div>
              <div className="field">
                <label htmlFor="phone">Téléphone (optionnel)</label>
                <input id="phone" name="phone" type="tel" placeholder="+225 …" />
              </div>
              <div className="field">
                <label htmlFor="subject">Sujet</label>
                <input id="subject" name="subject" type="text" placeholder="Sujet de votre demande" />
              </div>
              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="4" required placeholder="Décrivez votre projet..." />
              </div>
              <button type="submit" className="btn btn--primary btn--block" disabled={loading}>
                {loading ? 'Envoi en cours…' : 'Envoyer le message'}
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  )
}
