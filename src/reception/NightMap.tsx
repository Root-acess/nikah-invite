import { useEffect, useState } from 'react';
import { venues, walima } from '../config';
import { Icon } from '../components/Icons';

const venue = venues.find((v) => v.eventIds.includes(walima.id)) ?? venues[venues.length - 1];
const ROUTE = 'M46 286 C 92 236, 128 214, 170 186 S 262 168, 296 112';

/**
 * A night-mode map: a stylised sketch that draws its own route and drops a pin, with the real Google map one tap away.
 * The streets in the sketch are illustrative. The buttons use the real address.
 */
export function NightMap() {
  const [live, setLive] = useState(false);
  const [reduce, setReduce] = useState(false);
  useEffect(() => setReduce(window.matchMedia('(prefers-reduced-motion: reduce)').matches), []);

  const q = encodeURIComponent(venue.mapQuery);
  const embed = `https://maps.google.com/maps?q=${q}&z=16&output=embed`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${q}`;

  return (
    <div className="rc-map">
      <div className="rc-map__stage">
        {live ? (
          <iframe className="rc-map__live" title={`Live map of ${venue.name}`} src={embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        ) : (
          <svg className="rc-map__svg" viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Sketch map showing ${venue.name} on ${venue.address}`}>
            <defs>
              <linearGradient id="rc-route" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0" stopColor="#e4b95b" stopOpacity="0.2" />
                <stop offset="1" stopColor="#f4d58a" />
              </linearGradient>
              <radialGradient id="rc-wedge" cx="0" cy="0" r="1">
                <stop offset="0" stopColor="#e4b95b" stopOpacity="0.55" />
                <stop offset="1" stopColor="#e4b95b" stopOpacity="0" />
              </radialGradient>
              <pattern id="rc-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M40 0H0V40" fill="none" stroke="#cdd6db" strokeOpacity="0.07" />
              </pattern>
              <path id="rc-lane" d="M118 160 L 330 132" />
            </defs>
            <rect width="400" height="320" fill="#082823" />
            <rect width="400" height="320" fill="url(#rc-grid)" />

            {/* blocks and park */}
            <g fill="#0e3a33">
              <rect x="14" y="20" width="70" height="46" rx="6" />
              <rect x="100" y="14" width="62" height="60" rx="6" />
              <rect x="176" y="22" width="84" height="38" rx="6" />
              <rect x="292" y="18" width="92" height="54" rx="6" />
              <rect x="20" y="170" width="60" height="50" rx="6" />
              <rect x="96" y="174" width="52" height="30" rx="6" />
              <rect x="226" y="176" width="64" height="40" rx="6" />
              <rect x="316" y="168" width="68" height="44" rx="6" />
              <rect x="210" y="248" width="80" height="50" rx="6" />
              <rect x="310" y="236" width="74" height="58" rx="6" />
            </g>
            <ellipse cx="62" cy="116" rx="40" ry="24" fill="#10503f" opacity="0.8" />
            <g fill="#1d7a5f" opacity="0.7">
              <circle cx="48" cy="112" r="4" />
              <circle cx="62" cy="120" r="5" />
              <circle cx="76" cy="110" r="4" />
            </g>
            {/* river */}
            <path d="M-10 262 C 70 236, 130 280, 214 256 S 360 228, 420 244" fill="none" stroke="#124f59" strokeOpacity="0.55" strokeWidth="22" strokeLinecap="round" />
            <path className="rc-map__water" d="M-10 262 C 70 236, 130 280, 214 256 S 360 228, 420 244" fill="none" stroke="#8fc9d3" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="6 14" />

            {/* roads */}
            <g fill="none" strokeLinecap="round">
              <path d="M-10 150 C 100 160, 250 128, 410 142" stroke="#cdd6db" strokeOpacity="0.2" strokeWidth="9" />
              <path d="M196 -10 C 214 80, 186 200, 206 330" stroke="#cdd6db" strokeOpacity="0.17" strokeWidth="8" />
              <path d="M30 330 C 50 220, 120 100, 300 84 S 400 40, 420 10" stroke="#cdd6db" strokeOpacity="0.14" strokeWidth="7" />
              <path d="M-10 150 C 100 160, 250 128, 410 142" stroke="#f4efe3" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="5 9" />
            </g>
            <text className="rc-map__road" fontSize="9" letterSpacing="2">
              <textPath href="#rc-lane" startOffset="8%">
                ANAND BHAWAN LANE
              </textPath>
            </text>
            <text className="rc-map__city" x="200" y="304" textAnchor="middle">
              ROURKELA
            </text>

            {/* route */}
            <path d={ROUTE} fill="none" stroke="#e4b95b" strokeOpacity="0.2" strokeWidth="10" strokeLinecap="round" />
            <path className="rc-map__route" d={ROUTE} pathLength={1} fill="none" stroke="url(#rc-route)" strokeWidth="4" strokeLinecap="round" />
            {!reduce && (
              <circle r="4.5" fill="#fff6dc" className="rc-map__car">
                <animateMotion dur="5s" begin="2.6s" repeatCount="indefinite" path={ROUTE} />
              </circle>
            )}

            {/* you */}
            <g transform="translate(46 286)">
              <circle className="rc-map__you-ring" r="10" fill="none" stroke="#cdd6db" />
              <circle r="5" fill="#cdd6db" />
              <text x="14" y="4" fontSize="10" fill="#cdd6db" letterSpacing="1">
                YOU
              </text>
            </g>

            {/* destination */}
            <g transform="translate(296 112)">
              <g className="rc-map__radar">
                <path d="M0 0 L 96 -34 A 102 102 0 0 1 96 34 Z" fill="url(#rc-wedge)" />
              </g>
              <circle className="rc-map__ripple" r="12" fill="none" stroke="#e4b95b" strokeWidth="1.5" />
              <circle className="rc-map__ripple rc-map__ripple--b" r="12" fill="none" stroke="#e4b95b" strokeWidth="1.5" />
              <circle className="rc-map__ripple rc-map__ripple--c" r="12" fill="none" stroke="#e4b95b" strokeWidth="1.5" />
              <g className="rc-map__pin">
                <path d="M0 0c-9-11-14-17-14-25a14 14 0 1 1 28 0c0 8-5 14-14 25z" fill="#e4b95b" />
                <path d="M-3 -33a8 8 0 1 0 6 0a6 6 0 1 1 -6 0z" fill="#06231f" />
              </g>
            </g>

            {/* compass */}
            <g transform="translate(360 40)">
              <circle r="18" fill="#06231f" fillOpacity="0.7" stroke="#cdd6db" strokeOpacity="0.5" />
              <g className="rc-map__needle">
                <path d="M0 -12 L4 2 L0 0 L-4 2 Z" fill="#e4b95b" />
                <path d="M0 12 L4 -2 L0 0 L-4 -2 Z" fill="#cdd6db" opacity="0.7" />
              </g>
              <text y="-21" fontSize="8" textAnchor="middle" fill="#cdd6db">
                N
              </text>
            </g>
          </svg>
        )}
        <div className="rc-map__vignette" aria-hidden="true" />
      </div>

      <div className="rc-map__card">
        <div className="rc-map__where">
          <p className="rc-map__name">{venue.name}</p>
          <p className="rc-map__addr">
            <Icon name="pin" />
            {venue.address}
          </p>
        </div>
        <div className="rc-map__actions">
          <a className="btn btn--solid" href={directions} target="_blank" rel="noopener noreferrer">
            <Icon name="navigate" />
            Get directions
          </a>
          <button type="button" className="btn" onClick={() => setLive((v) => !v)} aria-pressed={live}>
            {live ? 'Show sketch map' : 'Show live map'}
          </button>
        </div>
        {!live && <p className="rc-map__hint">The sketch is for illustration. Use Get directions for the live route.</p>}
      </div>
    </div>
  );
}
