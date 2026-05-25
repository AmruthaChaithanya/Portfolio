import { useState } from 'react'
import {
  Linkedin,
  Github,
  Instagram,
  Mail,
} from 'lucide-react'
import { SectionHeader, FadeInWhenVisible } from './Shared'

const SOCIALS = [
  {
    Icon: Linkedin,
    name: 'LinkedIn',
    handle: '/in/amrutha-chaithanya-c-c-534330372',
    url: 'https://www.linkedin.com/in/amrutha-chaithanya-c-c-534330372',
    color: '#0077b5',
    bg: '#0077b520',
  },
  {
    Icon: Github,
    name: 'GitHub',
    handle: '/AmruthaChaithanya',
    url: 'https://github.com/AmruthaChaithanya',
    color: '#e0e0e0',
    bg: '#e0e0e010',
  },
  {
    Icon: Instagram,
    name: 'Instagram',
    handle: '@amrutha_chaithanya',
    url: 'https://www.instagram.com/amrutha_chaithanya/',
    color: '#e1306c',
    bg: '#e1306c20',
  },
  {
    Icon: Mail,
    name: 'Email',
    handle: 'amruthachaithanyacc@email.com',
    url: 'mailto:amruthachaithanyacc@email.com',
    color: '#38bdf8',
    bg: '#38bdf820',
  },
]

export default function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <section
      id="contact"
      style={{
        padding: '7rem 0 5rem',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: '0 auto',
          padding: '0 2rem',
        }}
      >
        <SectionHeader
          tag="Contact"
          title="Let's"
          highlight="Connect"
          desc="Open to opportunities, collaborations, or just a friendly tech chat!"
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '3rem',
            marginTop: '3rem',
            alignItems: 'start',
          }}
        >
          <FadeInWhenVisible delay={0.1}>
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  marginBottom: '1rem',
                }}
              >
                Find me on
              </div>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                }}
              >
                {SOCIALS.map(
                  ({ Icon, name, handle, url, color, bg }) => (
                    <a
                      key={name}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        padding: '0.9rem 1.1rem',
                        background: 'var(--glass)',
                        border: '1px solid var(--glass-border)',
                        borderRadius: 12,
                        textDecoration: 'none',
                        color: 'var(--text)',
                        transition: 'all 0.25s',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = color
                        e.currentTarget.style.transform =
                          'translateX(4px)'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor =
                          'var(--glass-border)'
                        e.currentTarget.style.transform = 'none'
                      }}
                    >
                      <div
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: 8,
                          background: bg,
                          color,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={18} />
                      </div>

                      <div>
                        <div
                          style={{
                            fontWeight: 600,
                            fontSize: '0.9rem',
                          }}
                        >
                          {name}
                        </div>

                        <div
                          style={{
                            fontSize: '0.78rem',
                            color: 'var(--muted)',
                          }}
                        >
                          {handle}
                        </div>
                      </div>
                    </a>
                  )
                )}
              </div>
            </div>
          </FadeInWhenVisible>
        </div>
      </div>
    </section>
  )
}