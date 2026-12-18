import { useEffect, useState } from 'react'
import { navItems, profile } from '../../data/portfolio'
import { useActiveSection } from '../../hooks/useActiveSection'
import './Navbar.css'

const sectionIds = navItems.map((item) => item.id)

export default function Navbar() {
  const active = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return undefined

    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="nav-bar">
      <a className="brand" href="#home" onClick={() => setOpen(false)}>
        <span className="brand-mark">SP</span>
        <span className="brand-name">{profile.name}</span>
      </a>
      <button
        className="menu-btn"
        type="button"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        <span className="menu-lines" aria-hidden="true" />
      </button>
      <nav id="site-menu" className={open ? 'nav-links open' : 'nav-links'} aria-label="Primary">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={active === item.id ? 'active' : undefined}
            aria-current={active === item.id ? 'true' : undefined}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
