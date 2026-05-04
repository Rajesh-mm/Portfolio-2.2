'use client';
import { useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useTheme } from './Providers';
import ProjectCard from './ProjectCard';
import ScrollReveal from './ScrollReveal';
import { projects } from '@/lib/projects';

const ease = [0.22, 1, 0.36, 1];

const SKILLS = [
  'User Research','Wireframing','Prototyping','Usability Testing',
  'Interaction Design','Information Architecture','Design Systems',
  'Figma','FigJam','Agile','Developer Handoff','Component Architecture',
  'Enterprise B2B','E-commerce','AI Interfaces',
];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.5 } },
};
const lineVar = {
  hidden:   { opacity: 0, y: 40 },
  visible:  { opacity: 1, y: 0, transition: { duration: 0.72, ease } },
};

/* ── Horizontal scroll hook ── */
function useHorizontalScroll(sectionRef, trackRef, enabled) {
  useEffect(() => {
    if (!enabled) return;
    const section = sectionRef.current;
    const track   = trackRef.current;
    if (!section || !track) return;

    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      requestAnimationFrame(() => {
        const rect   = section.getBoundingClientRect();
        const viewH  = window.innerHeight;

        /* Only drive horizontal when section is in viewport */
        if (rect.top > viewH || rect.bottom < 0) { ticking = false; return; }

        /* Progress: 0 (section top at viewport bottom) → 1 (section bottom at viewport top) */
        const total    = rect.height - viewH;
        const elapsed  = -rect.top;
        const progress = Math.max(0, Math.min(1, elapsed / total));

        const maxX = track.scrollWidth - track.parentElement.offsetWidth;
        track.style.transform = `translateX(${-progress * maxX}px)`;
        ticking = false;
      });
      ticking = true;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [sectionRef, trackRef, enabled]);
}

export default function HomeClient() {
  const { theme }  = useTheme();
  const isDark     = theme === 'dark';
  const gridRef    = useRef(null);
  const hSectionRef = useRef(null);
  const hTrackRef   = useRef(null);

  /* ── Parallax grid on mousemove ── */
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const hero = grid.closest('section');
    if (!hero) return;

    let raf;
    let tx = 0, ty = 0, cx = 0, cy = 0;

    const onMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth: W, innerHeight: H } = window;
      tx = (clientX / W - 0.5) * 20;
      ty = (clientY / H - 0.5) * 14;
    };
    const onLeave = () => { tx = 0; ty = 0; };

    const tick = () => {
      cx += (tx - cx) * 0.055;
      cy += (ty - cy) * 0.055;
      grid.style.transform = `scale(1.06) translate(${cx}px, ${cy}px)`;
      raf = requestAnimationFrame(tick);
    };

    hero.addEventListener('mousemove', onMove);
    hero.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      hero.removeEventListener('mousemove', onMove);
      hero.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  /* Horizontal scroll — only on desktop (skip touch) */
  const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;
  useHorizontalScroll(hSectionRef, hTrackRef, isDesktop);

  /* ── Theme-derived colours ── */
  const heroBg  = isDark ? '#0B0A08' : '#ECEAE3';
  const gridClr = isDark ? '#ffffff' : '#0E0D0A';
  const gridOp  = isDark ? 0.024 : 0.036;
  const decorOp = isDark ? 0.022 : 0.036;
  const h1Clr   = isDark ? 'rgba(255,255,255,0.9)'  : 'rgba(14,13,10,0.88)';
  const h2Clr   = isDark ? 'rgba(255,255,255,0.2)'  : 'rgba(14,13,10,0.18)';
  const badgeClr = isDark ? 'rgba(255,255,255,0.36)' : 'rgba(14,13,10,0.44)';
  const subClr   = isDark ? 'rgba(255,255,255,0.36)' : 'rgba(14,13,10,0.48)';
  const divClr   = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(14,13,10,0.09)';
  const botClr   = isDark ? 'rgba(255,255,255,0.18)' : 'rgba(14,13,10,0.22)';
  const ctaBg    = isDark ? '#ffffff'  : '#0E0D0A';
  const ctaClr   = isDark ? '#0B0A08'  : '#F6F4EF';

  return (
    <>
      {/* ══════════════════════════
          HERO
      ══════════════════════════ */}
      <section style={{
        minHeight: '100svh', background: heroBg,
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        position: 'relative', overflow: 'hidden',
        transition: 'background .55s var(--ease)',
      }}>
        {/* Parallax grid */}
        <div ref={gridRef} style={{
          position: 'absolute', inset: '-6%',
          pointerEvents: 'none', opacity: gridOp,
          transform: 'scale(1.06)',
          willChange: 'transform',
          transition: 'opacity .5s',
          backgroundImage:
            `repeating-linear-gradient(0deg,${gridClr} 0,${gridClr} 1px,transparent 1px,transparent 56px),` +
            `repeating-linear-gradient(90deg,${gridClr} 0,${gridClr} 1px,transparent 1px,transparent 56px)`,
        }} />

        {/* Decorative bg text */}
        <div style={{
          position: 'absolute', right: '-1vw', bottom: '-5vh',
          fontFamily: 'var(--font-cormorant)', fontWeight: 700,
          fontSize: 'clamp(150px,23vw,370px)', lineHeight: 0.8, letterSpacing: '-.06em',
          color: isDark ? `rgba(255,255,255,${decorOp})` : `rgba(14,13,10,${decorOp})`,
          userSelect: 'none', pointerEvents: 'none', transition: 'color .55s',
        }}>
          UX
        </div>

        <div style={{
          maxWidth: '1320px', margin: '0 auto', width: '100%',
          padding: '0 clamp(20px,4vw,44px)',
          paddingTop: 'clamp(88px,12vh,130px)',
        }}>
          {/* Availability badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.48, ease }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: 'clamp(36px,6vh,60px)' }}
          >
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#4ADE80', animation: 'blink 2s ease-in-out infinite' }} />
            <span className="t-label" style={{ color: badgeClr, transition: 'color .5s' }}>
              Available for opportunities
            </span>
          </motion.div>

          {/* Headline */}
          <motion.div variants={stagger} initial="hidden" animate="visible"
            style={{ marginBottom: 'clamp(30px,5vh,50px)' }} data-text>
            {[
              { text: 'Designing', color: h1Clr,   fs: 'italic', fw: 400 },
              { text: 'for the',   color: h2Clr,   fs: 'normal', fw: 300 },
              { text: 'gap.',      color: '#C25C3F', fs: 'normal', fw: 600 },
            ].map(({ text, color, fs, fw }) => (
              <div key={text} style={{ overflow: 'hidden' }}>
                <motion.div variants={lineVar}>
                  <span className="t-super" style={{
                    fontFamily: 'var(--font-cormorant)', display: 'block',
                    color, fontStyle: fs, fontWeight: fw,
                    transition: 'color .5s', wordBreak: 'break-word',
                  }}>
                    {text}
                  </span>
                </motion.div>
              </div>
            ))}
          </motion.div>

          {/* Sub row */}
          <motion.div
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.96, ease }}
            style={{
              display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end',
              justifyContent: 'space-between', gap: '18px',
              borderTop: `1px solid ${divClr}`, paddingTop: '22px',
              transition: 'border-color .5s',
            }}
          >
            <p className="t-sm" style={{ color: subClr, maxWidth: '350px', lineHeight: 1.78, transition: 'color .5s' }}>
              The gap between how software works and how users expect it to work
              is where most products fail. I close that gap — through research,
              clear IA, and close collaboration with engineering teams.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
              {/* Theme-aware CTA */}
              <Link href="/work" style={{
                display: 'inline-flex', alignItems: 'center', gap: '7px',
                background: ctaBg, color: ctaClr,
                fontSize: '.75rem', fontWeight: 600, letterSpacing: '.022em',
                padding: '11px 22px', borderRadius: '99px', textDecoration: 'none',
                transition: 'background .35s, color .35s, transform .22s, box-shadow .22s',
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = '#C25C3F';
                  e.currentTarget.style.color = '#fff';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 24px rgba(194,92,63,0.28)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = ctaBg;
                  e.currentTarget.style.color = ctaClr;
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                Selected Work ↗
              </Link>
              <Link href="/about" className="ul-link" style={{
                color: badgeClr, textDecoration: 'none',
                fontSize: '.6875rem', fontWeight: 600, transition: 'color .3s',
              }}>
                About me
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom row — no SCROLL text */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.08, duration: 0.45 }}
          style={{
            maxWidth: '1320px', margin: '0 auto', padding: '0 clamp(20px,4vw,44px)',
            width: '100%', paddingBottom: '22px', display: 'flex', justifyContent: 'flex-end',
          }}
        >
          <span className="t-label" style={{ color: botClr, transition: 'color .5s' }}>
            Bengaluru · Embitel Technologies · 2026
          </span>
        </motion.div>
      </section>

      {/* ══════════════════════════
          SKILLS TICKER
      ══════════════════════════ */}
      <div style={{
        borderTop: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)',
        padding: '13px 0', transition: 'border-color .4s',
      }}>
        <div className="ticker-wrapper">
          <div className="ticker-track">
            {[...SKILLS, ...SKILLS].map((s, i) => (
              <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '13px', paddingRight: '13px' }}>
                <span className="t-label" style={{ color: 'var(--muted)', whiteSpace: 'nowrap' }}>{s}</span>
                <span style={{ color: 'var(--rule)', fontSize: '10px' }}>·</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════
          SELECTED WORK HEADER
      ══════════════════════════ */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: 'clamp(52px,6vw,88px) clamp(20px,4vw,44px) clamp(28px,3vw,40px)' }}>
        <ScrollReveal>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '8px' }}>Selected Work</p>
              <h2 className="t-display" style={{
                fontFamily: 'var(--font-cormorant)', color: 'var(--ink)',
                fontStyle: 'italic', fontWeight: 400,
              }}>
                Case Studies
              </h2>
            </div>
            <Link href="/work" className="ul-link" style={{ color: 'var(--muted)', textDecoration: 'none', fontSize: '.6875rem', fontWeight: 600 }}>
              All projects →
            </Link>
          </div>
        </ScrollReveal>
      </div>

      {/* ══════════════════════════
          HORIZONTAL SCROLL — Desktop
          Normal list — Mobile
      ══════════════════════════ */}

      {/* Desktop: sticky section drives horizontal scroll */}
      <div
        ref={hSectionRef}
        style={{
          /* height determines how much scroll distance = full horizontal travel */
          height: '280vw',
          position: 'relative',
          display: 'none',  /* shown via media query below */
        }}
        className="h-scroll-outer-desk"
      >
        <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
          <div ref={hTrackRef} style={{
            display: 'flex', alignItems: 'stretch', padding: '0 clamp(20px,4vw,44px)',
            gap: 'clamp(12px,2vw,20px)', willChange: 'transform',
          }}>
            {/* Leading label card */}
            <div style={{
              flexShrink: 0, width: 'clamp(200px,22vw,300px)',
              display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
              paddingBottom: '8px',
            }}>
              <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '10px' }}>
                3 Projects ·
              </p>
              <p className="t-sm" style={{ color: 'var(--muted)', lineHeight: 1.65, maxWidth: '220px' }}>
                Enterprise B2B, e-commerce platforms, and AI-driven interfaces.
              </p>
            </div>

            {/* Project cards — compact */}
            {projects.map((p, i) => (
              <div key={p.id} className="h-scroll-card">
                <ProjectCard project={p} index={i} compact />
              </div>
            ))}

            {/* Trailing spacer */}
            <div style={{ flexShrink: 0, width: 'clamp(20px,4vw,44px)' }} />
          </div>
        </div>
      </div>

      {/* Mobile / tablet: normal vertical stack */}
      <div className="v-scroll-mob" style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 clamp(20px,4vw,44px) clamp(52px,6vw,88px)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .h-scroll-outer-desk { display: block !important; }
          .v-scroll-mob         { display: none  !important; }
        }
        @media (max-width: 1023px) {
          .h-scroll-outer-desk { display: none  !important; }
          .v-scroll-mob         { display: block !important; }
        }
      `}</style>

      {/* ══════════════════════════
          ABOUT STRIP
      ══════════════════════════ */}
      <section style={{ borderTop: '1px solid var(--rule)', transition: 'border-color .4s' }}>
        <div style={{
          maxWidth: '1320px', margin: '0 auto',
          padding: 'clamp(44px,5.5vw,80px) clamp(20px,4vw,44px)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,280px),1fr))',
          gap: 'clamp(32px,5vw,70px)',
        }}>
          <ScrollReveal>
            <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '16px' }}>About</p>
            <h2 className="t-display" style={{
              fontFamily: 'var(--font-cormorant)', color: 'var(--ink)',
              fontWeight: 500, marginBottom: '16px',
            }}>
              Designing with<br />
              <em style={{ fontStyle: 'italic', color: 'var(--accent)' }}>purpose</em> and clarity.
            </h2>
            <p className="t-body" style={{ color: 'var(--muted)', maxWidth: '400px', marginBottom: '24px' }}>
              UX Designer at Embitel Technologies, Bengaluru. Research-led,
              collaborative, focused on designs that ship and hold up after handoff.
            </p>
            <Link href="/about" className="btn-outline" style={{ width: 'fit-content' }}>
              More about me →
            </Link>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div>
              {[
                { label: 'Current role', value: 'UX Designer · Embitel Technologies' },
                { label: 'Experience',   value: '~2 years · B2B & E-commerce' },
                { label: 'Focus',        value: 'Enterprise · E-commerce · AI UI' },
                { label: 'Location',     value: 'Bengaluru · WFH from Davangere' },
              ].map(({ label, value }) => (
                <div key={label} style={{ borderTop: '1px solid var(--rule)', padding: '14px 0', transition: 'border-color .4s' }}>
                  <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '3px', opacity: 0.65 }}>{label}</p>
                  <p className="t-sm" style={{ fontWeight: 600, color: 'var(--ink)', transition: 'color .4s' }}>{value}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ══════════════════════════
          CTA — always dark
      ══════════════════════════ */}
      <section style={{ background: '#0B0A08' }}>
        <div style={{
          maxWidth: '1320px', margin: '0 auto',
          padding: 'clamp(48px,7vw,96px) clamp(20px,4vw,44px)',
          display: 'flex', flexWrap: 'wrap', alignItems: 'center',
          justifyContent: 'space-between', gap: '32px',
        }}>
          <ScrollReveal>
            <h2 style={{
              fontFamily: 'var(--font-cormorant)', color: '#fff', fontWeight: 500,
              fontSize: 'clamp(2rem,5.5vw,5rem)', lineHeight: .95, letterSpacing: '-.03em',
            }}>
              {"Let's"} work on<br />
              <em style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.24)' }}>something</em>{' '}useful.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <a href="mailto:rajeshmm5321@gmail.com" style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                border: '1px solid rgba(255,255,255,0.17)', color: '#fff',
                fontSize: '.75rem', fontWeight: 600, padding: '11px 22px', borderRadius: '99px',
                textDecoration: 'none', transition: 'background .3s, border-color .3s, transform .22s',
              }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.34)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.17)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                rajeshmm5321@gmail.com ↗
              </a>
              <Link href="/contact" style={{
                color: 'rgba(255,255,255,0.26)', textDecoration: 'none', textAlign: 'center',
                fontSize: '.6875rem', fontWeight: 500, transition: 'color .2s',
              }}
                onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.54)'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.26)'}
              >
                Or use the contact form
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
