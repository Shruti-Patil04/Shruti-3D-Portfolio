import { certifications } from '../../data/portfolio'
import './Certifications.css'

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="wrap">
        <header className="section-heading">
          <p className="kicker">Certifications</p>
          <h2>Focused learning and technical credentials.</h2>
        </header>
        <div className="cert-grid">
          {certifications.map((item, index) => (
            <article key={item.title} className="cert-card">
              <div className="cert-icon" aria-hidden="true">{String(index + 1).padStart(2, '0')}</div>
              <h3>{item.title}</h3>
              <p className="cert-issuer">Issued by {item.issuer}</p>
              <div className="cert-line" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
