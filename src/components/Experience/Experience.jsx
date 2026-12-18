import { experience } from '../../data/portfolio'
import './Experience.css'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <header className="section-heading">
          <p className="kicker">Internship experience</p>
          <h2>Building full-stack application modules.</h2>
        </header>
        <ol className="timeline">
          {experience.map((item) => (
            <li key={`${item.company}-${item.role}`} className="timeline-item">
              <p className="timeline-period">{item.period}</p>
              <div className="timeline-card">
                <h3>{item.role}</h3>
                <p className="timeline-place">
                  {item.company}
                  <span aria-hidden="true"> · </span>
                  {item.location}
                </p>
                <div className="tech-badges">
                  <span>Java</span>
                  <span>Spring Boot</span>
                  <span>MySQL</span>
                  <span>Git</span>
                </div>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <a className="btn btn-ghost btn-small" href="#projects">Featured Internship Project</a>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
