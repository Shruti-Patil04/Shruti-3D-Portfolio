import { lazy, Suspense, useEffect, useState } from 'react'
import { profile } from '../../data/portfolio'
import './Contact.css'

const GlobeScene = lazy(() => import('./GlobeScene'))

export default function Contact() {
  const [note, setNote] = useState('This form opens your email app; it does not store or send data on this website.')
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduceMotion(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  function onSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name')).trim()
    const email = String(data.get('email')).trim()
    const subject = String(data.get('subject')).trim()
    const message = String(data.get('message')).trim()
    const mailSubject = encodeURIComponent(subject || `Portfolio inquiry from ${name}`)
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`)
    window.location.href = `mailto:${profile.email}?subject=${mailSubject}&body=${body}`
    setNote('Your email app should open with the message prepared. Review and send it there.')
  }

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <header className="section-heading">
          <p className="kicker">Let’s Connect</p>
          <h2>Let’s build the next opportunity together.</h2>
          <p className="section-lead">
            I am open to entry-level opportunities in Java Full Stack Development and Software Development. Feel free to connect for job opportunities, collaborations, or professional discussions.
          </p>
        </header>
        <div className="contact-grid">
          <div className="contact-panel">
            <div className="contact-globe">
              <Suspense fallback={null}>
                <GlobeScene reduceMotion={reduceMotion} />
              </Suspense>
            </div>
            <ul className="contact-links">
              <li>
                <span>Email</span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <span>Phone</span>
                <a href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}>{profile.phone}</a>
              </li>
              <li>
                <span>Location</span>
                <p>{profile.location}</p>
              </li>
              <li>
                <span>Profiles</span>
                <div>
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                </div>
              </li>
            </ul>
          </div>
          <form className="contact-form" onSubmit={onSubmit}>
            <label>
              Full Name
              <input name="name" type="text" autoComplete="name" required maxLength={80} />
            </label>
            <label>
              Email Address
              <input name="email" type="email" autoComplete="email" required maxLength={120} />
            </label>
            <label>
              Subject
              <input name="subject" type="text" required maxLength={160} />
            </label>
            <label>
              Message
              <textarea name="message" rows={5} required maxLength={1000} />
            </label>
            <button className="btn btn-primary" type="submit">
              Send Message
            </button>
            <p className="form-note" role="status">
              {note}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
