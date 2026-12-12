import { useEffect, useRef } from 'react';
import { beat } from '../utils/beat';

interface Star {
  x: number; // 0..1 of width
  y: number; // 0..1 of height
  r: number;
  depth: number; // parallax factor, 0.1 (far) to 0.6 (near)
  phase: number;
  speed: number;
}

interface Shooter {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

/** A fixed night sky: three layers of twinkling stars that drift with scroll, and now and then a shooting star. */
export function NightSky({ awake }: { awake: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const awakeRef = useRef(awake);
  awakeRef.current = awake;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let stars: Star[] = [];
    let shooter: Shooter | null = null;
    let nextShot = 4000;
    let raf = 0;
    let bright = 0.45; // dim before the guest opens the night, full after

    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const count = w < 640 ? 80 : 150;
      stars = Array.from({ length: count }, () => {
        const depth = [0.1, 0.25, 0.5][Math.floor(Math.random() * 3)] ?? 0.1;
        return {
          x: Math.random(),
          y: Math.random(),
          r: 0.4 + depth * 2.2 * Math.random() + 0.3,
          depth,
          phase: Math.random() * Math.PI * 2,
          speed: 0.6 + Math.random() * 1.6,
        };
      });
    };

    const draw = (t: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const scroll = window.scrollY;
      bright += ((awakeRef.current ? 1 : 0.45) - bright) * 0.03;

      for (const s of stars) {
        const tw = reduce ? 0.8 : 0.55 + 0.45 * Math.sin(t / 1000 * s.speed + s.phase);
        const alpha = Math.max(0, Math.min(1, tw * bright * (0.7 + beat.value * 0.3)));
        const y = (((s.y * h - scroll * s.depth) % h) + h) % h;
        const x = s.x * w;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.depth > 0.4 ? '#f4efe3' : s.depth > 0.2 ? '#cdd6db' : '#a9bcc4';
        ctx.beginPath();
        ctx.arc(x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (s.r > 1.9 && alpha > 0.6) {
          // a little cross of light on the brightest stars
          ctx.strokeStyle = '#f4efe3';
          ctx.globalAlpha = alpha * 0.45;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(x - s.r * 3.2, y);
          ctx.lineTo(x + s.r * 3.2, y);
          ctx.moveTo(x, y - s.r * 3.2);
          ctx.lineTo(x, y + s.r * 3.2);
          ctx.stroke();
        }
      }

      if (!reduce && awakeRef.current) {
        nextShot -= 16;
        if (!shooter && nextShot <= 0) {
          shooter = { x: Math.random() * w * 0.7 + w * 0.1, y: Math.random() * h * 0.35, vx: 7 + Math.random() * 4, vy: 3 + Math.random() * 2, life: 1 };
          nextShot = 5000 + Math.random() * 6000;
        }
        if (shooter) {
          const g = ctx.createLinearGradient(shooter.x, shooter.y, shooter.x - shooter.vx * 12, shooter.y - shooter.vy * 12);
          g.addColorStop(0, `rgba(244,239,227,${shooter.life})`);
          g.addColorStop(1, 'rgba(244,239,227,0)');
          ctx.globalAlpha = 1;
          ctx.strokeStyle = g;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(shooter.x, shooter.y);
          ctx.lineTo(shooter.x - shooter.vx * 12, shooter.y - shooter.vy * 12);
          ctx.stroke();
          shooter.x += shooter.vx;
          shooter.y += shooter.vy;
          shooter.life -= 0.014;
          if (shooter.life <= 0) shooter = null;
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (t: number) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };

    build();
    if (reduce) {
      bright = 1;
      draw(0);
    } else {
      raf = requestAnimationFrame(loop);
    }
    const onResize = () => {
      build();
      if (reduce) draw(0);
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="rc-sky" aria-hidden="true" />;
}
