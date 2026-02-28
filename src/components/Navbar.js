import React, { useState, useEffect, useRef } from 'react'
import '../css/Navbar.css'

const links = [
  { label: 'ABOUT',      id: 'about' },
  { label: 'SKILLS',     id: 'skills' },
  { label: 'PROJECTS',   id: 'projects' },
  { label: 'EXPERIENCE', id: 'experience' },
  { label: 'SOCIALS',    id: 'socials' },
]

export default function Navbar() {
  const [active, setActive]       = useState('about')
  const [menuOpen, setMenuOpen]   = useState(false)
  const [visible, setVisible]     = useState(true)
  const lastScrollY               = useRef(0)

  // Auto-hide on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY
      if (currentY < 10) {
        setVisible(true)
      } else if (currentY > lastScrollY.current) {
        setVisible(false)
        setMenuOpen(false) // close mobile menu when hiding
      } else {
        setVisible(true)
      }
      lastScrollY.current = currentY
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Auto-update active link based on scroll position
  useEffect(() => {
    const observers = []
    links.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id) },
        { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
      )
      observer.observe(el)
      observers.push(observer)
    })
    return () => observers.forEach(o => o.disconnect())
  }, [])

  const handleClick = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    const navbarHeight = 70
    const top = el.getBoundingClientRect().top + window.scrollY - navbarHeight
    window.scrollTo({ top, behavior: 'smooth' })
    setActive(id)
    setMenuOpen(false)
  }

  return (
    <>

      <nav className={`navbar ${visible ? '' : 'hidden'}`}>
        {/* Desktop links */}
        <div className="nav-links">
          {links.map(({ label, id }) => (
            <button
              key={id}
              className={`nav-btn ${active === id ? 'active' : ''}`}
              onClick={() => handleClick(id)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Hamburger */}
        <button
          className={`nav-hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* Mobile full-screen drawer */}
      <div className={`nav-drawer ${menuOpen ? 'open' : ''}`}>
        {links.map(({ label, id }, i) => (
          <button
            key={id}
            className={`nav-drawer-btn ${active === id ? 'active' : ''}`}
            style={{ '--di': `${i * 0.07}s` }}
            onClick={() => handleClick(id)}
          >
            {label}
          </button>
        ))}
      </div>
    </>
  )
}