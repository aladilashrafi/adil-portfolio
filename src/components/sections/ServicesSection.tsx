import type { CSSProperties } from 'react';
import type { Service } from '@/lib/api';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { StackCards } from '@/components/ui/StackCards';
import DynamicIcon from '@/components/ui/DynamicIcon';

export function ServicesSection({ services }: { services: Service[] }) {
  if (!services || services.length === 0) return null;

  return (
    <section id="services" className="px-6 lg:px-16 py-16 lg:py-20 bg-dark">
      <div className="max-w-[1200px] mx-auto">
        <SectionHeader label="Services" title="The compounds" titleAccent="I create" />

        <StackCards>
          {services.map((service, i) => (
            <li key={service.id} className="stack-item" style={{ '--i': i } as CSSProperties}>
              <ServiceCard service={service} index={i} total={services.length} />
            </li>
          ))}
        </StackCards>
      </div>
    </section>
  );
}

function ServiceCard({ service, index, total }: { service: Service; index: number; total: number }) {
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <article className="stack-card group relative overflow-hidden rounded-[4px] border border-[rgba(1,156,255,0.22)] bg-dark-2 grid md:grid-cols-[1fr_38%] min-h-[270px] md:min-h-[300px]">
      <div className="p-6 md:p-10 lg:p-12 flex flex-col justify-center">
        <div className="flex items-center justify-between mb-5">
          <p className="font-mono text-[0.75rem] tracking-[0.08em] text-orange">
            {pad(index + 1)} <span className="text-muted">/ {pad(total)}</span>
          </p>
          <DynamicIcon name={service.icon} className="md:hidden text-blue text-[1.8rem]" size={36} strokeWidth={1.5} />
        </div>
        <h3 className="font-display font-extrabold text-[1.55rem] lg:text-[2.1rem] text-text leading-[1.12] tracking-tight mb-4">
          {service.name}
        </h3>
        <div
          className="text-[0.95rem] lg:text-[1.02rem] text-muted leading-[1.7] max-w-[56ch]"
          dangerouslySetInnerHTML={{ __html: service.description }}
        />
      </div>

      <div aria-hidden="true" className="stack-art hidden md:flex items-center justify-center relative overflow-hidden border-l border-[rgba(1,156,255,0.14)]">
        <span className="absolute -right-3 -bottom-10 font-display font-extrabold text-[11rem] leading-none text-[rgba(1,156,255,0.07)]">{pad(index + 1)}</span>
        <div className="stack-drift relative text-blue group-hover:text-orange transition-colors duration-300">
          <DynamicIcon name={service.icon} className="text-[5rem]" size={112} strokeWidth={1.1} />
        </div>
      </div>
    </article>
  );
}
