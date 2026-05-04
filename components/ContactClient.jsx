'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import ScrollReveal from './ScrollReveal';

const ease = [0.22, 1, 0.36, 1];

const contacts = [
  { label: 'Email',    value: 'rajeshmm5321@gmail.com',           href: 'mailto:rajeshmm5321@gmail.com',              note: 'Best way to reach me — I reply within a day.' },
  { label: 'LinkedIn', value: 'linkedin.com/in/rajeshmmysoremath', href: 'https://linkedin.com/in/rajeshmmysoremath',  note: 'Work history and full profile.' },
  { label: 'Phone',    value: '+91 84311 57174',                   href: 'tel:+918431157174',                          note: 'Available during IST hours.' },
];

export default function ContactClient() {
  return (
    <>
      <section style={{ maxWidth: '1320px', margin: '0 auto', padding: 'clamp(88px,11vh,130px) clamp(20px,4vw,40px) 0' }}>
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.62, ease }}>
          <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '14px' }}>Contact</p>
          <h1 style={{
            fontFamily: 'var(--font-cormorant)', color: 'var(--ink)',
            fontSize: 'clamp(3rem,8.5vw,7.5rem)', lineHeight: 0.92, letterSpacing: '-0.03em',
            fontStyle: 'italic', fontWeight: 400, marginBottom: '22px',
          }}>
            Get in touch.
          </h1>
          <p className="t-body" style={{ color: 'var(--muted)', maxWidth: '360px', lineHeight: 1.78, marginBottom: '44px' }}>
            Open to full-time roles, contract projects, or just a conversation
            about UX. I typically respond within a day.
          </p>
        </motion.div>
      </section>

      <section style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 clamp(20px,4vw,40px) clamp(56px,7vw,96px)' }}>
        <div style={{ borderTop: '1px solid var(--rule)', transition: 'border-color 0.4s' }}>
          {contacts.map(({ label, value, href, note }, i) => (
            <ScrollReveal key={label} delay={i * 0.07}>
              <a href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: 'clamp(22px,3vw,32px) clamp(20px,4vw,40px)',
                  margin: '0 clamp(-20px,-4vw,-40px)',
                  borderBottom: '1px solid var(--rule)',
                  textDecoration: 'none',
                  transition: 'background 0.3s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--sheet)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <div>
                  <p className="t-label" style={{ color: 'var(--muted)', opacity: 0.65, marginBottom: '5px' }}>{label}</p>
                  <p style={{
                    fontFamily: 'var(--font-cormorant)',
                    fontSize: 'clamp(1.1rem,2.8vw,2.125rem)',
                    fontWeight: 500, letterSpacing: '-0.022em',
                    color: 'var(--ink)', lineHeight: 1, marginBottom: '5px',
                    transition: 'color 0.22s',
                  }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--ink)'}
                  >
                    {value}
                  </p>
                  <p className="t-xs" style={{ color: 'var(--muted)', opacity: 0.6 }}>{note}</p>
                </div>
                <motion.span
                  style={{ fontSize: '18px', color: 'var(--muted)', flexShrink: 0, marginLeft: '16px' }}
                  whileHover={{ x: 3, y: -3 }} transition={{ duration: 0.18 }}>
                  ↗
                </motion.span>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section style={{ borderTop: '1px solid var(--rule)', background: 'var(--sheet)', transition: 'background 0.4s, border-color 0.4s' }}>
        <div style={{
          maxWidth: '1320px', margin: '0 auto',
          padding: 'clamp(18px,2.5vw,28px) clamp(20px,4vw,40px)',
          display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px',
        }}>
          <ScrollReveal>
            <p className="t-sm" style={{ color: 'var(--muted)' }}>
              Based in{' '}
              <strong style={{ color: 'var(--ink)', fontWeight: 600 }}>Bengaluru, India</strong>.
              {' '}Working remotely from Davangere. Available for remote work globally.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.07}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#4ADE80', animation: 'blink 2s ease-in-out infinite' }} />
              <p className="t-xs" style={{ color: 'var(--muted)' }}>Open to new opportunities</p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
