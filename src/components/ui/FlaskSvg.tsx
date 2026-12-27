import type { CSSProperties } from 'react';

const BLUE = '1,156,255';
const ORANGE = '254,84,1';

/** Circle position, and the x of the flask wall its line starts from. Listed in order of appearance. */
const INGREDIENTS = [
  { label: 'SEO', x: 68, y: 165, wall: 155, rgb: ORANGE },
  { label: 'PPC', x: 332, y: 142, wall: 245, rgb: BLUE },
  { label: 'WEB', x: 58, y: 265, wall: 149, rgb: BLUE },
  { label: 'SMM', x: 342, y: 245, wall: 247, rgb: ORANGE },
];

export function FlaskSvg() {
  return (
    <svg viewBox="40 20 320 360" xmlns="http://www.w3.org/2000/svg" width="500" height="525" className="max-w-full h-auto">
      {/* flask body */}
      <path
        d="M155 85 L155 225 Q155 285 128 315 L272 315 Q245 285 245 225 L245 85 Z"
        fill="rgba(1,156,255,0.12)"
        stroke="rgba(1,156,255,0.45)"
        strokeWidth="1.5"
      />
      {/* flask neck */}
      <rect x="140" y="62" width="120" height="29" rx="3" fill="none" stroke="rgba(1,156,255,0.35)" strokeWidth="1.5" />
      {/* liquid fill */}
      <path d="M157 248 Q157 285 130 312 L270 312 Q243 285 243 248 Z" fill="rgba(1,156,255,0.25)" />
      {/* bubbles */}
      <circle className="bubble" cx="185" cy="278" r="6" fill="rgba(1,156,255,0.35)" stroke="rgba(1,156,255,0.65)" strokeWidth="1" />
      <circle className="bubble bubble-b2" cx="210" cy="294" r="4" fill="rgba(254,84,1,0.35)" stroke="rgba(254,84,1,0.65)" strokeWidth="1" />
      <circle className="bubble bubble-b3" cx="196" cy="304" r="3" fill="rgba(1,156,255,0.25)" stroke="rgba(1,156,255,0.55)" strokeWidth="1" />
      {/* ingredients: each circle rides the tip of its line out from the flask */}
      {INGREDIENTS.map(({ label, x, y, wall, rgb }, i) => {
        const edge = x < wall ? x + 19 : x - 19;
        const style = { '--from': `${wall - edge}px`, '--origin': `${wall}px ${y}px`, '--delay': `${0.3 + i * 0.3}s` } as CSSProperties;
        return (
          <g key={label} style={style}>
            <line className="flask-line" x1={wall} y1={y} x2={edge} y2={y} stroke={`rgba(${rgb},0.5)`} strokeWidth="1" strokeDasharray="3 4" />
            <circle className="flask-drop" cx={edge} cy={y} r="2.5" fill={`rgb(${rgb})`} />
            <g className="flask-node">
              <circle cx={x} cy={y} r="19" fill={`rgba(${rgb},0.15)`} stroke={`rgba(${rgb},0.55)`} strokeWidth="1" />
              <text x={x} y={y + 3} textAnchor="middle" fontFamily="Space Mono,monospace" fontSize="8" fill={`rgb(${rgb})`}>{label}</text>
            </g>
          </g>
        );
      })}

      <text x="200" y="40" textAnchor="middle" fontFamily="Space Mono,monospace" fontSize="9" fill="rgba(1,156,255,0.6)" letterSpacing="1">Mktg + Data + Creative</text>
      <text x="200" y="358" textAnchor="middle" fontFamily="Space Mono,monospace" fontSize="10" fill="rgba(1,156,255,0.7)" letterSpacing="2">→  GROWTH</text>
    </svg>
  );
}
