import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { RECEPTION_MUSIC, bride, contacts, groom, reception, walima } from '../config';
import { MusicButton } from '../components/MusicButton';
import { Icon } from '../components/Icons';
import { useMusic } from '../hooks/useMusic';
import { telOf, fmtDate, fmtTime } from '../utils/format';
import { Fireflies, Letters, WordReveal, useBeatGlow, useCountdown, useMoonParallax, useReveal } from './anim';
import { NightMap } from './NightMap';
import { NightSky } from './NightSky';
import { Paigam } from './Paigam';
import { Skyline } from './Skyline';

function Moon() {
  return (
    <div className="rc-moon" aria-hidden="true">
      <div className="rc-moon__glow" />
      <div className="rc-moon__disc">
      <svg viewBox="0 0 200 200" className="rc-moon__float">
        <defs>
          <radialGradient id="rc-moon-g" cx="38%" cy="34%" r="75%">
            <stop offset="0" stopColor="#fffaf0" />
            <stop offset="0.55" stopColor="#e9e6dc" />
            <stop offset="1" stopColor="#b7c3c9" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="92" fill="url(#rc-moon-g)" />
        <g fill="#9fb0b8" opacity="0.4">
          <circle cx="68" cy="72" r="16" />
          <circle cx="124" cy="62" r="9" />
          <circle cx="132" cy="118" r="20" />
          <circle cx="78" cy="132" r="11" />
          <circle cx="104" cy="96" r="6" />
        </g>
        <circle cx="100" cy="100" r="92" fill="none" stroke="#fff" strokeOpacity="0.35" />
      </svg>
      </div>
    </div>
  );
}

function Clouds() {
  return (
    <div className="rc-clouds" aria-hidden="true">
      <i className="rc-cloud rc-cloud--a" />
      <i className="rc-cloud rc-cloud--b" />
      <i className="rc-cloud rc-cloud--c" />
    </div>
  );
}

function Hero({ open, ready, onOpen }: { open: boolean; ready: boolean; onOpen: () => void }) {
  return (
    <header className={`rc-hero ${open ? 'is-open' : ''} ${ready ? 'is-ready' : ''}`}>
      <Moon />
      <Clouds />
      <Fireflies count={14} />
      <div className="rc-hero__text">
        <p className="rc-hero__lede">
          <span className="rc-lede rc-lede--a">You are invited</span>
          <span className="rc-lede rc-lede--b">{reception.lede}</span>
        </p>
        <div className="rc-halo" aria-hidden="true" />
        <h1 className="rc-names" aria-label={`${groom.name} and ${bride.name}`}>
          <Letters text={groom.name} className="rc-names__a" />
          <span className="rc-names__amp" aria-hidden="true">
            &amp;
          </span>
          <Letters text={bride.name} className="rc-names__b" />
        </h1>
        <p className="rc-hero__date">
          {fmtDate(walima.startISO)}
          <span>{fmtTime(walima.startISO)} onwards</span>
        </p>
      </div>
      <button type="button" className="btn btn--solid rc-begin" onClick={onOpen} disabled={open || !ready} tabIndex={open ? -1 : 0} aria-hidden={open}>
        Open the night
      </button>
      <a className="rc-cue" href="#welcome" aria-label="Scroll down">
        <span />
      </a>
      <Skyline />
    </header>
  );
}

function Welcome() {
  return (
    <section id="welcome" className="rc-section rc-welcome rc-rv" aria-label="Welcome">
      <svg className="rc-welcome__star" viewBox="0 0 100 100" aria-hidden="true">
        <path d="M50 4L58 34 88 22 70 50 88 78 58 66 50 96 42 66 12 78 30 50 12 22 42 34Z" fill="none" stroke="currentColor" strokeWidth="1" />
        <circle cx="50" cy="50" r="22" fill="none" stroke="currentColor" strokeWidth="0.8" />
      </svg>
      <p className="rc-welcome__ar" lang="ar" dir="rtl">
        {reception.arabic.split(' ').map((w, i) => (
          <span key={i} className="rc-wr" style={{ '--i': i, '--step': '350ms' } as CSSProperties}>
            {w}{' '}
          </span>
        ))}
      </p>
      {reception.welcomeLines.map((line, i) => (
        <p key={line} className={i === 0 ? 'rc-welcome__salam' : 'rc-welcome__line'}>
          <Letters text={line} />
        </p>
      ))}
    </section>
  );
}

