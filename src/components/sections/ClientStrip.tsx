import type { Client } from '@/lib/api';
import Image from 'next/image';

const MIN_ITEMS = 10;

/**
 * Client logos at the foot of the hero. Logos arrive as square tiles in clashing
 * brand colours, so each sits in an identical muted tile next to its name.
 */
export function ClientStrip({ clients }: { clients: Client[] }) {
  if (!Array.isArray(clients) || clients.length === 0) return null;

  // Repeat short lists so one copy is always wider than the strip.
  const repeats = Math.ceil(MIN_ITEMS / clients.length);
  const row = Array.from({ length: repeats }, () => clients).flat();

  return (
    <div className="mt-10 lg:mt-12 border-t border-[rgba(1,156,255,0.12)] py-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
      <p className="font-mono text-[0.7rem] tracking-[0.14em] uppercase text-muted text-center md:text-left shrink-0">
        Worked with
      </p>
      <ul className="sr-only">
        {clients.map((client) => (
          <li key={client.id}>{client.name}</li>
        ))}
      </ul>
      <div className="marquee min-w-0 flex-1" aria-hidden="true">
        <div className="marquee-track">
          {[...row, ...row].map((client, i) => (
            <div
              key={i}
              data-duplicate={i >= clients.length ? '' : undefined}
              className="group flex items-center gap-3 pr-10 lg:pr-12"
            >
              {client.logo && (
                <Image
                  src={client.logo}
                  alt=""
                  width={40}
                  height={40}
                  className="client-logo w-10 h-10 object-contain bg-white"
                />
              )}
              <span className="font-display font-semibold text-[0.95rem] text-muted whitespace-nowrap transition-colors duration-200 group-hover:text-text">
                {client.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
