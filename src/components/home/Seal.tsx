/** The gold seal for the 10-month title, with the academy's own logo at its centre. */
export default function Seal({ id }: { id: string }) {
  const points = Array.from({ length: 48 }, (_, i) => {
    const r = i % 2 ? 91 : 99, a = (i / 48) * Math.PI * 2;
    return `${(100 + r * Math.sin(a)).toFixed(1)},${(100 - r * Math.cos(a)).toFixed(1)}`;
  }).join(" ");
  return (
    <span className="seal">
      <svg viewBox="0 0 200 262" aria-hidden="true">
        <path d="M58 150L34 254l36-15 22 22 18-96zM142 150l24 104-36-15-22 22-18-96z" fill="#1D4FE0" />
        <polygon points={points} fill="#E0A100" />
        <circle cx="100" cy="100" r="86" fill="#FFD43B" />
        <circle cx="100" cy="100" r="54" fill="#0B1440" />
        <path id={id} d="M100 100m-64 0a64 64 0 1 1 128 0a64 64 0 1 1 -128 0" fill="none" />
        <text fill="#0B1440" fontSize="16.5" fontWeight="800" fontFamily="var(--font-display)" textLength="394" lengthAdjust="spacing"><textPath href={`#${id}`}>CERTIFIED GAME DEVELOPER • TSACGD •</textPath></text>
      </svg>
      <img src="/assets/logo-mark.webp" alt="" width={120} height={120} loading="lazy" decoding="async" />
    </span>
  );
}
