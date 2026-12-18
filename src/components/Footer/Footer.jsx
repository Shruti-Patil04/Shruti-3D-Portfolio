import { profile } from '../../data/portfolio'
import './Footer.css'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <div>
          <p>© {CURRENT_YEAR} Shruti Patil. All Rights Reserved.</p>
          <span>Designed and Developed by Shruti Patil.</span>
          <a href={profile.portfolioRepository} target="_blank" rel="noopener noreferrer">Portfolio Source Code</a>
        </div>
        <div className="footer-links">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">LinkedIn</a>
          <a href={`mailto:${profile.email}`} aria-label="Email Shruti Patil">Email</a>
        </div>
        <a className="back-top" href="#home" aria-label="Back to top">↑</a>
      </div>
    </footer>
  )
}
