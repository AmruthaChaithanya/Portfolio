import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
}

export function SectionHeader({ tag, title, desc, highlight }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div ref={ref} variants={sectionVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
      <span className="section-tag">{tag}</span>
      <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(2rem,4vw,2.8rem)', lineHeight: 1.1, marginBottom: '1rem' }}>
        {title} <span className="gradient-text">{highlight}</span>
      </h2>
      <p style={{ color: 'var(--muted)', maxWidth: 520, fontSize: '1.05rem' }}>{desc}</p>
    </motion.div>
  )
}

export function FadeInWhenVisible({ children, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  )
}
