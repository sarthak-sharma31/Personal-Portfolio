import React from 'react'
import '../css/About.css';

const stats = [
  { label: 'NodeJs',        value: 90 },
  { label: 'ExpressJs',      value: 85 },
  { label: 'ReactJs',        value: 78 },
  { label: 'REST API',    value: 88 },
  { label: 'JavaScript', value: 80 },
  { label: 'MongoDB',      value: 88 },
]

const cards = [
  {
    title: 'FRONTEND DEV',
    subtitle: 'REACT • TAILWIND',
    desc: 'Building responsive, pixel-perfect UIs with modern frameworks and clean component architecture.',
  },
  {
    title: 'BACKEND DEV',
    subtitle: 'NODE • EXPRESS',
    desc: 'Designing RESTful APIs, server-side logic, and seamless database integrations.',
  },
  {
    title: 'DATABASE',
    subtitle: 'MONGODB • SQL',
    desc: 'Designing efficient schemas, optimizing queries, and ensuring secure, scalable data management.',
  },
]

export default function About() {
  return (
    <>

      <section id="about" className="about-section">
        <div className="about-hero">
          {/* LEFT */}
          <div className="about-left">
            <h1 className="about-name">SARTHAK<br />SHARMA.</h1>
            <p className="about-role">Full Stack Developer</p>
            <p className="about-desc">
              Sarthak Sharma is a passionate full-stack developer who thrives on crafting
              elegant digital experiences. Motivated by clean code and thoughtful design,
              he builds interfaces that are as functional as they are beautiful — pushing
              beyond the ordinary with every project.
            </p>

            <hr className="about-divider" />

            <ul className="stats-list">
              {stats.map((s, i) => (
                <li key={s.label} className="stat-row">
                  <span className="stat-label">{s.label}</span>
                  <div className="stat-track">
                    <div
                      className="stat-fill"
                      style={{
                        '--width': `${s.value}%`,
                        '--delay': `${0.3 + i * 0.1}s`,
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* HERO IMAGE */}
          <div className="about-image-wrap">
            <img src="lufy.png" alt="Profile" />
          </div>
        </div>

        {/* CARDS */}
        <div className="about-cards">
          {cards.map((c, i) => (
            <div
              key={c.title}
              className="about-card"
              style={{ '--card-delay': `${0.15 + i * 0.12}s` }}
            >
              <div className="card-title">{c.title}</div>
              <div className="card-subtitle">{c.subtitle}</div>
              <p className="card-desc">{c.desc}</p>
              {/* <button className="card-btn">READ MORE</button> */}
            </div>
          ))}
        </div>
      </section>
    </>
  )
}