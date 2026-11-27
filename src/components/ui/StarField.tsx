import { useMemo } from 'react';

interface StarFieldProps {
  count?: number;
  className?: string;
  /** base opacity scale 0–1 */
  opacity?: number;
}

/** Atmospheric twinkling star background (deterministic positions). */
export default function StarField({ count = 70, className = '', opacity = 1 }: StarFieldProps) {
  const stars = useMemo(() => {
    // deterministic pseudo-random so SSR/renders stay stable
    let seed = 987654321;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    return Array.from({ length: count }, () => ({
      left: rand() * 100,
      top: rand() * 100,
      size: 1 + rand() * 2.2,
      delay: rand() * 6,
      duration: 2.6 + rand() * 4.5,
      gold: rand() > 0.62,
    }));
  }, [count]);

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ opacity }}
      aria-hidden
    >
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            background: s.gold ? 'var(--gold-bright)' : '#ffffff',
            boxShadow: s.gold ? '0 0 8px rgba(216,189,138,0.8)' : '0 0 6px rgba(255,255,255,0.6)',
            animation: `twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
