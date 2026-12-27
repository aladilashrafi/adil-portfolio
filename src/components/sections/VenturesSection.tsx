import type { Project } from '@/lib/api';
import { hostname } from '@/lib/text';
import { Spotlight } from '@/components/ui/Spotlight';
import { ventureRole } from '@/lib/ventures';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealWrapper } from '@/components/ui/RevealWrapper';
import Link from 'next/link';
import Image from 'next/image';

export function VenturesSection({ ventures }: { ventures: Project[] }) {
  if (ventures.length === 0) return null;

  return (
    <section id="ventures" className="px-6 lg:px-16 py-16 lg:py-20 bg-dark-2">
      <div className="max-w-[1200px] mx-auto">
        <SectionHeader label="Associated Ventures" title="Brands I build" titleAccent="and back" />

        <RevealWrapper delay={100}>
          <Spotlight className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
            {ventures.map((venture) => (
              <VentureCard key={venture.id} venture={venture} />
            ))}
          </Spotlight>
        </RevealWrapper>
      </div>
    </section>
  );
}

/** Company panel: words first, then the product shown inside a browser window. */
function VentureCard({ venture }: { venture: Project }) {
  const role = ventureRole(venture);

  return (
    <article
      data-spot
      className="spot spot-orange group relative h-full overflow-hidden bg-dark border border-[rgba(254,84,1,0.18)] border-t-2 border-t-orange flex flex-col transition-colors duration-200 hover:border-[rgba(254,84,1,0.5)] hover:border-t-orange"
    >
      <div className="p-6 lg:p-8 pb-6 flex-1 flex flex-col">
        {role && <p className="font-mono text-[0.72rem] tracking-[0.04em] text-orange mb-3">{role}</p>}
        <h3 className="font-display font-extrabold text-[1.5rem] lg:text-[1.7rem] text-text leading-[1.15] tracking-tight mb-3">
          <Link href={`/projects/${venture.slug}`} className="card-link after:absolute after:inset-0">
            {venture.name}
          </Link>
        </h3>
        <p className="text-[0.95rem] text-muted leading-[1.65] max-w-[52ch]">{venture.excerpt || venture.description}</p>
      </div>

      <div className="mx-6 lg:mx-8 border border-b-0 border-[rgba(1,156,255,0.18)] bg-dark-2 transition-transform duration-300 ease-out translate-y-2 group-hover:translate-y-0 group-focus-within:translate-y-0">
        <div className="flex items-center gap-1.5 px-4 h-[46px] border-b border-[rgba(1,156,255,0.12)]">
          <span className="w-2 h-2 rounded-full bg-orange" />
          <span className="w-2 h-2 rounded-full bg-blue" />
          <span className="w-2 h-2 rounded-full bg-green" />
          {venture.url && (
            <a
              href={venture.url}
              target="_blank"
              rel="noreferrer"
              className="relative z-10 ml-3 h-full inline-flex items-center gap-2 font-mono text-[0.72rem] text-muted hover:text-orange transition-colors duration-200"
            >
              <span className="underline-grow">{hostname(venture.url)}</span> <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
        <div className="relative w-full aspect-[16/9] overflow-hidden">
          {venture.image_url ? (
            <Image
              src={venture.image_url}
              alt={venture.image_alt || venture.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top"
            />
          ) : (
            <div className="image-fallback-gradient absolute inset-0" />
          )}
        </div>
      </div>
    </article>
  );
}
