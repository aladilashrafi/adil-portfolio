'use client';

import { useState, type CSSProperties } from 'react';
import { MotionToggle } from '@/components/ui/MotionToggle';

export interface OrbitItem {
  name: string;
  slug: string;
  logo: string;
}

/** Radius of each ring (as % of the orbit's width), its share of the logos, and seconds per turn. */
const RINGS = [
  { radius: 18.5, share: 0.18, seconds: 50 },
  { radius: 31.5, share: 0.33, seconds: 75 },
  { radius: 44, share: 0.49, seconds: 100 },
];

function splitIntoRings(items: OrbitItem[]) {
  const inner = Math.max(1, Math.round(items.length * RINGS[0].share));
  const middle = Math.round(items.length * RINGS[1].share);
  return [items.slice(0, inner), items.slice(inner, inner + middle), items.slice(inner + middle)];
}

/** Logos circling on three rings, beside a named list. Pointing at either one lights up the other. */
export function TechOrbit({ items, header }: { items: OrbitItem[]; header: React.ReactNode }) {
  const [active, setActive] = useState<OrbitItem | null>(null);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
      <div>
        {header}
        <ul className="list-none hidden lg:flex flex-wrap gap-2.5">{items.map(pill)}</ul>
      </div>

      <div>
        <div className="orbit" aria-hidden="true" onPointerLeave={() => setActive(null)}>
          {splitIntoRings(items).map((ring, r) => (
            <div
              key={r}
              className="orbit-ring"
              style={{ '--radius': `${RINGS[r].radius}cqw`, '--turn': `${RINGS[r].seconds}s`, '--way': r % 2 ? 'reverse' : 'normal', '--unway': r % 2 ? 'normal' : 'reverse' } as CSSProperties}
            >
              {ring.map((item, i) => (
                <div key={item.slug} className="orbit-slot" style={{ '--angle': `${(360 / ring.length) * i}deg` } as CSSProperties}>
                  <div
                    className="orbit-chip"
                    data-active={active?.slug === item.slug || undefined}
                    onPointerEnter={() => setActive(item)}
                    onClick={() => setActive(item)}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.logo} alt="" width={32} height={32} loading="lazy" />
                  </div>
                </div>
              ))}
            </div>
          ))}
          <div className="orbit-core">
            <span className={active ? 'text-blue' : 'text-text'}>{active ? active.name : `${items.length} tools`}</span>
          </div>
        </div>
        <div className="flex justify-center mt-2">
          <MotionToggle label="the technology orbit" />
        </div>
        <ul className="list-none flex lg:hidden flex-wrap justify-center md:justify-start gap-2.5 mt-6">{items.map(pill)}</ul>
      </div>
    </div>
  );

  function pill(item: OrbitItem) {
    const on = active?.slug === item.slug;
    return (
      <li
        key={item.slug}
        onPointerEnter={() => setActive(item)}
        onPointerLeave={() => setActive(null)}
        className={`inline-flex items-center gap-2 border pl-1.5 pr-3 py-1.5 rounded-[3px] text-[0.8rem] transition-colors duration-200 ${
          on ? 'border-blue text-text bg-[rgba(1,156,255,0.14)]' : 'border-[rgba(1,156,255,0.18)] text-muted bg-[rgba(1,156,255,0.05)]'
        }`}
      >
        <span className="w-6 h-6 rounded-[2px] bg-white flex items-center justify-center shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.logo} alt="" width={16} height={16} loading="lazy" className="w-4 h-4" />
        </span>
        {item.name}
      </li>
    );
  }
}
