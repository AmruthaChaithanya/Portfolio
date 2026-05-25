// Experience.jsx
import { SectionHeader, FadeInWhenVisible } from './Shared'
export default function Experience() {
  return (
    <section id="experience" style={{ padding: '7rem 0', position: 'relative', zIndex: 1, background: 'linear-gradient(180deg, transparent, rgba(13,18,33,0.5), transparent)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 2rem' }}>
        <SectionHeader tag="Experience" title="My" highlight="Journey" desc="Professional experience that shaped my skills and engineering mindset." />
        <div style={{ marginTop: '3rem', position: 'relative' }}>
          <div style={{ position: 'absolute', left: 20, top: 0, bottom: 0, width: 2, background: 'linear-gradient(180deg, var(--accent), var(--accent2), transparent)' }} />
          <div style={{ paddingLeft: 60, paddingBottom: '3rem', position: 'relative' }}>
            <div style={{ position: 'absolute', left: 12, top: 4, width: 18, height: 18, borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent), var(--accent2))', border: '3px solid var(--bg)', boxShadow: '0 0 12px rgba(56,189,248,0.4)' }} />
            <FadeInWhenVisible>
              <div style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 16, padding: '1.75rem', marginBottom: '2rem', transition: 'all 0.3s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(56,189,248,0.3)'; e.currentTarget.style.transform = 'translateX(4px)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--glass-border)'; e.currentTarget.style.transform = 'none' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.15rem' }}>Junior Software Developer</div>
                    <div style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.95rem', marginTop: '0.2rem' }}>Techolas Technologies</div>
                  </div>
                  <div style={{ background: 'rgba(56,189,248,0.08)', border: '1px solid rgba(56,189,248,0.15)', color: 'var(--accent)', borderRadius: 20, padding: '0.25rem 0.8rem', fontSize: '0.78rem', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    April 2026 – Present
                  </div>
                </div>
                <p style={{ color: 'var(--muted)', fontSize: '0.92rem', marginBottom: '1.2rem' }}>
                  Contributed to building and maintaining a CRM application from the ground up. Implemented secure authentication systems, designed scalable CRUD operations, developed reusable React UI components, and integrated REST APIs to connect frontend with backend services. Collaborated closely with senior developers in an Agile environment.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {['React.js', 'Django', 'REST APIs', 'PostgreSQL', 'Git', 'Authentication', 'CRUD', 'Agile'].map(t => (
                    <span key={t} style={{ background: 'rgba(129,140,248,0.08)', border: '1px solid rgba(129,140,248,0.2)', color: 'var(--accent2)', borderRadius: 6, padding: '0.2rem 0.6rem', fontSize: '0.75rem', fontWeight: 500 }}>{t}</span>
                  ))}
                </div>
              </div>
            </FadeInWhenVisible>

            <FadeInWhenVisible>
              <div style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 16, padding: '1.75rem', transition: 'all 0.3s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(56,189,248,0.3)'; e.currentTarget.style.transform = 'translateX(4px)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--glass-border)'; e.currentTarget.style.transform = 'none' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.15rem' }}>Full Stack Developer Intern</div>
                    <div style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.95rem', marginTop: '0.2rem' }}>Techolas Technologies</div>
                  </div>
                  <div style={{ background: 'rgba(56,189,248,0.08)', border: '1px solid rgba(56,189,248,0.15)', color: 'var(--accent)', borderRadius: 20, padding: '0.25rem 0.8rem', fontSize: '0.78rem', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    Jun 2025 – Mar 2026
                  </div>
                </div>
                <p style={{ color: 'var(--muted)', fontSize: '0.92rem', marginBottom: '1.2rem' }}>
                  Developed secure, scalable full stack web applications using Python, Django, Django REST Framework, and React, ensuring responsive and high performance user experiences. Debugged, tested, and optimized frontend and backend components to improve application performance, functionality, and overall user experience.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {['React.js', 'Django', 'REST APIs', 'MySQL', 'Git', 'CRUD'].map(t => (
                    <span key={t} style={{ background: 'rgba(129,140,248,0.08)', border: '1px solid rgba(129,140,248,0.2)', color: 'var(--accent2)', borderRadius: 6, padding: '0.2rem 0.6rem', fontSize: '0.75rem', fontWeight: 500 }}>{t}</span>
                  ))}
                </div>
              </div>
            </FadeInWhenVisible>
          </div>
        </div>
      </div>
    </section>
  )
}
