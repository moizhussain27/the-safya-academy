/* Illustrative mini game scene for the final project.
   These are illustrations of the project type, not real student work. */

export function PlatformerScene() {
  return (
    <svg viewBox="0 0 320 180" className="sx-scene" role="img" aria-label="Illustration of a 2D platformer game with floating platforms, a timer, a level counter and a goal flag">
      <defs>
        <linearGradient id="platSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24346E" /><stop offset="1" stopColor="#4A5FB0" /></linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#platSky)" />
      <g className="twinkle"><circle cx="30" cy="30" r="1.6" fill="#fff" /><circle cx="90" cy="20" r="1.2" fill="#fff" /><circle cx="170" cy="40" r="1.6" fill="#fff" /><circle cx="250" cy="22" r="1.3" fill="#fff" /><circle cx="296" cy="56" r="1.5" fill="#fff" /></g>
      {/* platforms */}
      <g>
        <rect x="0" y="156" width="110" height="24" fill="#59C059" /><rect x="0" y="156" width="110" height="5" fill="#3F8A4A" />
        <rect x="128" y="126" width="60" height="12" rx="3" fill="#FFAB19" /><rect x="128" y="126" width="60" height="4" rx="2" fill="#E08A00" />
        <rect x="206" y="98" width="52" height="12" rx="3" fill="#9966FF" /><rect x="206" y="98" width="52" height="4" rx="2" fill="#7A4FD6" />
        <rect x="268" y="70" width="52" height="12" rx="3" fill="#4C97FF" /><rect x="268" y="70" width="52" height="4" rx="2" fill="#2F76E0" />
      </g>
      {/* spikes */}
      <path d="M118 180 l6 -12 l6 12 l6 -12 l6 12 l6 -12 l6 12z" fill="#EC5959" />
      {/* goal flag */}
      <g transform="translate(296 40)"><rect x="0" y="0" width="3" height="30" fill="#fff" /><path d="M3 2 h16 l-5 6 l5 6 h-16z" fill="#FF8A1F" /></g>
      <use href="#i-star-fill" x="150" y="104" width="16" height="16" className="coin-row" />
      <use href="#i-star-fill" x="224" y="76" width="16" height="16" className="coin-row" />
      <g className="sx-plat-jumper"><use href="#cat" x="36" y="120" width="30" height="36" /></g>
      {/* HUD: timer, level, menu */}
      <rect x="8" y="8" width="64" height="20" rx="6" fill="#9966FF" /><text x="40" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="sans-serif">LEVEL 3</text>
      <rect x="78" y="8" width="60" height="20" rx="6" fill="#FFAB19" /><text x="108" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F1B3D" fontFamily="sans-serif">⏱ 0:42</text>
      <rect x="284" y="8" width="28" height="20" rx="6" fill="rgba(255,255,255,.9)" /><path d="M291 14h14M291 18h14M291 22h14" stroke="#0F1B3D" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
