import { useState } from 'react'
import { site } from '../data/content.js'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Brancher le backend / service d'email (Formspree, EmailJS, etc.).
    setSent(true)
  }

  return (
    <section id="contact" className="section section--alt">
      <div className="container contact__inner">
        <div className="contact__info reveal">
          <span className="section__eyebrow">Contact</span>
          <h2 className="section__title">Parlons de votre projet</h2>
          <p>
            Une idée, un besoin ? Écrivez-nous, nous revenons vers vous rapidement
            avec une proposition adaptée.
          </p>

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
              <h3>Merci ! </h3>
              <p>Votre message a bien été pris en compte. Nous vous recontactons vite.</p>
            </div>
          ) : (
            <>
              <div className="field">
                <label htmlFor="name">Nom complet</label>
                <input id="name" name="name" type="text" required placeholder="Votre nom" />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" required placeholder="vous@email.com" />
              </div>
              <div className="field">
                <label htmlFor="subject">Sujet</label>
                <input id="subject" name="subject" type="text" placeholder="Sujet de votre demande" />
              </div>
              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="4" required placeholder="Décrivez votre projet..." />
              </div>
              <button type="submit" className="btn btn--primary btn--block">
                Envoyer le message
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  )
}
