'use client';

import { useState, type CSSProperties, type ReactNode } from 'react';
import { MotionToggle } from '@/components/ui/MotionToggle';
import type { TechChip } from '@/lib/tech-logos';

/** Radius of each ring (as % of the orbit's width), its share of the logos, and seconds per turn. */
const RINGS = [
  { radius: 18.5, share: 0.18, seconds: 50 },
  { radius: 31.5, share: 0.33, seconds: 75 },
  { radius: 44, share: 0.49, seconds: 100 },
];

function splitIntoRings(chips: TechChip[]) {
  const inner = Math.max(1, Math.round(chips.length * RINGS[0].share));
  const middle = Math.round(chips.length * RINGS[1].share);
  return [chips.slice(0, inner), chips.slice(inner, inner + middle), chips.slice(inner + middle)];
}

const initials = (name: string) => name.split(/\s+/).map((word) => word[0]).join('').slice(0, 3).toUpperCase();

/** Logos circling on three rings. Hovering or tapping one shows its name in the middle. */
export function TechOrbit({ chips, header }: { chips: TechChip[]; header: ReactNode }) {
  const [active, setActive] = useState<TechChip | null>(null);
  const names = chips.flatMap((chip) => chip.names);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.25fr] gap-8 lg:gap-16 items-center">
      <div>
        {header}
        <ul className="sr-only">
          {names.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>

      <div>
        <div className="orbit" aria-hidden="true" onPointerLeave={() => setActive(null)}>
          {splitIntoRings(chips).map((ring, r) => (
            <div
              key={r}
              className="orbit-ring"
              style={{ '--radius': `${RINGS[r].radius}cqw`, '--turn': `${RINGS[r].seconds}s`, '--way': r % 2 ? 'reverse' : 'normal', '--unway': r % 2 ? 'normal' : 'reverse' } as CSSProperties}
            >
              {ring.map((chip, i) => (
                <div key={chip.names[0]} className="orbit-slot" style={{ '--angle': `${(360 / ring.length) * i}deg` } as CSSProperties}>
                  <div
                    className="orbit-chip"
                    data-active={active === chip || undefined}
                    onPointerEnter={() => setActive(chip)}
                    onClick={() => setActive(chip)}
                  >
                    {chip.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={chip.logo} alt="" width={32} height={32} loading="lazy" />
                    ) : (
                      <span className="font-display font-bold text-[clamp(10px,2.4cqw,14px)] text-[#0175bf]">{initials(chip.names[0])}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ))}
          <div className="orbit-core">
            <span className={active ? 'text-blue' : 'text-text'}>
              {active
                ? active.names.map((name) => <span key={name} className="block py-px">{name}</span>)
                : `${names.length} tools`}
            </span>
          </div>
        </div>
        <div className="flex justify-center mt-2">
          <MotionToggle label="the technology orbit" />
        </div>
      </div>
    </div>
  );
}
