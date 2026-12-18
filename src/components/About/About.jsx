import { highlights, profile } from '../../data/portfolio'
import './About.css'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap about-grid">
        <div className="monogram" aria-label="Shruti Patil monogram">
          <span>SP</span>
          <div className="monogram-ring" aria-hidden="true" />
        </div>
        <div>
          <header className="section-heading">
            <p className="kicker">About me</p>
            <h2>Building reliable software from database to interface.</h2>
          </header>
          {profile.about.map((paragraph) => (
            <p key={paragraph} className="about-copy">{paragraph}</p>
          ))}
          <p className="about-meta">{profile.qualification}<span aria-hidden="true"> · </span>{profile.location}</p>
          <div className="about-stats">
            {highlights.map((item) => (
              <article key={item.label}><strong>{item.value}</strong><span>{item.label}</span></article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
