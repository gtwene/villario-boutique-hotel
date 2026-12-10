'use client';

import { animate, useInView } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { FadeUp } from './MotionPrimitives';

function Counter({
  to,
  suffix = '',
}: {
  to: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, to, {
      duration: 2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        node.textContent = Math.round(v).toLocaleString() + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, to, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

const STATS = [
  { value: 14, suffix: '', label: 'Private rooms & suites' },
  { value: 500, suffix: '', label: 'Seat outdoor event space' },
  { value: 60, suffix: '', label: 'Seat conference room' },
  { value: 24, suffix: '/7', label: 'Room service & front desk' },
];

export function StatsStrip() {
  return (
    <section className="stats-strip">
      <div className="container stats-grid">
        {STATS.map((s, i) => (
          <FadeUp key={s.label} delay={i * 0.1}>
            <div className="stat">
              <strong>
                <Counter to={s.value} suffix={s.suffix} />
              </strong>
              <span>{s.label}</span>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
