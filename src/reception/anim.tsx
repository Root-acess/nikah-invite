import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';

type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** Splits text into words (never broken mid-word) and letters, each with an index for staggered animation. */
export function Letters({ text, className = '' }: { text: string; className?: string }) {
  let n = 0;
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((word, wi) => (
        <span key={wi} aria-hidden="true">
          <span className="rc-word">
            {[...word].map((ch) => (
              <span className="rc-ch" style={{ '--i': n++ } as Vars} key={n}>
                {ch}
              </span>
            ))}
          </span>{' '}
        </span>
      ))}
    </span>
  );
}

/** Words that clear from a blur, one after another, once the parent gets .is-in. */
export function WordReveal({ text, className = '', step = 70 }: { text: string; className?: string; step?: number }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="rc-wr" style={{ '--i': i, '--step': `${step}ms` } as Vars}>
            {w}
          </span>{' '}
        </span>
      ))}
    </span>
  );
}

/** Adds .is-in to every .rc-rv element as it scrolls into view. */
export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.rc-rv'));
    if (typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((e) => e.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('is-in');
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.25 },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

/** Publishes scroll position as --sy so CSS can do parallax. */
export function useScrollVar() {
  useEffect(() => {
    let raf = 0;
    const root = document.documentElement.style;
    const update = () => {
      raf = 0;
      root.setProperty('--sy', String(Math.round(window.scrollY)));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', on, { passive: true });
    return () => {
      window.removeEventListener('scroll', on);
      cancelAnimationFrame(raf);
    };
  }, []);
}

export function useCountdown(targetISO: string) {
  const target = new Date(targetISO).getTime();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const diff = Math.max(0, target - now);
  const s = Math.floor(diff / 1000);
  return { over: diff === 0, d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

/** Slow golden motes. Positions are fixed numbers so they do not jump between renders. */
export function Fireflies({ count = 16 }: { count?: number }) {
  return (
    <div className="rc-flies" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <i
          key={i}
          style={
            {
              left: `${(i * 37 + 11) % 100}%`,
              top: `${(i * 53 + 7) % 86}%`,
              '--dur': `${9 + (i % 5) * 2.2}s`,
              '--dx': `${((i * 29) % 60) - 30}px`,
              '--dy': `${-20 - ((i * 17) % 50)}px`,
              animationDelay: `${-i * 1.3}s`,
            } as Vars
          }
        />
      ))}
    </div>
  );
}
