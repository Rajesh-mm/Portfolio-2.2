'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import ProjectThumbnail from './ProjectThumbnail';
import ScrollReveal from './ScrollReveal';
import { projects } from '@/lib/projects';

const ease = [0.22, 1, 0.36, 1];

function CsSection({ id, label, heading, children }) {
  return (
    <section id={id} style={{ borderTop: '1px solid var(--rule)', paddingTop: '44px', transition: 'border-color 0.4s' }}>
      {label && <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '6px' }}>{label}</p>}
      {heading && (
        <h2 style={{
          fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(1.2rem,2.4vw,1.875rem)',
          fontWeight: 500, letterSpacing: '-0.022em', color: 'var(--ink)',
          lineHeight: 1.1, marginBottom: '16px', transition: 'color 0.4s',
        }}>
          {heading}
        </h2>
      )}
      {children}
    </section>
  );
}

export default function CaseStudyContent({ project }) {
  const idx  = projects.findIndex(function(p) { return p.id === project.id; });
  const prev = idx > 0 ? projects[idx - 1] : null;
  const next = idx < projects.length - 1 ? projects[idx + 1] : null;

  return (
    <>
      {/* Dark hero */}
      <section style={{
        background: project.colorBg,
        paddingTop: 'clamp(80px,10vh,120px)', paddingBottom: '44px',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.03,
          backgroundImage:
            'repeating-linear-gradient(0deg,#fff 0,#fff 1px,transparent 1px,transparent 52px),' +
            'repeating-linear-gradient(90deg,#fff 0,#fff 1px,transparent 1px,transparent 52px)',
        }} />

        <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 clamp(20px,4vw,40px)', position: 'relative' }}>
          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, ease }}>
            <Link href="/work" style={{
              display: 'inline-flex', alignItems: 'center', gap: '7px',
              fontSize: '.6875rem', fontWeight: 600, color: 'rgba(255,255,255,0.42)',
              textDecoration: 'none', marginBottom: '28px',
              transition: 'color 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.8)'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.42)'}
            >
              ← All Work
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.07, ease }}
            className="t-label" style={{ color: project.colorAccent, marginBottom: '12px' }}
          >
            {project.category}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, delay: 0.12, ease }}
            style={{
              fontFamily: 'var(--font-cormorant)', fontWeight: 600,
              fontSize: 'clamp(2rem,5vw,4rem)', lineHeight: 1.0, letterSpacing: '-0.03em',
              color: '#fff', marginBottom: '10px',
            }}
          >
            {project.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.18, ease }}
            className="t-sm" style={{ color: 'rgba(255,255,255,0.45)', maxWidth: '500px', marginBottom: '32px' }}
          >
            {project.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.44, delay: 0.25, ease }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: 'clamp(20px,3vw,36px)', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '22px' }}
          >
            {[
              { label: 'Role',     value: project.role },
              { label: 'Company',  value: project.company },
              { label: 'Timeline', value: project.timeline },
              { label: 'Team',     value: project.team },
              { label: 'Tools',    value: project.tools.join(' · ') },
              { label: 'Status',   value: project.status },
            ].map(({ label, value }) => (
              <div key={label}>
                <p className="t-label" style={{ color: 'rgba(255,255,255,0.3)', marginBottom: '4px' }}>{label}</p>
                <p className="t-xs" style={{ color: 'rgba(255,255,255,0.78)', fontWeight: 600 }}>{value}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Thumbnail */}
      <motion.div
        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.58, delay: 0.3, ease }}
        style={{ maxWidth: '1320px', margin: '0 auto', padding: 'clamp(24px,4vw,40px) clamp(20px,4vw,40px) 0' }}
      >
        <div style={{ borderRadius: '14px', overflow: 'hidden', border: '1px solid var(--rule)', aspectRatio: '16/7', transition: 'border-color 0.4s' }}>
          <ProjectThumbnail projectId={project.id} />
        </div>
      </motion.div>

      {/* Body */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: 'clamp(36px,5vw,56px) clamp(20px,4vw,40px) clamp(56px,8vw,96px)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'clamp(120px,15%,170px) 1fr', gap: '52px' }} className="cs-body-grid">

          {/* Sticky TOC */}
          <aside>
            <nav style={{ position: 'sticky', top: '76px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
              {['Overview','Context','Pain Points','Decisions','Process','Outcome'].map(s => (
                <a key={s} href={`#cs${s.replace(' ','')}`}
                  className="ul-link t-xs"
                  style={{ color: 'var(--muted)', textDecoration: 'none', padding: '5px 0', transition: 'color 0.2s' }}>
                  {s}
                </a>
              ))}
            </nav>
          </aside>

          {/* Content */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '44px' }}>

            <ScrollReveal>
              <CsSection id="csOverview" label="Overview" heading="What this project was">
                <p className="t-body" style={{ color: 'var(--muted)' }}>{project.overview}</p>
              </CsSection>
            </ScrollReveal>

            <ScrollReveal>
              <CsSection id="csContext" label="Context" heading={project.context.split('.')[0] + '.'}>
                <p className="t-body" style={{ color: 'var(--muted)' }}>{project.context}</p>
              </CsSection>
            </ScrollReveal>

            <ScrollReveal>
              <CsSection id="csPainPoints" label="Pain Points" heading="Where users were losing time">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))', gap: '10px' }}>
                  {project.painPoints.map(({ title, body }, i) => (
                    <div key={title} style={{ border: '1px solid var(--rule)', borderRadius: '12px', padding: '16px', background: 'var(--bg)', transition: 'background 0.4s, border-color 0.4s' }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '7px' }}>
                        <span className="t-label" style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '1px' }}>0{i+1}</span>
                        <p className="t-sm" style={{ fontWeight: 600, color: 'var(--ink)' }}>{title}</p>
                      </div>
                      <p className="t-xs" style={{ color: 'var(--muted)', lineHeight: 1.65, paddingLeft: '20px' }}>{body}</p>
                    </div>
                  ))}
                </div>
              </CsSection>
            </ScrollReveal>

            <ScrollReveal>
              <CsSection id="csDecisions" label="Design Decisions" heading="What I decided, and why">
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  {project.decisions.map(({ decision, rationale }) => (
                    <div key={decision} style={{
                      display: 'grid', gridTemplateColumns: 'clamp(140px,35%,200px) 1fr', gap: '16px',
                      borderBottom: '1px solid var(--rule)', padding: '16px 0',
                      transition: 'border-color 0.4s',
                    }}>
                      <p className="t-sm" style={{ fontWeight: 600, color: 'var(--ink)', lineHeight: 1.4 }}>{decision}</p>
                      <p className="t-xs" style={{ color: 'var(--muted)', lineHeight: 1.7 }}>{rationale}</p>
                    </div>
                  ))}
                </div>
              </CsSection>
            </ScrollReveal>

            <ScrollReveal>
              <CsSection id="csProcess" label="Design Process" heading="How I worked through it">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,150px),1fr))', gap: '8px', marginBottom: '20px' }}>
                  {project.process.map(({ step, label, detail }) => (
                    <div key={step} className="proc-step">
                      <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '5px', opacity: 0.65 }}>{step}</p>
                      <p className="t-sm" style={{ fontWeight: 600, color: 'var(--ink)', marginBottom: '5px' }}>{label}</p>
                      <p className="t-xs" style={{ color: 'var(--muted)', lineHeight: 1.55 }}>{detail}</p>
                    </div>
                  ))}
                </div>
                <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--rule)', aspectRatio: '16/7', transition: 'border-color 0.4s' }}>
                  <ProjectThumbnail projectId={project.id} />
                </div>
              </CsSection>
            </ScrollReveal>

            {project.insight && (
              <ScrollReveal>
                <div style={{ borderTop: '1px solid var(--rule)', paddingTop: '44px', transition: 'border-color 0.4s' }}>
                  <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '10px' }}>Key Insight</p>
                  <div className="callout">
                    <p className="t-label" style={{ color: 'var(--accent)', marginBottom: '7px' }}>From the project</p>
                    <p className="t-sm" style={{ color: 'var(--ink)', lineHeight: 1.72 }}>
                      {'\u201C'}{project.insight}{'\u201D'}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            )}

            <ScrollReveal>
              <section id="csOutcome" style={{
                borderTop: '1px solid var(--rule)', paddingTop: '44px',
                background: 'var(--sheet)', borderRadius: '14px',
                padding: '24px', transition: 'background 0.4s, border-color 0.4s',
              }}>
                <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '7px' }}>Outcome</p>
                <h2 style={{
                  fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(1.2rem,2.4vw,1.875rem)',
                  fontWeight: 500, letterSpacing: '-0.022em', color: 'var(--ink)',
                  lineHeight: 1.1, marginBottom: '16px',
                }}>
                  What was delivered
                </h2>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '9px', marginBottom: '16px' }}>
                  {project.outcomePoints.map((pt, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                      <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--accent)', flexShrink: 0, marginTop: '6px' }} />
                      <span className="t-sm" style={{ color: 'var(--muted)' }}>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                  {project.tags.map(t => <span key={t} className="chip">{t}</span>)}
                </div>
              </section>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* Prev / Next */}
      <div style={{ borderTop: '1px solid var(--rule)', transition: 'border-color 0.4s' }}>
        <div style={{
          maxWidth: '1320px', margin: '0 auto',
          padding: '0 clamp(20px,4vw,40px)',
          display: 'grid', gridTemplateColumns: '1fr 1fr',
        }}>
          {prev ? (
            <Link href={`/case-studies/${prev.id}`} style={{
              textDecoration: 'none', display: 'flex', flexDirection: 'column',
              gap: '5px', padding: 'clamp(24px,3vw,36px) clamp(16px,3vw,32px) clamp(24px,3vw,36px) 0',
              borderRight: '1px solid var(--rule)',
            }}>
              <span className="t-label" style={{ color: 'var(--muted)' }}>← Previous</span>
              <span style={{
                fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(1rem,2vw,1.375rem)',
                fontWeight: 500, color: 'var(--ink)', letterSpacing: '-0.02em',
                transition: 'color 0.22s',
              }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--ink)'}
              >{prev.title}</span>
            </Link>
          ) : <div />}
          {next ? (
            <Link href={`/case-studies/${next.id}`} style={{
              textDecoration: 'none', display: 'flex', flexDirection: 'column',
              gap: '5px', padding: 'clamp(24px,3vw,36px) 0 clamp(24px,3vw,36px) clamp(16px,3vw,32px)',
              textAlign: 'right',
            }}>
              <span className="t-label" style={{ color: 'var(--muted)' }}>Next →</span>
              <span style={{
                fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(1rem,2vw,1.375rem)',
                fontWeight: 500, color: 'var(--ink)', letterSpacing: '-0.02em',
                transition: 'color 0.22s',
              }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--ink)'}
              >{next.title}</span>
            </Link>
          ) : <div />}
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .cs-body-grid { grid-template-columns: 1fr !important; }
          .cs-body-grid > aside { display: none !important; }
        }
      `}</style>
    </>
  );
}
