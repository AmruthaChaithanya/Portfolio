import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const links = ['home', 'about', 'skills', 'projects', 'experience', 'contact']

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '1rem 2rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        backdropFilter: 'blur(20px)',
        background: scrolled ? 'rgba(6,9,18,0.95)' : 'rgba(6,9,18,0.8)',
        borderBottom: '1px solid var(--glass-border)',
        transition: 'background 0.3s',
      }}
    >
      <div
        className="gradient-text cursor-pointer text-2xl font-black"
        style={{ fontFamily: 'var(--font-display)' }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        AC
      </div>

      <ul className="hidden md:flex gap-8 list-none">
        {links.map(l => (
          <li key={l}>
            <a
              href={`#${l}`}
              style={{
                color: 'var(--muted)', textDecoration: 'none', fontSize: '0.9rem',
                fontWeight: 500, letterSpacing: '0.02em', transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--accent)'}
              onMouseLeave={e => e.target.style.color = 'var(--muted)'}
            >
              {l.charAt(0).toUpperCase() + l.slice(1)}
            </a>
          </li>
        ))}
      </ul>

      <button
        className="md:hidden bg-transparent border-0 cursor-pointer"
        style={{ color: 'var(--text)' }}
        onClick={() => setOpen(o => !o)}
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{
              position: 'absolute', top: '100%', left: 0, right: 0,
              background: 'rgba(6,9,18,0.98)',
              borderBottom: '1px solid var(--glass-border)',
              padding: '1rem 2rem', listStyle: 'none', display: 'flex',
              flexDirection: 'column', gap: 0,
            }}
          >
            {links.map(l => (
              <li key={l} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                <a
                  href={`#${l}`}
                  onClick={() => setOpen(false)}
                  style={{
                    display: 'block', padding: '0.75rem 0',
                    color: 'var(--muted)', textDecoration: 'none', fontWeight: 500,
                  }}
                >
                  {l.charAt(0).toUpperCase() + l.slice(1)}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
