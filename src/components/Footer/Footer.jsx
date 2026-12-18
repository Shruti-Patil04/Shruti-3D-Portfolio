import { profile } from '../../data/portfolio'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <div>
          <p>© Shruti Patil. All Rights Reserved.</p>
          <span>Designed and Developed by Shruti Patil.</span>
        </div>
        <div className="footer-links">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">LinkedIn</a>
          <a href={`mailto:${profile.email}`}>Email</a>
        </div>
        <a className="back-top" href="#home" aria-label="Back to top">↑</a>
      </div>
    </footer>
  )
}
