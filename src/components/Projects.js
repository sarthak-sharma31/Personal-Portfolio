import React, { useState } from 'react'
import '../css/Projects.css'

const projects = [
  {
    title: 'Document AI',
    company: 'Freelance',
    description:
      'A Flask-based RAG (Retrieval-Augmented Generation) application that allows users to upload PDF/TXT documents, automatically chunks and embeds them into a vector database (Pinecone), and enables AI-powered question answering over their own documents. It includes JWT authentication, chat session history, token/cost estimation, Cloudinary file storage, MongoDB metadata management, and admin analytics for users, documents, queries, and usage tracking.',
    skills: ['RAG', 'Python', 'Flask', 'ReactJS', 'Groq', 'Ollama'],
    link: 'https://github.com/sarthak-sharma31/Complete-Rag-Project',
  },
  {
    title: 'Task-Manager',
    company: 'Freelance',
    description:
      'A MERN-based task management system with separate admin and user dashboards, where admins can assign tasks with subtasks to multiple users, and users can track and complete them, with real-time status reports and visual analytics dashboards.',
    skills: ['React', 'NodeJS', 'JavaScript', 'Axios', 'MongoDB'],
    link: 'https://task-manager-7732.netlify.app/',
  },
  {
    title: 'VidStream',
    company: 'Personal Project',
    description:
      'A Node.js and Express-based YouTube clone backend (in progress) that handles video uploads, user authentication, and core video platform features like streaming, metadata management, and user interactions.',
    skills: ['NodeJS', 'Express', 'Cloudinary', 'Jwt', 'MongoDB', 'Aggregation Pipeline'],
    link: 'https://github.com/sarthak-sharma31/VidStream',
  },
  {
    title: 'Portfolio Website',
    company: 'Personal Project',
    description:
      'A responsive personal portfolio website built with React, showcasing my projects, technical skills, and contact information with a clean and modern UI.',
    skills: ['React', 'CSS'],
    link: 'https://sarthak-sharma-20.netlify.app/',
  },
  {
    title: 'Animark',
    company: 'Personal Project',
    description:
      'A full-stack anime tracker with features like watchlist management, favorites, shareable links, authentication, and lazy loading. Built using Node.js and EJS for a responsive UI.',
    skills: ['NodeJS', 'MongoDB', 'API', 'EJS', 'CSS', 'JavaScript'],
    link: 'https://animark.onrender.com/',
  },
  {
    title: 'E-Commerce Platform',
    company: 'Freelance',
    description:
      'A responsive e-commerce UI built with React, featuring product listings, category views, cart interface, and a modern, user-friendly shopping layout.',
    skills: ['React', 'CSS3', 'JavaScript'],
    link: 'https://github.com/sarthak-sharma31/E-com',
  },
  {
    title: 'Random Password Generator',
    company: 'Personal Project',
    description:
      'A ReactJS-based password generator that creates random passwords up to 50 characters long, with options to include uppercase, lowercase, numbers, and symbols, and supports one-click copy.',
    skills: ['React', 'CSS3', 'JavaScript', 'Clipboard API'],
    link: 'https://ranpasswordgeneratorr.netlify.app/',
  },
  {
    title: 'Crypto Tracker',
    company: 'Personal Project',
    description:
      'A cryptocurrency tracker built with WebSockets and Binance API to display live cryptocurrency prices. It updates in real-time, supports search functionality, and shows price changes with dynamic styling. The backend uses Express.js to fetch data, and EJS for rendering the frontend.',
    skills: ['WebSocket', 'Rest API', 'JavaScript', 'ExpressJS', 'EJS'],
    link: 'https://github.com/sarthak-sharma31/Crypto-Tracker',
  },
  {
    title: 'Text Utility',
    company: 'Personal Project',
    description:
      'A React-based text tool to modify input—convert case, remove spaces, copy text, and view live word/character count. Built with component-based structure and state management.',
    skills: ['ReactJS', 'JavaScript', 'CSS', 'Clipboard API', 'State Management'],
    link: 'https://text-mod.netlify.app/',
  },
  {
    title: 'Chatbot',
    company: 'Personal Project',
    description:
      'A basic web chatbot using vanilla JS that responds to predefined questions. Showcases simple logic, DOM manipulation, and a clean, responsive UI.',
    skills: ['HTML', 'CSS', 'JavaScript', 'DOM Manipulation', 'Conditional Logic'],
    link: 'https://sarthak-chatbot.netlify.app/',
  },
  {
    title: 'NewsMonkey',
    company: 'Personal Project',
    description:
      'A React-based news app that fetches top headlines via NewsAPI. Features paginated browsing, article previews, and external links, with Bootstrap styling and loading indicators.',
    skills: ['ReactJS', 'JavaScript', 'Bootstrap', 'NewsAPI', 'API Integration', 'Pagination', 'Class Components'],
    link: 'https://github.com/sarthak-sharma31/News-Monkey',
  },
  {
    title: 'Music Player',
    company: 'Personal Project',
    description:
      'A simple Spotify clone using HTML, CSS, and JS. Features a custom audio player with playlist, real-time UI updates, and basic media controls using pure DOM manipulation.',
    skills: ['HTML', 'CSS', 'JavaScript', 'DOM Manipulation', 'Audio', 'Event Handling', 'Media Controls'],
    link: 'https://github.com/sarthak-sharma31/Spotify-Clone',
  },
]

const DEFAULT_VISIBLE = 4

export default function Projects() {
  const [showAll, setShowAll] = useState(false)

  const visible = showAll ? projects : projects.slice(0, DEFAULT_VISIBLE)

  const handleToggle = () => {
    if (showAll) {
      // Scroll back to section top when collapsing
      const el = document.getElementById('projects')
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 70
        window.scrollTo({ top, behavior: 'smooth' })
      }
    }
    setShowAll(p => !p)
  }

  return (
    <>
      <section id="projects" className="projects-section">
        <h2 className="projects-heading">PROJECTS</h2>
        <p className="projects-subheading">Things I've Built</p>

        <div className="projects-list">
          {visible.map((p, i) => (
            <div
              key={p.title}
              className="project-row"
              style={{ '--row-delay': `${(i % DEFAULT_VISIBLE) * 0.12}s` }}
            >
              <div className="project-number">{String(i + 1).padStart(2, '0')}</div>

              <a
                href={p.link}
                target="_blank"
                rel="noreferrer"
                className="project-card-link"
              >
                <div className="project-card">
                  <div className="project-title">{p.title}</div>
                  <div className="project-company">@ {p.company}</div>
                  <p className="project-desc">{p.description}</p>
                  <div className="skills-row">
                    {p.skills.map((s) => (
                      <span key={s} className="skill-tag">{s}</span>
                    ))}
                  </div>
                </div>

                <svg
                  className="project-link-arrow"
                  width="18" height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </a>
            </div>
          ))}
        </div>

        {/* Toggle button */}
        <div
          className="projects-toggle-wrap"
          style={{ '--fade-display': showAll ? 'none' : 'block' }}
        >
          <button
            className={`projects-toggle-btn ${showAll ? 'open' : ''}`}
            onClick={handleToggle}
          >
            {showAll ? 'SHOW LESS' : 'SHOW MORE'}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
          <span className="projects-count">
            Showing <span>{visible.length}</span> of <span>{projects.length}</span> projects
          </span>
        </div>
      </section>
    </>
  )
}