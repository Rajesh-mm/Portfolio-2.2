'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from './Providers';

const NAV = [
  { href: '/',        label: 'Home'    },
  { href: '/about',   label: 'About'   },
  { href: '/work',    label: 'Work'    },
  { href: '/resume',  label: 'Résumé'  },
  { href: '/contact', label: 'Contact' },
];

function SunIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4"/>
      <line x1="12" y1="2"  x2="12" y2="5"/>  <line x1="12" y1="19" x2="12" y2="22"/>
      <line x1="4.22" y1="4.22" x2="6.34" y2="6.34"/>
      <line x1="17.66" y1="17.66" x2="19.78" y2="19.78"/>
      <line x1="2" y1="12" x2="5" y2="12"/>   <line x1="19" y1="12" x2="22" y2="12"/>
      <line x1="4.22" y1="19.78" x2="6.34" y2="17.66"/>
      <line x1="17.66" y1="6.34" x2="19.78" y2="4.22"/>
    </svg>
  );
}
function MoonIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  );
}

function ThemeBtn({ theme, toggle }) {
  const isDark = theme === 'dark';
  return (
    <button
      onClick={toggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '5px',
        padding: '5px 12px', borderRadius: '99px',
        background: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(14,13,10,0.05)',
        border: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(14,13,10,0.1)'}`,
        color: isDark ? 'rgba(255,255,255,0.6)' : 'rgba(14,13,10,0.52)',
        fontSize: '10px', fontWeight: 600, letterSpacing: '.06em',
        cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0,
        transition: 'all .3s var(--ease)',
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(14,13,10,0.09)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(14,13,10,0.05)'; }}
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
      <span>{isDark ? 'Light' : 'Dark'}</span>
    </button>
  );
}

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);
  const pathname = usePathname();
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    fn();
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22,1,0.36,1], delay: 0.05 }}
        className={scrolled || open ? 'header-scrolled' : ''}
        style={{
          position: 'sticky', top: 0, left: 0, right: 0, zIndex: 50,
          transition: 'background .5s var(--ease), backdrop-filter .5s, box-shadow .5s',
        }}
      >
        <div style={{
          maxWidth: '1320px', margin: '0 auto',
          padding: '0 clamp(20px,4vw,44px)',
          height: '60px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          {/* Logo */}
          <Link href="/" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{
              fontFamily: 'var(--font-cormorant)', fontSize: '17px', fontWeight: 600,
              color: 'var(--ink)', letterSpacing: '-0.02em', lineHeight: 1,
              transition: 'color .4s',
            }}>
              Rajesh M
            </span>
            <span className="t-label" style={{ color: 'var(--muted)', transition: 'color .4s' }}>
              UX Designer
            </span>
          </Link>

          {/* Desktop nav */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '24px' }} className="d-nav">
            {NAV.map(({ href, label }) => (
              <Link key={href} href={href}
                className={`nav-ul t-xs ${pathname === href ? 'on' : ''}`}
                style={{
                  fontWeight: 600, textDecoration: 'none',
                  color: pathname === href ? 'var(--accent)' : 'var(--muted)',
                  transition: 'color .22s',
                }}>
                {label}
              </Link>
            ))}
            <ThemeBtn theme={theme} toggle={toggle} />
          </nav>

          {/* Mobile row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }} className="m-nav">
            <ThemeBtn theme={theme} toggle={toggle} />
            <button onClick={() => setOpen(v => !v)} aria-label="Menu"
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', display: 'flex', flexDirection: 'column', gap: '5px', alignItems: 'flex-end' }}>
              <span style={{ display: 'block', height: '1px', width: '20px', background: 'var(--ink)', transition: 'all .3s', transform: open ? 'rotate(45deg) translateY(6px)' : 'none' }} />
              <span style={{ display: 'block', height: '1px', width: '12px', background: 'var(--ink)', transition: 'all .3s', opacity: open ? 0 : 1 }} />
              <span style={{ display: 'block', height: '1px', width: '16px', background: 'var(--ink)', transition: 'all .3s', transform: open ? 'rotate(-45deg) translateY(-6px)' : 'none' }} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 40,
              background: isDark ? 'rgba(11,10,8,0.97)' : 'rgba(246,244,239,0.97)',
              backdropFilter: 'blur(12px)',
              display: 'flex', flexDirection: 'column', paddingTop: '60px',
            }}
          >
            <nav style={{ padding: '36px clamp(20px,4vw,44px)', display: 'flex', flexDirection: 'column' }}>
              {NAV.map(({ href, label }, i) => (
                <motion.div key={href}
                  initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.055, duration: 0.3, ease: [0.22,1,0.36,1] }}>
                  <Link href={href} style={{
                    display: 'block', padding: '13px 0',
                    borderBottom: '1px solid var(--rule)',
                    fontFamily: 'var(--font-cormorant)',
                    fontSize: 'clamp(26px,7vw,38px)', fontWeight: 500,
                    letterSpacing: '-0.02em',
                    color: pathname === href ? 'var(--accent)' : 'var(--ink)',
                    textDecoration: 'none', transition: 'color .2s',
                  }}>
                    {label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div style={{ padding: '0 clamp(20px,4vw,44px)', marginTop: 'auto', paddingBottom: '32px' }}>
              <p className="t-xs" style={{ color: 'var(--muted)' }}>rajeshmm5321@gmail.com</p>
              <p className="t-xs" style={{ color: 'var(--muted)', marginTop: '4px' }}>Bengaluru · Open to opportunities</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (min-width: 768px) { .d-nav{display:flex!important}.m-nav{display:none!important} }
        @media (max-width: 767px) { .d-nav{display:none!important}.m-nav{display:flex!important} }
      `}</style>
    </>
  );
}
