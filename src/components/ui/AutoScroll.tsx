'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { AUTO_SCROLL_COPIES } from '@/lib/auto-scroll';

/**
 * An endless row that drifts on its own and can be dragged or swiped. The caller
 * renders the row AUTO_SCROLL_COPIES times.
 * It slows to a stop under the mouse, on keyboard focus, or when the section is
 * paused, and never drifts for visitors who prefer reduced motion.
 */
export function AutoScroll({ children, speed = 40, className = '' }: { children: ReactNode; speed?: number; className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;

    const section = root.closest('section');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let pos = 0;
    let velocity = 0;
    let hovered = false;
    let focused = false;
    let drag: { id: number; startX: number; lastX: number; lastT: number; moved: boolean } | null = null;
    let suppressClick = false;
    let frame = 0;
    let last = 0;

    const wrap = (v: number) => (width ? ((v % width) + width) % width : 0);
    const render = () => {
      track.style.transform = `translate3d(${-pos}px,0,0)`;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!drag?.moved) {
        const still = hovered || focused || reduced.matches || section?.hasAttribute('data-paused');
        velocity += ((still ? 0 : speed) - velocity) * Math.min(1, dt * 5);
        pos = wrap(pos + velocity * dt);
        render();
      }
      frame = requestAnimationFrame(tick);
    };

    const sizes = new ResizeObserver(() => {
      width = track.scrollWidth / AUTO_SCROLL_COPIES;
      pos = wrap(pos);
      render();
    });
    sizes.observe(track);

    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    visibility.observe(root);

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') hovered = true;
    };
    const onLeave = () => {
      hovered = false;
    };
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      suppressClick = false;
      drag = { id: e.pointerId, startX: e.clientX, lastX: e.clientX, lastT: e.timeStamp, moved: false };
    };
    const onMove = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.moved) {
        if (Math.abs(e.clientX - drag.startX) < 6) return;
        drag.moved = true;
        root.setPointerCapture(e.pointerId);
      }
      const dx = drag.lastX - e.clientX;
      const dt = Math.max(e.timeStamp - drag.lastT, 1) / 1000;
      velocity = Math.max(-1800, Math.min(1800, dx / dt));
      drag.lastX = e.clientX;
      drag.lastT = e.timeStamp;
      pos = wrap(pos + dx);
      render();
    };
    const onUp = () => {
      suppressClick = !!drag?.moved;
      drag = null;
    };
    const onClick = (e: MouseEvent) => {
      if (!suppressClick) return;
      e.preventDefault();
      e.stopPropagation();
      suppressClick = false;
    };
    const onFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      if (!target.matches(':focus-visible')) return;
      focused = true;
      root.scrollLeft = 0;
      const item = target.closest('li');
      if (item) pos = Math.max(0, item.offsetLeft - 24);
      render();
    };
    const onFocusOut = () => {
      focused = false;
    };
    const onDragStart = (e: DragEvent) => e.preventDefault();

    root.addEventListener('pointerenter', onEnter);
    root.addEventListener('pointerleave', onLeave);
    root.addEventListener('pointerdown', onDown);
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerup', onUp);
    root.addEventListener('pointercancel', onUp);
    root.addEventListener('click', onClick, true);
    root.addEventListener('focusin', onFocusIn);
    root.addEventListener('focusout', onFocusOut);
    root.addEventListener('dragstart', onDragStart);
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      visibility.disconnect();
      root.removeEventListener('pointerenter', onEnter);
      root.removeEventListener('pointerleave', onLeave);
      root.removeEventListener('pointerdown', onDown);
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerup', onUp);
      root.removeEventListener('pointercancel', onUp);
      root.removeEventListener('click', onClick, true);
      root.removeEventListener('focusin', onFocusIn);
      root.removeEventListener('focusout', onFocusOut);
      root.removeEventListener('dragstart', onDragStart);
    };
  }, [speed]);

  return (
    <div ref={rootRef} className={`fade-x overflow-hidden touch-pan-y select-none cursor-grab active:cursor-grabbing ${className}`}>
      <div ref={trackRef} className="relative flex w-max will-change-transform">
        {children}
      </div>
    </div>
  );
}
