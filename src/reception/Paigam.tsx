import { useEffect, useRef } from 'react';
import { bride, family, groom, reception, venues, walima } from '../config';
import { fmtDate, fmtTime } from '../utils/format';
import { Icon } from '../components/Icons';

const venue = venues.find((v) => v.eventIds.includes(walima.id)) ?? venues[venues.length - 1];

/**
 * The paigam (message): a parchment scroll that unrolls as you scroll the page.
 * The sheet is always laid out in full; a clip reveals it down to the roller, which follows your scrolling.
 */
export function Paigam() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const sheet = sheetRef.current;
    if (!wrap || !sheet) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let h = sheet.offsetHeight;

    const update = () => {
      raf = 0;
      const top = sheet.getBoundingClientRect().top;
      const reveal = reduce ? h : Math.max(0, Math.min(h, window.innerHeight * 0.9 - top));
      wrap.style.setProperty('--reveal', `${reveal}px`);
      wrap.style.setProperty('--cut', `${h - reveal}px`);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            h = sheet.offsetHeight;
            on();
          })
        : null;
    ro?.observe(sheet);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
      ro?.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="rc-section rc-paigam" aria-labelledby="rc-paigam-h">
      <div className="rc-scroll" ref={wrapRef}>
        <div className="rc-roller rc-roller--top" aria-hidden="true" />
        <div className="rc-sheet" ref={sheetRef}>
          <div className="rc-sheet__frame">
            <p className="rc-p-bismillah" lang="ar" dir="rtl">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
            <h2 id="rc-paigam-h" className="rc-p-title">
              The Walima
            </h2>
            <p className="rc-p-sub">(Reception)</p>
            <p className="rc-p-tag">{reception.tagline}</p>
            <Rule />
            <blockquote className="rc-p-quote">&ldquo;{reception.quote}&rdquo;</blockquote>
            <p className="rc-p-text">{reception.invite}</p>

            <div className="rc-p-name">
              <strong>{groom.fullName}</strong>
              <span>{groom.parents}</span>
            </div>
            <p className="rc-p-with">with</p>
            <div className="rc-p-name">
              <strong>{bride.fullName}</strong>
              <span>{bride.parents}</span>
            </div>
            <Rule />

            <ul className="rc-p-facts">
              <li>
                <Icon name="calendar" />
                <span>
                  <b>{fmtDate(walima.startISO)}</b>
                </span>
              </li>
              <li>
                <Icon name="clock" />
                <span>
                  {reception.arrival}
                  <b>{fmtTime(walima.startISO)} onwards</b>
                </span>
              </li>
              <li>
                <Icon name="dish" />
                <span>
                  <b>{reception.followedBy}</b>
                </span>
              </li>
            </ul>

            <div className="rc-p-venue">
              <p className="rc-p-kicker">The venue</p>
              <p className="rc-p-venue__name">{venue.name}</p>
              <p className="rc-p-venue__addr">
                <Icon name="pin" />
                {venue.address}
              </p>
              <p className="rc-p-venue__note">{venue.note}</p>
            </div>
            <Rule />

            <div className="rc-p-family">
              <p className="rc-p-kicker">{family.lead}</p>
              <p className="rc-p-family__name">{family.name}</p>
              {family.groups.map((g) => (
                <p className="rc-p-family__row" key={g.title}>
                  <i>{g.title}</i>
                  {g.members.map((m) => m.name).join(' · ')}
                </p>
              ))}
              <p className="rc-p-family__row">{family.closing}</p>
            </div>
          </div>
        </div>
        <div className="rc-roller rc-roller--bottom" aria-hidden="true" />
      </div>
    </section>
  );
}

function Rule() {
  return (
    <div className="rc-rule" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="18" height="18">
        <path d="M12 2l2.2 6.8L21 6l-4 6 4 6-6.8-2.8L12 22l-2.2-6.8L3 18l4-6-4-6 6.8 2.8z" fill="currentColor" />
      </svg>
    </div>
  );
}
