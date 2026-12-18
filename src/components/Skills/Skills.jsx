import { skillGroups } from '../../data/portfolio'
import './Skills.css'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <header className="section-heading">
          <p className="kicker">Technical skills</p>
          <h2>The stack behind the work.</h2>
          <p className="section-lead">
            Java and Spring Boot on the server, React in the browser, and practical tools across the full development lifecycle.
          </p>
        </header>
        <div className="skill-grid">
          {skillGroups.map((group, groupIndex) => (
            <article key={group.title} className="skill-card" style={{ '--delay': `${groupIndex * 70}ms` }}>
              <div className="skill-card-top"><span>0{groupIndex + 1}</span><h3>{group.title}</h3></div>
              <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
