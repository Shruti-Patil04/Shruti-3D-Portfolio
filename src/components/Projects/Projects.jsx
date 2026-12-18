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
  const [selected, setSelected] = useState(null)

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
            return (
              <article key={project.title} className="project-card">
                <Illustration type={project.illustration} />
                <p className="project-index">0{index + 1}<span>{project.projectType || 'Development Project'}</span></p>
                <h3>{project.title}</h3>
                <p className="project-period">{project.period}</p>
                <p className="project-summary">{project.summary}</p>
                <ul className="project-stack">{project.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
                <div className="project-actions">
                  <button className="btn btn-ghost btn-small" type="button" onClick={() => setSelected(project)}>View Project Details</button>
                  {project.github && <a className="btn btn-ghost btn-small" href={project.github} target="_blank" rel="noreferrer">GitHub Source Code</a>}
                  {project.live && <a className="btn btn-primary btn-small" href={project.live} target="_blank" rel="noreferrer">Live Demo</a>}
                </div>
              </article>
            )
          })}
        </div>
      </div>
      {selected && (
        <div className="project-modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setSelected(null)}>
          <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
            <button className="modal-close" type="button" aria-label="Close project details" onClick={() => setSelected(null)}>×</button>
            <p className="kicker">{selected.category}</p>
            <h2 id="project-modal-title">{selected.title}</h2>
            <p className="project-modal-period">{selected.projectType} · {selected.period}</p>
            <div className="modal-section-grid">
              <article><h3>Overview</h3><p>{selected.overview}</p></article>
              <article><h3>Problem Statement</h3><p>{selected.problem}</p></article>
              <article><h3>Solution</h3><p>{selected.solution}</p></article>
              <article><h3>Architecture</h3><p>{selected.architecture}</p></article>
            </div>
            <h3>Functional Modules</h3>
            <ul className="modal-tags">{selected.modules.map((module) => <li key={module}>{module}</li>)}</ul>
            <h3>Technology Stack</h3>
            <ul className="modal-tags">{selected.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
            <h3>Key Features</h3>
            <ul className="project-features modal-features">{selected.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            {selected.title === 'Multi-Disease Detection Web Application' && (
              <p className="project-disclaimer">This is an academic machine learning project developed for educational purposes. It is not a clinically validated diagnostic system and should not replace professional medical advice or diagnosis.</p>
            )}
            <div className="project-actions modal-actions">
              {selected.github && <a className="btn btn-primary" href={selected.github} target="_blank" rel="noreferrer">GitHub Source Code</a>}
              {selected.live && <a className="btn btn-ghost" href={selected.live} target="_blank" rel="noreferrer">Live Demo</a>}
              <button className="btn btn-ghost" type="button" onClick={() => setSelected(null)}>Back to Projects</button>
            </div>
          </section>
        </div>
      )}
    </section>
  )
}
