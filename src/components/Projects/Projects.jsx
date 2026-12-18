import { useState } from 'react'
import { profile, projects } from '../../data/portfolio'
import './Projects.css'

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.55-1.14-4.55-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.95c.85 0 1.69.12 2.48.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.36-.01 2.46-.01 2.79 0 .27.18.59.69.49A10.19 10.19 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"/>
    </svg>
  )
}

function SourceIcon({ icon }) {
  if (icon === 'react') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="tech-source-icon react-icon">
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" fill="none" stroke="currentColor" strokeWidth="1.4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" fill="none" stroke="currentColor" strokeWidth="1.4" transform="rotate(120 12 12)" />
      </svg>
    )
  }
  if (icon === 'spring') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="tech-source-icon spring-icon">
        <path d="M19.8 3.5c-2.1 1.1-3.7 2.5-5 4.2-3.2-.9-6.8.2-8.8 3.1-2.1 3.1-1.5 7.2 1.3 9.5 3.1 2.5 7.7 1.8 9.9-1.4 2-2.9 1.8-6.6-.2-9.1 1.1-1.7 2.1-3.7 2.8-6.3Z" fill="currentColor" />
        <path d="M5.4 18.2c3.6-1.1 6.2-3.3 8.1-6.8" fill="none" stroke="#111" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    )
  }
  return <GitHubIcon />
}

function SourceLinks({ links, compact = false }) {
  return links.map((link) => (
    <a
      className={`btn ${compact ? 'btn-ghost btn-small' : 'btn-primary'} source-link`}
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      key={link.url}
    >
      <SourceIcon icon={link.icon} />
      <span>{link.label}</span>
    </a>
  ))
}

function ProjectBanner({ type }) {
  return (
    <div className={`project-banner ${type}`} role="img" aria-label={`${type} conceptual project illustration`}>
      <svg viewBox="0 0 560 260" aria-hidden="true">
        <defs>
          <linearGradient id={`bannerGlow-${type}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff9d42" stopOpacity=".42" />
            <stop offset="1" stopColor="#ff6b00" stopOpacity=".05" />
          </linearGradient>
        </defs>
        <rect width="560" height="260" fill="#0d0d10" />
        <circle cx="470" cy="54" r="92" fill={`url(#bannerGlow-${type})`} />
        {type === 'dashboard' && (
          <g className="banner-motion">
            <rect x="66" y="55" width="428" height="150" rx="18" fill="#17171b" stroke="#34343b" />
            <rect x="86" y="78" width="92" height="104" rx="10" fill="#202027" />
            <rect x="195" y="78" width="279" height="34" rx="8" fill="#25252c" />
            <rect x="195" y="126" width="82" height="56" rx="8" fill="#ff6b00" opacity=".72" />
            <rect x="291" y="126" width="82" height="56" rx="8" fill="#25252c" />
            <rect x="387" y="126" width="87" height="56" rx="8" fill="#25252c" />
            <path d="M132 96v68M108 130h48M235 143h2M287 153h2M383 153h2" stroke="#ff9d42" strokeWidth="3" />
          </g>
        )}
        {type === 'travel' && (
          <g className="banner-motion">
            <circle cx="280" cy="130" r="86" fill="none" stroke="#34343b" strokeWidth="2" />
            <ellipse cx="280" cy="130" rx="86" ry="34" fill="none" stroke="#34343b" />
            <path d="M194 130h172M280 44v172" stroke="#34343b" />
            <path d="M92 199C174 150 200 203 282 137s130-14 186-74" fill="none" stroke="#ff6b00" strokeWidth="3" strokeDasharray="8 9" />
            <path d="M260 138c0-26 20-46 46-46s46 20 46 46c0 34-46 66-46 66s-46-32-46-66Z" fill="#ff6b00" />
            <circle cx="306" cy="132" r="14" fill="#161616" />
          </g>
        )}
        {type === 'healthcare' && (
          <g className="banner-motion">
            <path d="M62 130h68l18-30 28 66 26-96 24 60h44l18-24 24 24h187" fill="none" stroke="#ff6b00" strokeWidth="4" />
            <circle cx="280" cy="130" r="68" fill="none" stroke="#34343b" strokeWidth="2" />
            <path d="M270 86c-23 0-38 16-38 37 0 31 48 57 48 57s48-26 48-57c0-21-15-37-38-37-8 0-15 3-20 8-5-5-12-8-20-8Z" fill="#202027" stroke="#ff9d42" strokeWidth="2" />
            <g fill="#ff9d42">
              <circle cx="98" cy="72" r="5"/><circle cx="450" cy="74" r="5"/><circle cx="475" cy="188" r="5"/>
            </g>
            <path d="M98 72l182 58M450 74l-170 56M475 188l-195-58" stroke="#ff9d42" strokeOpacity=".35" />
          </g>
        )}
      </svg>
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
                <ProjectBanner type={project.illustration} />
                <p className="project-index">0{index + 1}<span>{project.projectType || 'Development Project'}</span></p>
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-period">{project.period}</p>
                <p className="project-summary">{project.cardDescription || project.summary}</p>
                <ul className="project-stack">{(project.cardStack || project.stack.slice(0, 4)).map((tech) => <li key={tech}>{tech}</li>)}</ul>
                {project.stack.length > (project.cardStack || []).length && (
                  <button className="more-stack" type="button" onClick={() => setSelected(project)} title="Open complete technology stack">+ {project.stack.length - (project.cardStack || []).length} more</button>
                )}
                <div className="project-actions">
                  <SourceLinks links={project.sourceLinks || []} compact />
                  <button className="btn btn-ghost btn-small" type="button" onClick={() => setSelected(project)}>View Details</button>
                  {project.live && <a className="btn btn-primary btn-small" href={project.live} target="_blank" rel="noreferrer">Live Demo</a>}
                </div>
              </article>
            )
          })}
        </div>
        <div className="projects-github">
          <div className="github-profile-copy">
            <GitHubIcon />
            <div>
              <strong>{profile.github.split('/').pop()}</strong>
              <span>GitHub profile</span>
            </div>
          </div>
          <a className="btn btn-primary" href={profile.github} target="_blank" rel="noopener noreferrer">
            <GitHubIcon />
            View GitHub Profile
          </a>
          <a className="btn btn-ghost" href={profile.repositories} target="_blank" rel="noopener noreferrer">
            View All Projects on GitHub
          </a>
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
            {selected.title === 'Multi-Disease Detection – HealthCure AI' && (
              <p className="project-disclaimer">This is an academic machine learning project developed for educational purposes. It is not a clinically validated diagnostic system and should not replace professional medical advice or diagnosis.</p>
            )}
            <div className="project-actions modal-actions">
              <SourceLinks links={selected.sourceLinks || []} />
              {selected.live && <a className="btn btn-ghost" href={selected.live} target="_blank" rel="noreferrer">Live Demo</a>}
              <button className="btn btn-ghost" type="button" onClick={() => setSelected(null)}>Back to Projects</button>
            </div>
          </section>
        </div>
      )}
    </section>
  )
}
