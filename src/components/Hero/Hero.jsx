import { Component, lazy, Suspense, useEffect, useState } from 'react'
import { highlights, profile, typingTitles } from '../../data/portfolio'
import './Hero.css'

const LaptopScene = lazy(() => import('./LaptopScene'))

function useReducedMotion() {
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduceMotion(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return reduceMotion
}

function useTyping(titles, reduceMotion) {
  const [text, setText] = useState(titles[0])

  useEffect(() => {
    if (reduceMotion) {
      setText(titles[0])
      return undefined
    }

    let titleIndex = 0
    let characterIndex = 0
    let deleting = false
    let pause = false

    const timer = window.setInterval(() => {
      const title = titles[titleIndex]

      if (pause) {
        pause = false
        deleting = true
        return
      }

      if (!deleting) {
        characterIndex += 1
        setText(title.slice(0, characterIndex))
        if (characterIndex === title.length) {
          pause = true
        }
      } else {
        characterIndex -= 1
        setText(title.slice(0, characterIndex))
        if (characterIndex === 0) {
          deleting = false
          titleIndex = (titleIndex + 1) % titles.length
        }
      }
    }, deleting ? 45 : 70)

    return () => window.clearInterval(timer)
  }, [titles, reduceMotion])

  return text
}

class SceneBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="scene-fallback" role="img" aria-label="Stylized laptop">
          <div className="fallback-screen">Java · React · Spring Boot</div>
          <div className="fallback-base" />
        </div>
      )
    }

    return this.props.children
  }
}

function Icon({ type }) {
  if (type === 'github') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.55-1.14-4.55-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.95c.85 0 1.69.12 2.48.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.36-.01 2.46-.01 2.79 0 .27.18.59.69.49A10.19 10.19 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"/></svg>
  }
  if (type === 'linkedin') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.3 7.8H1.8V22h3.5V7.8ZM3.55 2A2.04 2.04 0 1 0 3.55 6.08 2.04 2.04 0 0 0 3.55 2Zm18.67 11.97c0-4.27-2.28-6.26-5.32-6.26-2.45 0-3.55 1.35-4.16 2.29V7.8H9.2V22h3.54v-7.03c0-1.86.35-3.66 2.66-3.66 2.27 0 2.3 2.12 2.3 3.78V22h3.54l-.02-8.03Z"/></svg>
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V6c0-1.1-.9-2-2-2Zm-.4 4.25-7.04 4.4a.87.87 0 0 1-.94 0l-7.22-4.4V6l7.7 4.69L19.6 6v2.25Z"/></svg>
}

export default function Hero() {
  const reduceMotion = useReducedMotion()
  const typedTitle = useTyping(typingTitles, reduceMotion)

  return (
    <section id="home" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="kicker">Hi, I’m</p>
          <h1>{profile.name}</h1>
          <p className="hero-typing"><span>{typedTitle}</span><b aria-hidden="true">|</b></p>
          <p className="lede">{profile.tagline}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">Explore My Projects</a>
            <a className="btn btn-ghost" href={profile.resume} download={profile.resumeName}>Download Resume</a>
            <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">View GitHub</a>
            <a className="btn btn-ghost" href="#contact">Contact Me</a>
          </div>
          <div className="social-row" aria-label="Social links">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon type="github" /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon type="linkedin" /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><Icon type="email" /></a>
          </div>
          <ul className="hero-stats">
            {highlights.map((item) => (
              <li key={item.label}><strong>{item.value}</strong><span>{item.label}</span></li>
            ))}
          </ul>
        </div>
        <div className="hero-stage">
          <SceneBoundary>
            <Suspense fallback={null}><LaptopScene reduceMotion={reduceMotion} /></Suspense>
          </SceneBoundary>
        </div>
      </div>
    </section>
  )
}
