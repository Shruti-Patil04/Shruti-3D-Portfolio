import { useState } from 'react'
import { projects } from '../../data/portfolio'
import './Projects.css'

function Illustration({ type }) {
  return (
    <div className={`project-illustration ${type}`} aria-label={`${type} project illustration`} role="img">
      {type === 'dashboard' && <><div className="dash-sidebar"/><div className="dash-main"><span/><span/><span/><div className="dash-chart"/></div></>}
      {type === 'travel' && <><div className="map-grid"/><div className="map-pin">●</div><div className="travel-card"><b>Wanderlust</b><span>Explore stays</span></div></>}
      {type === 'healthcare' && <><div className="health-ring"/><div className="health-cross">+</div><div className="health-result"><b>AI Analysis</b><span>Prediction ready</span></div></>}
    </div>
  )
}

export default function Projects() {
  const [expanded, setExpanded] = useState(null)

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <header className="section-heading">
          <p className="kicker">Projects</p>
          <h2>Selected full-stack and academic work.</h2>
          <p className="section-lead">Three application concepts spanning enterprise systems, property discovery, and healthcare AI.</p>
        </header>
        <div className="project-grid">
          {projects.map((project, index) => {
            const isExpanded = expanded === project.title
            return (
              <article key={project.title} className="project-card">
                <Illustration type={project.illustration} />
                <p className="project-index">0{index + 1}<span>{project.projectType || 'Development Project'}</span></p>
                <h3>{project.title}</h3>
                <p className="project-period">{project.period}</p>
                <p className="project-summary">{project.summary}</p>
                <ul className="project-stack">{project.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
                {isExpanded && <ul className="project-features">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>}
                <button className="btn btn-ghost btn-small" type="button" aria-expanded={isExpanded} onClick={() => setExpanded(isExpanded ? null : project.title)}>
                  {isExpanded ? 'Hide Details' : 'View Details'}
                </button>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
