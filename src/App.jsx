import { useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Github,
  Layers,
  Linkedin,
  Mail,
  Sparkles,
  Terminal,
} from 'lucide-react'
import Scene3D from './components/Scene3D'
import { COMPETENCIES, PROFILE, PROJECTS, SKILL_GROUPS } from './data/portfolioData'

function TiltCard({ children, accent }) {
  const [transform, setTransform] = useState('')

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTransform(
      `perspective(900px) rotateX(${(-y * 9).toFixed(2)}deg) rotateY(${(x * 9).toFixed(
        2
      )}deg) translateY(-4px)`
    )
  }

  const handleLeave = () => {
    setTransform('')
  }

  return (
    <article
      className="project-card"
      style={{
        transform,
        '--card-accent': accent,
      }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </article>
  )
}

export default function App() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <div className="app-shell">
      <Scene3D />

      <header className="navbar">
        <a href="#top" className="brand">
          <span className="brand-dot" />
          <span>{PROFILE.name}</span>
        </a>
        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="nav-cta"
          >
            <Github size={16} />
            <span>GitHub</span>
          </a>
        </nav>
      </header>

      <main id="top" className="content">
        <section className="hero">
          <div className="hero-badge">
            <Sparkles size={14} />
            <span>Available for exciting builds &amp; collaborations</span>
          </div>
          <h1>
            Hi, I&apos;m <span className="gradient-text">{PROFILE.name}</span>.
          </h1>
          <p className="hero-role">{PROFILE.role}</p>
          <p className="hero-tagline">{PROFILE.tagline}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn-primary">
              <span>Explore 3D Showcase</span>
              <ArrowUpRight size={18} />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              <Github size={18} />
              <span>@{PROFILE.handle}</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              <Linkedin size={18} />
              <span>LinkedIn</span>
            </a>
          </div>
        </section>

        <section id="about" className="section">
          <div className="section-header">
            <span className="section-eyebrow">
              <Terminal size={14} />
              About &amp; Stack
            </span>
            <h2>Engineering meets intelligent design</h2>
          </div>

          <div className="about-grid">
            <div className="glass-panel">
              <p className="about-bio">{PROFILE.bio}</p>
              <div className="stats-row">
                <div className="stat">
                  <span className="stat-value">11+</span>
                  <span className="stat-label">Public Repos</span>
                </div>
                <div className="stat">
                  <span className="stat-value">Full-Stack</span>
                  <span className="stat-label">Web &amp; Python</span>
                </div>
                <div className="stat">
                  <span className="stat-value">AI / ML</span>
                  <span className="stat-label">NLP &amp; Classifiers</span>
                </div>
              </div>
            </div>

            <div className="glass-panel">
              <h3 className="panel-title">
                <Layers size={18} />
                <span>Skills &amp; Tech Stack</span>
              </h3>
              <div className="skill-groups">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.title} className="skill-group">
                    <span className="skill-group-title">{group.title}</span>
                    <div className="skill-chips">
                      {group.items.map((item) => (
                        <span key={item} className="skill-chip">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="competencies-block">
                <span className="skill-group-title">Core Competencies</span>
                <div className="skill-chips">
                  {COMPETENCIES.map((item) => (
                    <span key={item} className="skill-chip skill-chip-muted">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="section-header">
            <span className="section-eyebrow">
              <Code2 size={14} />
              Selected Work
            </span>
            <h2>Featured Projects</h2>
          </div>

          <div className="projects-grid">
            {PROJECTS.map((project) => (
              <TiltCard key={project.id} accent={project.accent}>
                <div className="card-top">
                  <span className="card-subtitle">{project.subtitle}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>

                <div className="card-bottom">
                  <div className="tag-list">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="card-links">
                    <a href={project.github} target="_blank" rel="noreferrer">
                      <Github size={15} />
                      <span>Code</span>
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="live-link"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="glass-panel contact-panel">
            <span className="section-eyebrow">
              <Mail size={14} />
              Get in touch
            </span>
            <h2>Let&apos;s build something together</h2>
            <p>
              Whether you have a project idea, internship or full-stack opportunity, or
              just want to connect, my inbox is open.
            </p>
            <div className="contact-actions">
              <a href={`mailto:${PROFILE.email}`} className="btn-primary">
                <Mail size={17} />
                <span>{PROFILE.email}</span>
              </a>
              <button type="button" onClick={copyEmail} className="btn-secondary">
                {copied ? <Check size={17} /> : <Copy size={17} />}
                <span>{copied ? 'Copied!' : 'Copy Email'}</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} {PROFILE.name} · Built with React &amp; Three.js
        </p>
      </footer>
    </div>
  )
}
