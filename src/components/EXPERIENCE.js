import React, { useState } from 'react'
import '../css/Experience.css'

const bullets = [
  'Built and deployed multiple end-to-end MERN applications simulating real-world business logic and workflows.',
  'Practiced clean code principles, version control, and modular API design following RESTful conventions.',
  'Collaborated with online developer communities, troubleshooting complex bugs and optimizing performance.',
  'Strengthened backend-first development through continuous learning and project iteration.',
]

export default function Experience() {
  const [expanded, setExpanded] = useState(false)

  return (
    <>
      <section id="experience" className="exp-section">
        <div className="exp-watermark">EXPERIENCE</div>

        <h2 className="exp-heading">EXPERIENCE</h2>
        <p className="exp-subheading">My Journey So Far</p>

        <div className="exp-card">
          <div className="exp-card-header">
            <div className="exp-title">Project-Based MERN Developer</div>
            <span className="exp-badge">SELF-TAUGHT</span>
          </div>

          <div className="exp-meta">
            <span className="exp-meta-item">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              Remote
            </span>
            <div className="exp-meta-dot" />
            <span className="exp-meta-item">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>
              </svg>
              2023 – Present
            </span>
          </div>

          <hr className="exp-divider" />

          <div className="exp-callout">
            <svg className="exp-callout-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/>
            </svg>
            <p className="exp-callout-text">
              No formal workplace — <strong>100% self-driven.</strong> Every project, every bug, every deployment figured out independently through documentation, communities, and relentless iteration.
            </p>
          </div>

          <ul className="exp-bullets">
            {(expanded ? bullets : bullets.slice(0, 2)).map((b, i) => (
              <li key={i} className="exp-bullet" style={{ '--b-delay': `${i * 0.1}s` }}>
                <span className="exp-bullet-dot" />
                {b}
              </li>
            ))}
          </ul>

          <button
            className={`exp-toggle ${expanded ? 'open' : ''}`}
            onClick={() => setExpanded(p => !p)}
          >
            {expanded ? 'SHOW LESS' : 'READ MORE'}
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </button>

          <div className="exp-year-stamp">2023</div>
        </div>
      </section>
    </>
  )
}