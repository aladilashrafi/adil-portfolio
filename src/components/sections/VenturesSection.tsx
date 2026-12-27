import type { Project } from '@/lib/api';
import { hostname } from '@/lib/text';
import { ventureRole } from '@/lib/ventures';
import { AUTO_SCROLL_COPIES } from '@/lib/auto-scroll';
import { AutoScroll } from '@/components/ui/AutoScroll';
import { MotionToggle } from '@/components/ui/MotionToggle';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealWrapper } from '@/components/ui/RevealWrapper';
import Link from 'next/link';
import Image from 'next/image';

export function VenturesSection({ ventures }: { ventures: Project[] }) {
  if (ventures.length === 0) return null;

  return (
    <section id="ventures" className="py-16 lg:py-20 bg-dark-2 overflow-hidden">
      <div className="px-6 lg:px-16">
        <div className="max-w-[1200px] mx-auto">
          <SectionHeader label="Associated Ventures" title="Brands I build" titleAccent="and back" />
        </div>
      </div>

      <RevealWrapper delay={100}>
        <AutoScroll speed={32}>
          {Array.from({ length: AUTO_SCROLL_COPIES }, (_, copy) => (
            <ul key={copy} aria-hidden={copy > 0 || undefined} className="list-none flex shrink-0">
              {ventures.map((venture) => (
                <li key={venture.id} className="pr-5 lg:pr-7">
                  <VentureCard venture={venture} tabIndex={copy > 0 ? -1 : undefined} />
                </li>
              ))}
            </ul>
          ))}
        </AutoScroll>
      </RevealWrapper>

      <div className="mt-6 flex justify-center">
        <MotionToggle label="the ventures carousel" />
      </div>
    </section>
  );
}

/** The product shown inside a browser window, with Adil's role and a short summary below. */
function VentureCard({ venture, tabIndex }: { venture: Project; tabIndex?: number }) {
  const role = ventureRole(venture);

  return (
    <article className="group relative w-[300px] sm:w-[430px] lg:w-[520px] h-full flex flex-col">
      <div className="overflow-hidden rounded-[6px] border border-[rgba(254,84,1,0.25)] bg-dark transition-colors duration-200 group-hover:border-orange">
        <div className="flex items-center gap-1.5 px-4 h-[46px] border-b border-[rgba(1,156,255,0.12)]">
          <span className="w-2 h-2 rounded-full bg-orange" />
          <span className="w-2 h-2 rounded-full bg-blue" />
          <span className="w-2 h-2 rounded-full bg-green" />
          {venture.url && (
            <a
              href={venture.url}
              target="_blank"
              rel="noreferrer"
              tabIndex={tabIndex}
              className="relative z-10 ml-3 h-full inline-flex items-center gap-2 font-mono text-[0.72rem] text-muted hover:text-orange transition-colors duration-200"
            >
              {hostname(venture.url)} <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
        <div className="relative w-full aspect-[16/9] overflow-hidden">
          {venture.image_url ? (
            <Image
              src={venture.image_url}
              alt=""
              fill
              sizes="(max-width: 640px) 300px, (max-width: 1024px) 430px, 520px"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="image-fallback-gradient absolute inset-0" />
          )}
        </div>
      </div>

      <div className="pt-5">
        {role && <p className="font-mono text-[0.72rem] tracking-[0.04em] text-orange mb-2">{role}</p>}
        <h3 className="font-display font-extrabold text-[1.25rem] lg:text-[1.45rem] text-text leading-[1.2] tracking-tight mb-2">
          <Link href={`/projects/${venture.slug}`} tabIndex={tabIndex} className="card-link after:absolute after:inset-0">
            {venture.name}
          </Link>
        </h3>
        <p className="text-[0.92rem] text-muted leading-[1.65] line-clamp-3">{venture.excerpt || venture.description}</p>
      </div>
    </article>
  );
}
