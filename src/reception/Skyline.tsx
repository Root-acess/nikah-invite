/** A mosque skyline in two layers with lit windows. Pure SVG, no images. */

// x, y, delay (s)
const WINDOWS: Array<[number, number, number]> = [
  [560, 168, 0.2], [592, 168, 1.1], [624, 168, 2.3], [656, 168, 0.7],
  [560, 192, 1.7], [592, 192, 0.4], [624, 192, 2.8], [656, 192, 1.3],
  [108, 176, 0.9], [150, 160, 2.1], [186, 184, 0.3], [1010, 170, 1.5], [1052, 186, 0.6], [1096, 160, 2.6],
  [303, 120, 1.9], [879, 120, 0.5],
];

function Minaret({ x }: { x: number }) {
  return (
    <g>
      <rect x={x} y={76} width={26} height={160} />
      <rect x={x - 6} y={104} width={38} height={7} />
      <rect x={x - 3} y={140} width={32} height={5} />
      <path d={`M${x - 3} 76 L${x + 13} 30 L${x + 29} 76 Z`} />
      <path d={`M${x + 13} 30 L${x + 13} 12`} stroke="#0a2d29" strokeWidth="2" />
      <circle cx={x + 13} cy={9} r={4} fill="#e4b95b" opacity="0.9" />
    </g>
  );
}

export function Skyline() {
  return (
    <svg className="rc-skyline" viewBox="0 0 1200 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      {/* far layer */}
      <g fill="#0b3029" className="rc-skyline__far">
        <path d="M0 240V170h60v-24h50v40h70v-30h60v54h90v-48h50v48h120v-60h70v60h160v-40h60v40h120v-70h60v70h130v-50h70v50h90v-34h60v34Z" />
      </g>
      {/* near layer: the mosque */}
      <g fill="#05181a" className="rc-skyline__near">
        <path d="M0 240V196h90v-30h70v30h60v-16h60v60Z" />
        <path d="M980 240V190h50v-26h70v26h40v-12h60v62Z" />
        <rect x={500} y={150} width={200} height={90} />
        <path d="M486 150 A114 120 0 0 1 714 150 Z" />
        <path d="M600 30 L600 8" stroke="#05181a" strokeWidth="3" />
        <path d="M385 150 A52 52 0 0 1 489 150 Z" />
        <path d="M711 150 A52 52 0 0 1 815 150 Z" />
        <rect x={385} y={150} width={104} height={90} />
        <rect x={711} y={150} width={104} height={90} />
        <Minaret x={290} />
        <Minaret x={866} />
        <rect x={0} y={228} width={1200} height={12} />
      </g>
      {/* crescent on the dome */}
      <g transform="translate(600 14)" fill="#e4b95b">
        <path d="M-6 0a7 7 0 1 0 8 -6a5.5 5.5 0 1 1 -8 6z" />
      </g>
      {/* lit windows */}
      <g fill="#e4b95b">
        {WINDOWS.map(([x, y, d]) => (
          <rect key={`${x}-${y}`} className="rc-win" x={x} y={y} width={9} height={14} rx={4} style={{ animationDelay: `${d}s` }} />
        ))}
      </g>
    </svg>
  );
}