function Ring({ value, max, label }: { value: number; max: number; label: string }) {
  return (
    <li className="rc-ring" style={{ '--p': (value / max) * 100 } as CSSProperties}>
      <span className="rc-ring__num">{String(value).padStart(2, '0')}</span>
      <span className="rc-ring__label">{label}</span>
    </li>
  );
}

function Countdown() {
  const c = useCountdown(walima.startISO);
  return (
    <section className="rc-section rc-count rc-rv" aria-label="Countdown to the Walima">
      <h2 className="rc-h2">{c.over ? 'The night has come' : 'Until the Walima'}</h2>
      {!c.over && (
        <ul className="rc-rings" role="timer" aria-live="off">
          <Ring value={c.d} max={60} label="Days" />
          <Ring value={c.h} max={24} label="Hours" />
          <Ring value={c.m} max={60} label="Minutes" />
          <Ring value={c.s} max={60} label="Seconds" />
        </ul>
      )}
    </section>
  );
}

function Where() {
  return (
    <section className="rc-section rc-where rc-rv" aria-labelledby="rc-where-h">
      <h2 id="rc-where-h" className="rc-h2">
        Find your way
      </h2>
      <NightMap />
    </section>
  );
}

function Closing() {
  return (
    <section className="rc-section rc-closing rc-rv" aria-label="With love">
      <svg className="rc-closing__moon" viewBox="0 0 40 40" aria-hidden="true">
        <path d="M27 5a16 16 0 1 0 8 25A13 13 0 0 1 27 5z" fill="#e4b95b" />
        <path d="M33 8l1.2 3 3 1.2-3 1.2L33 16.4l-1.2-3-3-1.2 3-1.2z" fill="#f4efe3" />
      </svg>
      <p className="rc-closing__a">
        <WordReveal text={reception.ending[0] ?? ''} />
      </p>
      <p className="rc-closing__b">
        <WordReveal text={reception.ending[1] ?? ''} step={90} />
      </p>

      <div className="rc-actions">
        <a className="btn btn--solid" href="./#rsvp">
          Reply on the invitation page
        </a>
        <a className="btn" href="./">
          See the Nikah invitation
        </a>
      </div>

      <h2 className="rc-h2 rc-h2--small">Questions? Contact us</h2>
      <ul className="rc-contacts">
        {contacts.map((c) => (
          <li key={c.phone}>
            <span className="rc-contacts__name">{c.name}</span>
            <span className="rc-contacts__row">
              <a className="rc-chip" href={`tel:${telOf(c.phone)}`}>
                <Icon name="phone" />
                {c.phone}
              </a>
              <a className="rc-chip" href={`https://wa.me/${telOf(c.phone).slice(1)}`} target="_blank" rel="noopener noreferrer" aria-label={`Message ${c.name} on WhatsApp`}>
                <Icon name="whatsapp" />
                WhatsApp
              </a>
            </span>
          </li>
        ))}
      </ul>
      <p className="rc-foot">
        {groom.name} &amp; {bride.name}
      </p>
    </section>
  );
}

export function ReceptionApp() {
  const [open, setOpen] = useState(false);
  const music = useMusic({ cssVar: false, track: RECEPTION_MUSIC });
  const [ready, setReady] = useState(false);
  useMoonParallax();
  useBeatGlow(open && music.playing);
  useReveal();

  // Let the fonts arrive first, so the opening never re-flows halfway through.
  useEffect(() => {
    const done = () => setReady(true);
    const t = window.setTimeout(done, 2500);
    void document.fonts?.ready.then(() => {
      window.clearTimeout(t);
      done();
    });
    return () => window.clearTimeout(t);
  }, []);

  // Hold the page still until the guest opens the night. That tap is also what lets the music start.
  useEffect(() => {
    document.documentElement.style.overflow = open ? '' : 'hidden';
    if (!open) window.scrollTo(0, 0);
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  const handleOpen = () => {
    setOpen(true);
    void music.start();
  };

  return (
    <>
      <NightSky awake={open} />
      <Hero open={open} ready={ready} onOpen={handleOpen} />
      <main className="rc-main">
        <Welcome />
        <Paigam />
        <Countdown />
        <Where />
        <Closing />
      </main>
      {open && <MusicButton playing={music.playing} onToggle={music.toggle} />}
    </>
  );
}
