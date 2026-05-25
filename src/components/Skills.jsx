import { SectionHeader, FadeInWhenVisible } from './Shared'

const CATEGORIES = [
  { icon: '⚛️', title: 'Frontend', skills: ['React.js', 'Vite', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { icon: '🐍', title: 'Backend', skills: ['Python', 'Django', 'Django REST Framework', 'FastAPI'] },
  { icon: '🗄️', title: 'Database', skills: ['PostgreSQL', 'MySQL', 'SQLite'] },
  { icon: '🛠️', title: 'Tools', skills: ['Git', 'GitHub', 'GitLab', 'Postman', 'VS Code'] },
]

export default function Skills() {
  return (
    <section id="skills" style={{
      padding: '7rem 0', position: 'relative', zIndex: 1,
      background: 'linear-gradient(180deg, transparent, rgba(13,18,33,0.5), transparent)',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 2rem' }}>
        <SectionHeader tag="Skills" title="My" highlight="Tech Stack" desc="Technologies and tools I use to build exceptional web experiences." />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginTop: '3rem' }}>
          {CATEGORIES.map((cat, i) => (
            <FadeInWhenVisible key={cat.title} delay={i * 0.1}>
              <div style={{
                background: 'var(--glass)', border: '1px solid var(--glass-border)',
                borderRadius: 16, padding: '1.5rem', transition: 'all 0.3s',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(56,189,248,0.3)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--glass-border)'; e.currentTarget.style.transform = 'none' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.2rem', paddingBottom: '1rem', borderBottom: '1px solid var(--glass-border)' }}>
                  <div style={{ width: 38, height: 38, borderRadius: 10, background: 'rgba(56,189,248,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>{cat.icon}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>{cat.title}</div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {cat.skills.map(s => (
                    <div key={s} style={{
                      background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)',
                      borderRadius: 8, padding: '0.35rem 0.75rem', fontSize: '0.82rem', color: 'var(--muted)',
                      cursor: 'default', transition: 'all 0.2s',
                    }}
                      onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.borderColor = 'rgba(56,189,248,0.4)' }}
                      onMouseLeave={e => { e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.borderColor = 'var(--glass-border)' }}
                    >{s}</div>
                  ))}
                </div>
              </div>
            </FadeInWhenVisible>
          ))}
        </div>
      </div>
    </section>
  )
}
