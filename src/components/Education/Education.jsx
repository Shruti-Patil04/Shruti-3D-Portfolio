import { education } from '../../data/portfolio'
import './Education.css'

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="wrap">
        <header className="section-heading">
          <p className="kicker">Education</p>
          <h2>Academic foundation and achievements.</h2>
        </header>
        <div className="edu-list">
          {education.map((item, index) => (
            <article key={item.degree} className="edu-card">
              <div className="edu-marker"><span>{index + 1}</span></div>
              <p className="edu-year">{item.period}</p>
              <div className="edu-content">
                <h3>{item.degree}</h3>
                {item.field && <p className="edu-field">{item.field}</p>}
                <p className="edu-school">{item.school}</p>
              </div>
              <strong className="edu-score">{item.detail}</strong>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
