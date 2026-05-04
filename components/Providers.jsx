'use client';
import { createContext, useContext, useEffect, useState, useRef, useCallback } from 'react';
import Lenis from 'lenis';

/* ── Theme context ── */
const ThemeCtx = createContext({ theme: 'light', toggle: () => {} });
export const useTheme = () => useContext(ThemeCtx);

/* ── Cursor ── */
function Cursor() {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);
  const mouse   = useRef({ x: -200, y: -200 });
  const ring    = useRef({ x: -200, y: -200 });
  const raf     = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const rng = ringRef.current;
    if (!dot || !rng) return;

    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      dot.style.left = e.clientX + 'px';
      dot.style.top  = e.clientY + 'px';
    };

    const tick = () => {
      ring.current.x += (mouse.current.x - ring.current.x) * 0.1;
      ring.current.y += (mouse.current.y - ring.current.y) * 0.1;
      rng.style.left = ring.current.x + 'px';
      rng.style.top  = ring.current.y + 'px';
      raf.current = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove);
    raf.current = requestAnimationFrame(tick);

    const over = (e) => {
      const el = e.target;
      if (el.closest('a,button,[data-hover]')) {
        dot.classList.add('is-hover'); rng.classList.add('is-hover');
      }
      if (el.closest('[data-text]')) {
        dot.classList.add('is-text'); rng.classList.add('is-text');
      }
    };
    const out = (e) => {
      const el = e.target;
      if (el.closest('a,button,[data-hover]')) {
        dot.classList.remove('is-hover'); rng.classList.remove('is-hover');
      }
      if (el.closest('[data-text]')) {
        dot.classList.remove('is-text'); rng.classList.remove('is-text');
      }
    };

    document.addEventListener('mouseover', over);
    document.addEventListener('mouseout', out);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', over);
      document.removeEventListener('mouseout', out);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div ref={dotRef}  className="cur-dot  hidden" aria-hidden="true" />
      <div ref={ringRef} className="cur-ring hidden" aria-hidden="true" />
    </>
  );
}

/* ── Loader → cursor morph ── */
function Loader({ onDone }) {
  const [pct,  setPct]  = useState(0);
  const [done, setDone] = useState(false);
  const dotRef  = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    let v = 0;
    const id = setInterval(() => {
      v += Math.floor(Math.random() * 14) + 8;
      if (v >= 100) {
        v = 100; clearInterval(id);
        setTimeout(() => setDone(true), 80);
        setTimeout(() => {
          /* reveal actual cursor dots */
          document.querySelectorAll('.cur-dot,.cur-ring').forEach(el => el.classList.remove('hidden'));
          onDone();
        }, 640);
      }
      setPct(Math.min(v, 100));
    }, 52);
    return () => clearInterval(id);
  }, [onDone]);

  return (
    <div id="loader" className={done ? 'out' : ''} aria-hidden="true">
      <div className={`ld-orb${done ? ' shrink' : ''}`} />
      <span className={`ld-pct${done ? ' gone' : ''}`}>{pct}%</span>
    </div>
  );
}

/* ── Smooth scroll ── */
function SmoothScroll({ children }) {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      smoothTouch: false,
      syncTouch: false,
    });
    let rafId;
    function onRaf(t) { lenis.raf(t); rafId = requestAnimationFrame(onRaf); }
    rafId = requestAnimationFrame(onRaf);
    return () => { cancelAnimationFrame(rafId); lenis.destroy(); };
  }, []);
  return <>{children}</>;
}

/* ── Root provider ── */
export default function Providers({ children }) {
  const [theme,  setTheme]  = useState('light');
  const [loaded, setLoaded] = useState(false);
  const onDone = useCallback(() => setLoaded(true), []);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setTheme(isDark ? 'dark' : 'light');
  }, []);

  const toggle = useCallback(() => {
    setTheme(prev => {
      const next = prev === 'light' ? 'dark' : 'light';
      document.documentElement.classList.toggle('dark', next === 'dark');
      try { localStorage.setItem('theme', next); } catch (_) {}
      return next;
    });
  }, []);

  return (
    <ThemeCtx.Provider value={{ theme, toggle }}>
      {!loaded && <Loader onDone={onDone} />}
      <SmoothScroll>
        <Cursor />
        {children}
      </SmoothScroll>
    </ThemeCtx.Provider>
  );
}
