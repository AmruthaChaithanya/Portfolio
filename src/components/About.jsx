import { SectionHeader, FadeInWhenVisible } from './Shared'

const highlights = [
  ['React', 'Frontend'], ['Django', 'Backend'], ['FastAPI', 'APIs'], ['PostgreSQL', 'Database'],
]

export default function About() {
  return (
    <section id="about" style={{ padding: '7rem 0', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 2rem' }}>
        <SectionHeader tag="About Me" title="Passionate about" highlight="building things" desc="A bit about who I am and what drives me forward." />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem', marginTop: '3rem', alignItems: 'center' }}>
          <FadeInWhenVisible delay={0.1}>
            <div style={{
              background: 'linear-gradient(135deg, rgba(56,189,248,0.1), rgba(129,140,248,0.1))',
              border: '1px solid var(--glass-border)', borderRadius: 20, padding: '2.5rem',
              display: 'flex', flexDirection: 'column', gap: '1.5rem',
            }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700 }}>Tech I am Working With</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {['React.js', 'Python', 'Django', 'FastAPI', 'PostgreSQL', 'REST APIs'].map(t => (
                  <div key={t} style={{
                    background: 'var(--glass)', border: '1px solid var(--glass-border)',
                    borderRadius: 20, padding: '0.4rem 0.9rem', fontSize: '0.82rem', color: 'var(--muted)',
                    display: 'flex', alignItems: 'center', gap: '0.4rem',
                  }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block' }} />{t}
                  </div>
                ))}
              </div>
              <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1rem' }}>
                <div style={{ fontSize: '0.82rem', color: 'var(--muted)', marginBottom: '0.5rem' }}>Currently focused on</div>
                <div style={{ color: 'var(--accent)', fontWeight: 600 }}>Scalable Web Applications</div>
              </div>
            </div>
          </FadeInWhenVisible>

          <FadeInWhenVisible delay={0.2}>
            <div>
              <p style={{ color: 'var(--muted)', marginBottom: '1.2rem', fontSize: '1.02rem' }}>
                I'm a passionate Full Stack Developer with hands on experience building modern web applications. My journey spans from crafting responsive React frontends to designing robust Python backends with Django.
              </p>
              <p style={{ color: 'var(--muted)', marginBottom: '1.2rem', fontSize: '1.02rem' }}>
                I enjoy working on backend development and API integration, focusing on building scalable systems and creating smooth communication between applications.
              </p>
              <p style={{ color: 'var(--muted)', marginBottom: '1.2rem', fontSize: '1.02rem' }}>
                When I'm not coding, I'm exploring new frameworks, contributing to projects, or levelling up my skills in system design.
              </p>
            </div>
          </FadeInWhenVisible>
        </div>
      </div>
    </section>
  )
}
