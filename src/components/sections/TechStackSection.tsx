import { RevealWrapper } from '@/components/ui/RevealWrapper';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TechOrbit } from '@/components/ui/TechOrbit';
import { techLogo } from '@/lib/tech-logos';
import type { TechStackSection as TechStackSectionData } from '@/lib/api';

export function TechStackSection({ section }: { section?: TechStackSectionData }) {
  const items = section?.items || [];
  if (items.length === 0) return null;

  return (
    <section id="tech-stack" className="px-6 lg:px-16 py-16 lg:py-20 bg-dark-2 border-t border-[rgba(1,156,255,0.08)] overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        <RevealWrapper>
          <TechOrbit
            items={items.map(({ name, slug }) => ({ name, slug, logo: techLogo(slug) }))}
            header={<SectionHeader label={section?.subtitle || 'Toolkit'} title={section?.title || 'Tech'} titleAccent="Stack" />}
          />
        </RevealWrapper>
      </div>
    </section>
  );
}
