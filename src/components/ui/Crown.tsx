/** A little gold champion crown, tilted like it was just put on. Used for first place only. */
export function Crown({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 48" role="img" aria-label="Coroa de campeão" className={`-rotate-12 ${className}`}>
      <defs>
        <linearGradient id="crown-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe27a" />
          <stop offset="1" stopColor="#f0a41a" />
        </linearGradient>
      </defs>
      <path d="M6 40 L2 12 L19 25 L32 4 L45 25 L62 12 L58 40 Z" fill="url(#crown-gold)" stroke="#b9730a" strokeWidth="2" strokeLinejoin="round" />
      <rect x="6" y="40" width="52" height="6" rx="2" fill="#f0a41a" stroke="#b9730a" strokeWidth="2" />
      <circle cx="2" cy="12" r="3.5" fill="#ff4d5e" />
      <circle cx="32" cy="4" r="3.5" fill="#ff4d5e" />
      <circle cx="62" cy="12" r="3.5" fill="#ff4d5e" />
      <circle cx="32" cy="30" r="3" fill="#fff6c9" />
    </svg>
  );
}
