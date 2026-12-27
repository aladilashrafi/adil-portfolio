'use client';

import { useEffect, useRef, useState } from 'react';

/** Fills from the left the first time it scrolls into view. */
export function SkillBar({ percentage }: { percentage: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShown(true);
        observer.disconnect();
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="h-[3px] w-full bg-[rgba(1,156,255,0.12)] overflow-hidden">
      <div
        className="h-full w-full bg-gradient-to-r from-blue to-[rgba(254,84,1,0.8)] origin-left transition-transform duration-700 ease-out"
        style={{ transform: `scaleX(${shown ? percentage / 100 : 0})` }}
      />
    </div>
  );
}
