'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import ProjectThumbnail from './ProjectThumbnail';

export default function ProjectCard({ project, index = 0, compact = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.56, delay: index * 0.07, ease: [0.22,1,0.36,1] }}
    >
      <Link href={`/case-studies/${project.id}`}
        style={{ textDecoration: 'none', display: 'block' }}
        className="card">

        <div style={{
          display: 'grid',
          gridTemplateColumns: compact ? '1fr' : 'repeat(auto-fit,minmax(min(100%,300px),1fr))',
        }}>

          {/* ── Thumbnail — overflow hidden clips zoom ── */}
          <div style={{
            overflow: 'hidden',         /* clips the scale(1.06) zoom */
            position: 'relative',
            aspectRatio: compact ? '16/10' : '16/9',
            flexShrink: 0,
          }}>
            <motion.div
              style={{ width: '100%', height: '100%' }}
              whileHover={{ scale: 1.06 }}
              transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }}
            >
              <ProjectThumbnail projectId={project.id} />
            </motion.div>

            {/* Badges */}
            <span style={{
              position: 'absolute', top: '12px', left: '14px',
              background: 'rgba(0,0,0,0.48)', backdropFilter: 'blur(6px)',
              color: 'rgba(255,255,255,0.68)', borderRadius: '99px',
              padding: '3px 10px', fontSize: '10px', fontWeight: 600,
              letterSpacing: '.1em', textTransform: 'uppercase',
              border: '1px solid rgba(255,255,255,0.12)',
            }}>
              {project.year}
            </span>
            <span style={{
              position: 'absolute', top: '12px', right: '14px',
              background: 'rgba(0,0,0,0.48)', backdropFilter: 'blur(6px)',
              color: 'rgba(255,255,255,0.68)', borderRadius: '99px',
              padding: '3px 10px', fontSize: '10px', fontWeight: 600,
              letterSpacing: '.1em', textTransform: 'uppercase',
              border: '1px solid rgba(255,255,255,0.12)',
            }}>
              {project.type}
            </span>
          </div>

          {/* ── Info panel ── */}
          {!compact && (
            <div style={{
              padding: 'clamp(20px,2.8vw,30px)',
              borderLeft: '1px solid var(--rule)',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              gap: '16px', background: 'var(--bg)',
              transition: 'background .4s, border-color .4s',
            }}>
              <div>
                {/* Number */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <span style={{
                    fontFamily: 'var(--font-cormorant)',
                    fontSize: 'clamp(32px,4.5vw,48px)',
                    fontWeight: 300, color: 'var(--rule)', lineHeight: 1,
                    letterSpacing: '-.03em', transition: 'color .35s',
                  }}>
                    {project.number}
                  </span>
                  <span className="t-label" style={{ color: 'var(--muted)', textAlign: 'right' }}>
                    {project.category}
                  </span>
                </div>

                <h3 className="t-title" style={{ color: 'var(--ink)', marginBottom: '12px', transition: 'color .3s' }}>
                  {project.title}
                </h3>

                <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '4px' }}>Problem</p>
                <p className="t-xs" style={{ color: 'var(--muted)', lineHeight: 1.65, marginBottom: '10px' }}>
                  {project.problemShort}
                </p>

                <div className="sec-rule" style={{ margin: '10px 0' }} />

                <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '4px' }}>Approach</p>
                <p className="t-xs" style={{ color: 'var(--muted)', lineHeight: 1.65 }}>
                  {project.approachShort}
                </p>
              </div>

              <div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginBottom: '10px' }}>
                  {project.tags.map(t => <span key={t} className="chip">{t}</span>)}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="t-xs" style={{ color: 'var(--muted)' }}>{project.role} · {project.timeline}</span>
                  <motion.span
                    style={{ fontSize: '13px', fontWeight: 700, color: 'var(--ink)', transition: 'color .2s' }}
                    whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                    View →
                  </motion.span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Compact footer shown on horizontal scroll cards */}
        {compact && (
          <div style={{ padding: '18px 20px', borderTop: '1px solid var(--rule)', background: 'var(--bg)', transition: 'background .4s, border-color .4s' }}>
            <span className="t-label" style={{ color: 'var(--muted)', marginBottom: '5px', display: 'block' }}>{project.number} — {project.category}</span>
            <h3 className="t-title" style={{ color: 'var(--ink)', marginBottom: '6px' }}>{project.title}</h3>
            <p className="t-xs" style={{ color: 'var(--muted)', lineHeight: 1.6, marginBottom: '10px' }}>{project.problemShort}</p>
            <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--accent)' }}>View case study →</span>
          </div>
        )}
      </Link>
    </motion.div>
  );
}
