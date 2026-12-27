'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/** Depth stops increasing after this many cards, so old ones stay readable at the edge. */
const MAX_DEPTH = 3;

/**
 * Cards that pin below the menu while the next one slides over them. The pinning
 * is CSS (`.stack-item`); this only shrinks a card as it gets covered and drifts
 * its artwork (`--drift`) for a parallax feel.
 */
export function StackCards({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const items = Array.from(list.children) as HTMLElement[];
    let frame = 0;

    const update = () => {
      frame = 0;
      const boxes = items.map((item) => item.getBoundingClientRect());
      const covered = boxes.map((box, i) => {
        const next = boxes[i + 1];
        return next ? Math.max(0, Math.min(1, (box.bottom - next.top) / box.height)) : 0;
      });
      let depth = 0;
      for (let i = items.length - 1; i >= 0; i--) {
        depth = Math.min(MAX_DEPTH, depth + covered[i]);
        const card = items[i].firstElementChild as HTMLElement;
        const middle = (boxes[i].top + boxes[i].height / 2) / window.innerHeight - 0.5;
        card.style.setProperty('--scale', String(1 - depth * 0.03));
        card.style.setProperty('--shade', String(Math.min(1, depth) * 0.45));
        card.style.setProperty('--drift', `${Math.max(-1, Math.min(1, middle)) * 48}px`);
      }
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <ol ref={ref} className="list-none">
      {children}
    </ol>
  );
}
