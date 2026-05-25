import { useState, useEffect } from 'react'
import { ChevronUp } from 'lucide-react'

export default function ScrollTop() {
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
        zIndex: 50, boxShadow: '0 4px 20px rgba(56,189,248,0.3)', transition: 'all 0.3s',
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'none' }}
    >
      <ChevronUp size={20} />
    </button>
  )
}
