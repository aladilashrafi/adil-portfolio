'use client';

import type { PointerEvent, ReactNode } from 'react';

/**
 * Tracks the pointer over any child marked `data-spot` and exposes its position
 * as --mx / --my, which globals.css uses to draw a soft glow under the cursor.
 */
export function Spotlight({ children, className = '' }: { children: ReactNode; className?: string }) {
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const card = (e.target as HTMLElement).closest<HTMLElement>('[data-spot]');
    if (!card) return;
    const box = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - box.left}px`);
    card.style.setProperty('--my', `${e.clientY - box.top}px`);
  };

  return (
    <div className={className} onPointerMove={onPointerMove}>
      {children}
    </div>
  );
}
