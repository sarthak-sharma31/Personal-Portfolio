import React, { useState } from 'react'
import '../css/Skills.css'

const categories = [
  {
    label: 'Frontend',
    skills: [
      { name: 'React', level: 92 },
      { name: 'HTML & CSS', level: 95 },
      { name: 'JavaScript', level: 88 },
      { name: 'EJS', level: 85 },
    ],
  },
  {
    label: 'Backend',
    skills: [
      { name: 'Node.js', level: 80 },
      { name: 'Express', level: 78 },
      { name: 'MongoDB', level: 75 },
      { name: 'REST APIs', level: 85 },
    ],
  },
  {
    label: 'Tools',
    skills: [
      { name: 'Git & GitHub', level: 90 },
      { name: 'VS Code', level: 95 },
      { name: 'Postman', level: 85 },
      { name: 'Render/Vercel/Cloudinary', level: 72 },
    ],
  },
]

const techStack = [
  'React', 'JavaScript', 'Node.js', 'Express',
  'MongoDB', 'HTML5', 'CSS3', 'Tailwind',
  'Git', 'Postman', 'REST API','Axios', 'JWT', 'MySQL', 'PostgreSQL'
]

export default function Skills() {
  const [activeTab, setActiveTab] = useState('Frontend')
  const active = categories.find(c => c.label === activeTab)

  return (
    <>

      <section id="skills" className="skills-section">
        <h2 className="skills-heading">SKILLS</h2>
        <p className="skills-subheading">What I Work With</p>

        <div className="skills-layout">
          {/* LEFT — tabbed bars */}
          <div>
            <div className="skills-tabs">
              {categories.map(c => (
                <button
                  key={c.label}
                  className={`skills-tab ${activeTab === c.label ? 'active' : ''}`}
                  onClick={() => setActiveTab(c.label)}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="skill-bar-list">
              {active.skills.map((s, i) => (
                <div key={`${activeTab}-${s.name}`} className="skill-bar-item">
                  <div className="skill-bar-header">
                    <span className="skill-bar-name">{s.name}</span>
                    <span className="skill-bar-pct">{s.level}%</span>
                  </div>
                  <div className="skill-track">
                    <div
                      className="skill-fill"
                      style={{ '--w': `${s.level}%`, '--delay': `${i * 0.08}s` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — tag cloud */}
          <div>
            <p className="skills-stack-title">Full Tech Stack</p>
            <div className="skills-tags">
              {techStack.map((t, i) => (
                <span
                  key={t}
                  className="skills-tag"
                  style={{ '--tag-delay': `${i * 0.05}s` }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="skills-stats">
          {[
            { num: '10', label: 'Projects Completed' },
            { num: '3',  label: 'Years of Learning' },
            { num: '5',  label: 'Technologies Mastered' },
          ].map((s, i) => (
            <div key={s.label} className="stat-box" style={{ '--stat-delay': `${i * 0.15}s` }}>
              <div className="stat-number">{s.num}<span className="stat-plus">+</span></div>
              <div className="stat-desc">{s.label.toUpperCase()}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}