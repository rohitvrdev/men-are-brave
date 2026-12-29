import React, { useMemo } from 'react';
import './Atmosphere.css';

function seeded(seed) {
  let x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function StarField({ count = 36, className = '' }) {
  const stars = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const size = 1.4 + seeded(i + 1) * 2.4;
        return {
          id: i,
          left: `${(seeded(i + 101) * 98 + 1).toFixed(2)}%`,
          top: `${(seeded(i + 202) * 96 + 2).toFixed(2)}%`,
          size: `${size.toFixed(1)}px`,
          duration: `${(3.2 + seeded(i + 303) * 4.4).toFixed(2)}s`,
          delay: `${(seeded(i + 404) * 5).toFixed(2)}s`,
          min: (0.16 + seeded(i + 505) * 0.22).toFixed(2),
          max: (0.62 + seeded(i + 606) * 0.36).toFixed(2),
          warm: i % 3 === 0,
        };
      }),
    [count]
  );

  return (
    <div className={`star-field ${className}`} aria-hidden="true">
      {stars.map((s) => (
        <span
          key={s.id}
          className={`star-dot ${s.warm ? 'star-dot--warm' : ''}`}
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            animationDuration: s.duration,
            animationDelay: s.delay,
            '--s-min': s.min,
            '--s-max': s.max,
          }}
        />
      ))}
    </div>
  );
}

export function FloatingMotes({ count = 16, tone = 'gold', className = '' }) {
  const motes = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${(seeded(i + 707) * 92 + 4).toFixed(2)}%`,
        top: `${(seeded(i + 808) * 78 + 14).toFixed(2)}%`,
        size: `${(2.2 + seeded(i + 909) * 3.4).toFixed(1)}px`,
        duration: `${(8 + seeded(i + 1010) * 9).toFixed(2)}s`,
        delay: `${(seeded(i + 1111) * 8).toFixed(2)}s`,
        drift: `${((seeded(i + 1212) - 0.5) * 36).toFixed(0)}px`,
        opacity: (0.28 + seeded(i + 1313) * 0.42).toFixed(2),
      })),
    [count]
  );

  return (
    <div className={`floating-motes ${className}`} aria-hidden="true">
      {motes.map((m) => (
        <span
          key={m.id}
          className={`mote-dot mote-dot--${tone}`}
          style={{
            left: m.left,
            top: m.top,
            width: m.size,
            height: m.size,
            animationDuration: m.duration,
            animationDelay: m.delay,
            '--p-drift': m.drift,
            '--p-opacity': m.opacity,
          }}
        />
      ))}
    </div>
  );
}
