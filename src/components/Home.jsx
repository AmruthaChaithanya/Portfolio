import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Code2, Download, Mail } from 'lucide-react'

const ROLES = ['Junior Software Developer', 'Full Stack Developer', 'React Developer', 'Python Developer']

function TypingText({ words }) {
  const [idx, setIdx] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[idx % words.length]
    const speed = deleting ? 60 : 100
    const pause = (!deleting && text === word) ? 1800 : (deleting && text === '') ? 400 : speed

    const timer = setTimeout(() => {
      if (!deleting && text !== word) setText(word.slice(0, text.length + 1))
      else if (!deleting && text === word) setDeleting(true)
      else if (deleting && text !== '') setText(text.slice(0, -1))
      else { setDeleting(false); setIdx(i => i + 1) }
    }, pause)

    return () => clearTimeout(timer)
  }, [text, deleting, idx, words])

  return (
    <span>
      {text}
      <span style={{
        display: 'inline-block', width: 3, height: '1em',
        background: 'var(--accent)', marginLeft: 2,
        animation: 'blink 1s infinite', verticalAlign: 'text-bottom',
      }} />
      <style>{`@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }`}</style>
    </span>
  )
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
})

export default function Home() {
  return (
    <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: 80, position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '4rem 2rem', width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          <div>
            <motion.div {...fadeUp(0.1)}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                background: 'rgba(56,189,248,0.08)', border: '1px solid rgba(56,189,248,0.2)',
                padding: '0.4rem 1rem', borderRadius: 30, fontSize: '0.85rem', color: 'var(--accent)',
                marginBottom: '1.5rem',
              }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent3)', display: 'inline-block', animation: 'pulse 2s infinite' }} />
                Available for Opportunities
                <style>{`@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(.8)}}`}</style>
              </div>
            </motion.div>

            <motion.h1 {...fadeUp(0.2)} style={{
              fontFamily: 'var(--font-display)', fontWeight: 800, lineHeight: 1.05,
              fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', marginBottom: '0.5rem',
            }}>
              Hi, I'm <span className="gradient-text">Amrutha</span>
              <br />Chaithanya
            </motion.h1>

            <motion.p {...fadeUp(0.3)} style={{ fontSize: 'clamp(1.1rem,2.5vw,1.4rem)', color: 'var(--muted)', marginBottom: '1.5rem', fontWeight: 300 }}>
              <TypingText words={ROLES} />
            </motion.p>

            <motion.p {...fadeUp(0.4)} style={{ color: 'var(--muted)', marginBottom: '2.5rem', fontSize: '1.05rem', maxWidth: 460 }}>
              Passionate Junior Software Developer with hands on experience building end to end web applications using Django and React.
            </motion.p>

            <motion.div {...fadeUp(0.5)} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              {[
                { href: '#projects', label: 'View Projects', icon: <Code2 size={16} />, primary: true },
                { href: '#contact', label: 'Contact Me', icon: <Mail size={16} />, primary: false },
              ].map(btn => (
                <a key={btn.label} href={btn.href} style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                  padding: '0.75rem 1.5rem', borderRadius: 10,
                  fontWeight: 600, fontSize: '0.95rem', cursor: 'pointer',
                  textDecoration: 'none', transition: 'all 0.25s',
                  background: btn.primary ? 'linear-gradient(135deg, var(--accent), var(--accent2))' : 'var(--glass)',
                  color: btn.primary ? '#0d1221' : 'var(--text)',
                  border: btn.primary ? 'none' : '1px solid var(--glass-border)',
                }}>
                  {btn.icon} {btn.label}
                </a>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <div style={{
                width: 320, height: 320, borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--accent), var(--accent2), var(--accent3))',
                padding: 3, animation: 'spin 20s linear infinite',
              }}>
                <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
                <div style={{
                  width: '100%', height: '100%', borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--surface), var(--surface2))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  animation: 'spin 20s linear infinite reverse',
                }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '4rem', fontWeight: 800, color: 'var(--accent)' }}>AC</span>
                </div>
              </div>
              {[
                { style: { bottom: 30, left: -20, color: 'var(--accent3)' }, icon: '✦', text: 'Full Stack Dev' },
                { style: { top: 30, right: -20, color: 'var(--accent)' }, icon: '⚡', text: 'React + Django' },
              ].map((b, i) => (
                <div key={i} style={{
                  position: 'absolute', background: 'var(--surface)',
                  border: '1px solid var(--glass-border)', borderRadius: 12,
                  padding: '0.6rem 1rem', fontSize: '0.8rem', fontWeight: 600,
                  display: 'flex', alignItems: 'center', gap: '0.4rem',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.4)', ...b.style,
                }}>
                  <span>{b.icon}</span> {b.text}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
