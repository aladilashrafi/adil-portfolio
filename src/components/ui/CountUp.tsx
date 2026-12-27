'use client';

import { useEffect, useRef } from 'react';

const DURATION = 900;

/** Counts up to the number inside values such as "30+" or "4+". Other text is shown as is. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/^(\D*)(\d+)(\D*)$/);
    if (!el || !match || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const [, before, digits, after] = match;
    const target = Number(digits);
    let frame = 0;
    let start = 0;

    const step = (now: number) => {
      start ||= now;
      const t = Math.min((now - start) / DURATION, 1);
      el.textContent = `${before}${Math.round(target * (1 - (1 - t) ** 3))}${after}`;
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value]);

  return (
    <span ref={ref} aria-label={value} className="tabular-nums">
      {value}
    </span>
  );
}
