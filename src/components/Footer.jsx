import { Linkedin, Github, Instagram, Mail } from 'lucide-react'

const SOCIALS = [
  { Icon: Linkedin, url: 'https://www.linkedin.com/in/amrutha-chaithanya-c-c-534330372' },
  { Icon: Github, url: 'https://github.com/AmruthaChaithanya' },
  { Icon: Instagram, url: 'https://www.instagram.com/amrutha_chaithanya/' },
  { Icon: Mail, url: 'mailto:amruthachaithanyacc@email.com' },
]

export function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--glass-border)', padding: '2.5rem 2rem',
      textAlign: 'center', color: 'var(--muted)', fontSize: '0.88rem',
      position: 'relative', zIndex: 1,
    }}>
      <span className="gradient-text" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.5rem', display: 'block', marginBottom: '1rem' }}>AC</span>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
        {SOCIALS.map(({ Icon, url }, i) => (
          <a  key={i}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: 'var(--glass)',
                border: '1px solid var(--glass-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--muted)',
                textDecoration: 'none',
                transition: 'all 0.25s',
                position: 'relative',
                zIndex: 10,
                pointerEvents: 'auto',
              }}
          >
            <Icon size={18} />
          </a>
        ))}
      </div>
      <p>Designed & Built by <span style={{ color: 'var(--accent)' }}>Amrutha Chaithanya</span></p>
      <p style={{ fontSize: '0.78rem', marginTop: '0.3rem' }}>© {new Date().getFullYear()} All rights reserved.</p>
    </footer>
  )
}

import { useState, useEffect } from 'react'
import { ChevronUp } from 'lucide-react'

export function ScrollTop() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  if (!visible) return null
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      style={{
        position: 'fixed', bottom: '2rem', right: '2rem',
        width: 44, height: 44, borderRadius: 12,
        background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
        border: 'none', cursor: 'pointer', color: '#0d1221',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1.2rem', zIndex: 50,
        boxShadow: '0 4px 20px rgba(56,189,248,0.3)', transition: 'all 0.3s',
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(56,189,248,0.4)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(56,189,248,0.3)' }}
    >
      <ChevronUp size={20} />
    </button>
  )
}

export default Footer
