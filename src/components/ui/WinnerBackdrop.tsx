/**
 * Celebration behind a winning project's page: a black stage with a glow that
 * drifts through colours on its own, confetti falling slowly and sparkles that
 * twinkle. CSS only (see `.win-*` in styles.css); positions are computed from
 * the index so every render looks the same. Static with "reduce motion".
 */
const confetti = Array.from({ length: 12 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  delay: -((i * 53) % 18),
  duration: 14 + ((i * 7) % 9),
  size: 6 + ((i * 5) % 7),
  hue: [0, 45, 200, 140, 285][i % 5],
}));

const sparkles = Array.from({ length: 6 }, (_, i) => ({
  left: 6 + ((i * 29) % 88),
  top: 8 + ((i * 41) % 70),
  delay: -((i * 13) % 7),
  size: 14 + ((i * 3) % 10),
}));

export function WinnerBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="win-glow win-glow-0" />
      <div className="win-glow win-glow-1" />
      <div className="win-glow win-glow-2" />
      {confetti.map((c, i) => (
        <span
          key={i}
          className="win-confetti"
          style={{
            left: `${c.left}%`,
            width: c.size,
            height: c.size * 1.7,
            background: `hsl(${c.hue} 90% 58%)`,
            animationDuration: `${c.duration}s`,
            animationDelay: `${c.delay}s`,
          }}
        />
      ))}
      {sparkles.map((s, i) => (
        <span key={i} className="win-sparkle" style={{ left: `${s.left}%`, top: `${s.top}%`, fontSize: s.size, animationDelay: `${s.delay}s` }}>
          ✦
        </span>
      ))}
    </div>
  );
}
