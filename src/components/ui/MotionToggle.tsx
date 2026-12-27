'use client';

import { Pause, Play } from 'lucide-react';
import { useState } from 'react';

/** Pauses every moving part of the section it sits in. */
export function MotionToggle({ label }: { label: string }) {
  const [paused, setPaused] = useState(false);
  const Icon = paused ? Play : Pause;

  return (
    <button
      type="button"
      aria-label={`${paused ? 'Play' : 'Pause'} ${label}`}
      onClick={(e) => {
        e.currentTarget.closest('section')?.toggleAttribute('data-paused', !paused);
        setPaused(!paused);
      }}
      className="motion-reduce:hidden inline-flex items-center gap-2 min-h-11 px-3 font-mono text-[0.7rem] tracking-[0.08em] uppercase text-muted hover:text-blue transition-colors duration-200"
    >
      <Icon size={14} aria-hidden="true" /> {paused ? 'Play' : 'Pause'}
    </button>
  );
}
