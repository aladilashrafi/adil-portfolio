'use client';

import { useEffect, useRef, useState } from 'react';
import type { ExperienceItem } from '@/lib/api';

/** The marker sits level with this point of the screen while scrolling. */
const READING_LINE = 0.55;

/** Work history whose marker travels down the line, colouring it, as you scroll. */
export function Timeline({ jobs }: { jobs: ExperienceItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const markerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const track = trackRef.current;
      if (!track || !fillRef.current || !markerRef.current) return;
      const box = track.getBoundingClientRect();
      const y = Math.max(0, Math.min(box.height, window.innerHeight * READING_LINE - box.top));
      fillRef.current.style.transform = `scaleY(${box.height ? y / box.height : 0})`;
      markerRef.current.style.transform = `translateY(${y}px)`;
      let current = 0;
      itemRefs.current.forEach((item, i) => {
        if (item && item.getBoundingClientRect().top - box.top <= y + 4) current = i;
      });
      setActive(current);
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
    <div className="relative">
      <div ref={trackRef} aria-hidden="true" className="absolute left-[7px] top-2 bottom-0 w-0.5 bg-[rgba(1,156,255,0.16)]">
        <div ref={fillRef} className="absolute inset-0 origin-top bg-gradient-to-b from-orange to-blue" style={{ transform: 'scaleY(0)' }} />
        <div ref={markerRef} className="absolute z-10 -left-[7px] -top-2 w-4 h-4 rounded-full bg-orange border-[3px] border-dark-2 shadow-[0_0_0_2px_var(--color-orange),0_0_18px_4px_rgba(254,84,1,0.5)]" />
      </div>

      <ol className="list-none space-y-12 pl-9 sm:pl-11">
        {jobs.map((job, i) => (
          <li key={job.id} ref={(el) => { itemRefs.current[i] = el; }} className="relative">
            <span
              aria-hidden="true"
              className={`absolute -left-[33px] sm:-left-[41px] top-[3px] w-2.5 h-2.5 rounded-full border-2 transition-colors duration-300 ${
                i <= active ? 'bg-blue border-blue' : 'bg-dark-2 border-[rgba(1,156,255,0.4)]'
              }`}
            />
            <p className={`font-mono text-[0.7rem] tracking-[0.1em] uppercase mb-3 transition-colors duration-300 ${i === active ? 'text-orange' : 'text-muted'}`}>
              {job.period}
            </p>
            <h3 className="font-display font-bold text-[1.2rem] text-text leading-tight mb-1.5">{job.role}</h3>
            <div className="text-[0.88rem] text-blue font-medium mb-4">
              {job.company_url ? (
                <a href={job.company_url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {job.company}
                </a>
              ) : (
                job.company
              )}
            </div>
            <div
              className="text-[0.9rem] text-muted leading-[1.7] [&_strong]:text-text [&_strong]:font-medium [&_a]:text-blue [&_a]:hover:underline"
              dangerouslySetInnerHTML={{ __html: job.description }}
            />
          </li>
        ))}
      </ol>
    </div>
  );
}
