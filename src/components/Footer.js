import React from 'react'
import '../css/Footer.css'

const navLinks = [
  { label: 'ABOUT',      id: 'about' },
  { label: 'SKILLS',     id: 'skills' },
  { label: 'PROJECTS',   id: 'projects' },
  { label: 'EXPERIENCE', id: 'experience' },
  { label: 'SOCIALS',    id: 'socials' },
]

const handleScroll = (id) => {
  const el = document.getElementById(id)
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY - 70
  window.scrollTo({ top, behavior: 'smooth' })
}

export default function Footer() {
  return (
    <>

      <footer className="footer">
        <div className="footer-inner">
          <div>
            <div className="footer-brand">SARTHAK <span>SHARMA</span></div>
            <div className="footer-tagline">FULL STACK DEVELOPER</div>
          </div>

          <ul className="footer-links">
            {navLinks.map(({ label, id }) => (
              <li key={id}>
                <button onClick={() => handleScroll(id)}>
                  {label.toUpperCase()}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {new Date().getFullYear()} <span>Sarthak Sharma</span>.
          </p>
          <p className="footer-heart">
            Designed with <span>♥</span> using React
          </p>
        </div>
      </footer>
    </>
  )
}