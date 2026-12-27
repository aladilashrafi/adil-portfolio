'use client';

import { useRef, type PointerEvent, type ReactNode } from 'react';

const MAX_SHIFT = 10;

/** Moves its content a few pixels with the mouse. Ignores touch and reduced-motion users. */
export function Tilt({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const move = (x: number, y: number) => {
    if (ref.current) ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = e.currentTarget.getBoundingClientRect();
    move(
      ((e.clientX - box.left) / box.width - 0.5) * 2 * MAX_SHIFT,
      ((e.clientY - box.top) / box.height - 0.5) * 2 * MAX_SHIFT
    );
  };

  return (
    <div className={className} onPointerMove={onPointerMove} onPointerLeave={() => move(0, 0)}>
      <div ref={ref} className="w-full h-full transition-transform duration-300 ease-out">
        {children}
      </div>
    </div>
  );
}
