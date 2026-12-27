import type { Project } from '@/lib/api';
import { ventureRole } from '@/lib/ventures';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealWrapper } from '@/components/ui/RevealWrapper';
import Link from 'next/link';
import Image from 'next/image';

export function VenturesSection({ ventures }: { ventures: Project[] }) {
  if (ventures.length === 0) return null;

  return (
    <section id="ventures" className="px-6 lg:px-16 py-24 bg-dark-2">
      <div className="max-w-[1200px] mx-auto">
        <SectionHeader label="Associated Ventures" title="Brands I build" titleAccent="and back" />

        <RevealWrapper delay={100}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {ventures.map((venture) => (
              <VentureCard key={venture.id} venture={venture} />
            ))}
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}

function VentureCard({ venture }: { venture: Project }) {
  const role = ventureRole(venture);

  return (
    <article
      className="group bg-dark border border-[rgba(1,156,255,0.08)] relative overflow-hidden transition-all duration-300 hover:border-[rgba(1,156,255,0.25)] hover:-translate-y-1 flex flex-col h-full"
      style={{ borderRadius: '3px' }}
    >
      <Link href={`/projects/${venture.slug}`} className="absolute inset-0 z-0" aria-label={venture.name} />

      <div className="relative w-full aspect-video overflow-hidden pointer-events-none">
        {venture.image_url ? (
          <Image
            src={venture.image_url}
            alt={venture.image_alt || venture.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="image-fallback-gradient absolute inset-0" />
        )}
      </div>

      <div className="relative z-10 pointer-events-none p-7 flex-1 flex flex-col">
        {role && (
          <p className="font-mono text-[0.58rem] tracking-[0.16em] uppercase text-orange mb-4">{role}</p>
        )}
        <h3 className="font-display font-bold text-[1.35rem] text-text leading-tight mb-3">{venture.name}</h3>
        <p className="text-[0.88rem] text-muted leading-[1.65] line-clamp-3">
          {venture.excerpt || venture.description}
        </p>
      </div>

      <div className="mt-auto relative z-20 px-7 pb-7 flex flex-wrap gap-3 pointer-events-none">
        <Link
          href={`/projects/${venture.slug}`}
          className="pointer-events-auto inline-flex items-center gap-2 text-[0.65rem] font-mono tracking-[0.12em] uppercase text-text border border-[rgba(1,156,255,0.15)] px-4 py-2 hover:bg-blue hover:text-white transition-all duration-200"
          style={{ borderRadius: '2px' }}
        >
          Read more
        </Link>
        {venture.url && (
          <a
            href={venture.url}
            target="_blank"
            rel="noreferrer"
            className="pointer-events-auto inline-flex items-center gap-2 text-[0.65rem] font-mono tracking-[0.12em] uppercase text-text border border-[rgba(1,156,255,0.15)] px-4 py-2 hover:bg-blue hover:text-white transition-all duration-200"
            style={{ borderRadius: '2px' }}
          >
            Visit site ↗
          </a>
        )}
      </div>
    </article>
  );
}
