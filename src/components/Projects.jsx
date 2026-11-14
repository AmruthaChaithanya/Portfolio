import { useState } from 'react'
import { Github, ExternalLink } from 'lucide-react'
import { SectionHeader, FadeInWhenVisible } from './Shared'

const PROJECTS = [
  {
    icon: '✈️',
    title: 'Travel Ticket Booking System',
    gradient: 'linear-gradient(135deg, #34d399, #38bdf8)',
    desc: 'End to end travel booking platform supporting flight, bus, and train reservations with real time seat availability and payment flow.',
    tech: ['React', 'Django', 'PostgreSQL', 'Python', 'REST API'],
    filter: 'fullstack',
    github: 'https://github.com/AmruthaChaithanya/Travel_backend',
    //live: 'https://travel-frontend-six-mu.vercel.app/',//
  },
  {
    icon: '🌤️',
    title: 'Weather App',
    gradient: 'linear-gradient(135deg, #f59e0b, #34d399)',
    desc: 'Real time weather application consuming OpenWeatherMap API with location search, 5 day forecast, and beautiful animated UI.',
    tech: ['React', 'Vite', 'Django', 'REST API', 'CSS3'],
    filter: 'frontend',
    github: 'https://github.com/AmruthaChaithanya/Weather_backend',
    //live: 'https://weather-frontend-blue-nine.vercel.app/',//
  },
  {
    icon: '📊',
    title: 'Student Tracker System',
    gradient: 'linear-gradient(135deg, #818cf8, #f472b6)',
    desc: 'Academic tracking system for monitoring student performance, attendance, and grades with role-based access for teachers and students.',
    tech: ['FAST Api', 'Python', 'MySQL', 'HTML/CSS'],
    filter: 'backend',
    github: 'https://github.com/AmruthaChaithanya/Student-Activity-Tracker',
    //live: '#',//
  },
]

export default function Projects() {
  const [filter, setFilter] = useState('all')

  const filters = ['all', 'frontend', 'backend', 'fullstack']

  const shown =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter(p => p.filter === filter)

  return (
    <section
      id="projects"
      style={{ padding: '7rem 0', position: 'relative', zIndex: 1 }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: '0 auto',
          padding: '0 2rem',
        }}
      >
        <SectionHeader
          tag="Projects"
          title="Things I've"
          highlight="Built"
          desc="A selection of projects that showcase my skills across the full stack."
        />

        <div
          style={{
            display: 'flex',
            gap: '0.75rem',
            flexWrap: 'wrap',
            margin: '2rem 0 2.5rem',
          }}
        >
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: '0.45rem 1.1rem',
                borderRadius: 20,
                cursor: 'pointer',
                fontFamily: 'var(--font-body)',
                border: '1px solid',
                fontSize: '0.85rem',
                fontWeight: 500,
                transition: 'all 0.2s',
                borderColor:
                  filter === f
                    ? 'var(--accent)'
                    : 'var(--glass-border)',
                background:
                  filter === f
                    ? 'rgba(56,189,248,0.1)'
                    : 'var(--glass)',
                color:
                  filter === f
                    ? 'var(--accent)'
                    : 'var(--muted)',
              }}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {shown.map((p, i) => (
            <FadeInWhenVisible key={p.title} delay={i * 0.08}>
              <div
                style={{
                  background: 'var(--glass)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: 18,
                  overflow: 'hidden',
                  transition: 'all 0.35s',
                  cursor: 'default',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-6px)'
                  e.currentTarget.style.borderColor =
                    'rgba(56,189,248,0.3)'
                  e.currentTarget.style.boxShadow =
                    '0 24px 60px rgba(56,189,248,0.1)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'none'
                  e.currentTarget.style.borderColor =
                    'var(--glass-border)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <div
                  style={{
                    height: 180,
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: p.gradient,
                      opacity: 0.15,
                    }}
                  />

                  <div
                    style={{
                      fontSize: '3.5rem',
                      position: 'relative',
                      zIndex: 1,
                      filter:
                        'drop-shadow(0 0 20px rgba(56,189,248,0.5))',
                    }}
                  >
                    {p.icon}
                  </div>
                </div>

                <div style={{ padding: '1.5rem' }}>
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: '1.15rem',
                      marginBottom: '0.5rem',
                    }}
                  >
                    {p.title}
                  </div>

                  <div
                    style={{
                      color: 'var(--muted)',
                      fontSize: '0.88rem',
                      marginBottom: '1.2rem',
                      lineHeight: 1.7,
                    }}
                  >
                    {p.desc}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '0.4rem',
                      marginBottom: '1.2rem',
                    }}
                  >
                    {p.tech.map(t => (
                      <span
                        key={t}
                        style={{
                          background: 'rgba(56,189,248,0.08)',
                          border:
                            '1px solid rgba(56,189,248,0.15)',
                          color: 'var(--accent)',
                          borderRadius: 6,
                          padding: '0.2rem 0.6rem',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        color: 'var(--muted)',
                        textDecoration: 'none',
                        padding: '0.4rem 0.8rem',
                        borderRadius: 8,
                        border: '1px solid var(--glass-border)',
                        background: 'var(--glass)',
                        transition: 'color 0.2s',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.color =
                          'var(--accent)'
                        e.currentTarget.style.borderColor =
                          'rgba(56,189,248,0.3)'
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.color =
                          'var(--muted)'
                        e.currentTarget.style.borderColor =
                          'var(--glass-border)'
                      }}
                    >
                      <Github size={14} /> GitHub
                    </a>

                    {p.live !== '#' && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          fontSize: '0.82rem',
                          fontWeight: 600,
                          color: 'var(--muted)',
                          textDecoration: 'none',
                          padding: '0.4rem 0.8rem',
                          borderRadius: 8,
                          border: '1px solid var(--glass-border)',
                          background: 'var(--glass)',
                          transition: 'color 0.2s',
                        }}
                        onMouseEnter={e => {
                          e.currentTarget.style.color =
                            'var(--accent)'
                          e.currentTarget.style.borderColor =
                            'rgba(56,189,248,0.3)'
                        }}
                        onMouseLeave={e => {
                          e.currentTarget.style.color =
                            'var(--muted)'
                          e.currentTarget.style.borderColor =
                            'var(--glass-border)'
                        }}
                      >
                        <ExternalLink size={14} /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </FadeInWhenVisible>
          ))}
        </div>
      </div>
    </section>
  )
}
