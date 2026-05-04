'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import ProjectCard from './ProjectCard';
import ScrollReveal from './ScrollReveal';
import { projects } from '@/lib/projects';

const ease = [0.22, 1, 0.36, 1];

export default function WorkClient() {
  return (
    <>
      <section style={{ maxWidth: '1320px', margin: '0 auto', padding: 'clamp(88px,11vh,130px) clamp(20px,4vw,40px) 36px' }}>
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.62, ease }}>
          <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '14px' }}>Selected Work</p>
          <h1 className="t-display" style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--ink)', fontStyle: 'italic', fontWeight: 400, marginBottom: '18px' }}>
            Case Studies
          </h1>
          <p className="t-body" style={{ color: 'var(--muted)', maxWidth: '460px', lineHeight: 1.78 }}>
            Three projects from my work at Embitel Technologies — covering enterprise
            dashboards, e-commerce platforms, and AI-driven support interfaces.
          </p>
        </motion.div>
      </section>

      <section style={{ maxWidth: '1320px', margin: '0 auto', padding: '12px clamp(20px,4vw,40px) clamp(56px,7vw,96px)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </div>
      </section>

      <section style={{ borderTop: '1px solid var(--rule)', background: 'var(--sheet)', transition: 'background 0.4s, border-color 0.4s' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', padding: 'clamp(32px,4vw,56px) clamp(20px,4vw,40px)' }}>
          <ScrollReveal>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,280px),1fr))', gap: '28px', alignItems: 'start' }}>
              <div>
                <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '8px' }}>More Work</p>
                <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(1.25rem,2.5vw,1.875rem)', fontWeight: 500, letterSpacing: '-0.02em', color: 'var(--ink)', marginBottom: '12px', lineHeight: 1.1 }}>
                  Additional work available on request
                </h2>
                <p className="t-sm" style={{ color: 'var(--muted)', lineHeight: 1.72 }}>
                  {"I have additional project work — including NDA-protected enterprise projects and design system contributions — that I'm happy to walk through directly. Reach out to set up a portfolio review."}
                </p>
              </div>
              <div style={{ paddingTop: 'clamp(0px,3vw,48px)' }}>
                <a href="mailto:rajeshmm5321@gmail.com" className="btn-outline" style={{ width: 'fit-content' }}>
                  Request a review ↗
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
