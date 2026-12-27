import {
  Briefcase, Car, Clapperboard, Cloud, Gem, Hammer, HeartPulse, Megaphone, Package, Palette,
  Scale, Ship, ShoppingCart, Speaker, Store, Truck, type LucideIcon,
} from 'lucide-react';
import { RevealWrapper } from '@/components/ui/RevealWrapper';
import { SectionHeader } from '@/components/ui/SectionHeader';
import type { IndustriesSection as IndustriesSectionData } from '@/lib/api';

/** Icon for each industry, keyed by its WordPress slug. New industries get a briefcase. */
const ICONS: Record<string, LucideIcon> = {
  audio: Speaker,
  automotive: Car,
  'cloud-hosting': Cloud,
  'digital-marketing': Megaphone,
  'e-commerce': ShoppingCart,
  entertainment: Clapperboard,
  handicraft: Palette,
  healthcare: HeartPulse,
  'home-services': Hammer,
  jewelry: Gem,
  'legal-services': Scale,
  logistics: Truck,
  'marine-retail': Ship,
  'personal-product': Package,
  retail: Store,
};

export function IndustriesSection({ section }: { section?: IndustriesSectionData }) {
  const items = section?.items || [];
  if (items.length === 0) return null;

  return (
    <section id="industries" className="px-6 lg:px-16 py-16 lg:py-20 bg-dark">
      <div className="max-w-[1200px] mx-auto">
        <SectionHeader
          label={section?.subtitle || 'Domains'}
          title={section?.title || 'Industries'}
          titleAccent="Served"
          centered
        />

        <RevealWrapper delay={100}>
          <div className="flex flex-wrap gap-3 justify-center mt-4">
            {items.map((industry) => {
              const Icon = ICONS[industry.slug] ?? Briefcase;
              return (
                <span
                  key={industry.slug}
                  className="group inline-flex items-center gap-3 font-mono text-[0.75rem] tracking-[0.06em] uppercase text-orange bg-[rgba(254,84,1,0.06)] border border-[rgba(254,84,1,0.2)] px-4 py-3 rounded-[2px] hover:bg-[rgba(254,84,1,0.12)] transition-colors duration-200"
                >
                  <Icon size={20} strokeWidth={1.6} aria-hidden="true" className="shrink-0 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:scale-110" />
                  {industry.name}
                </span>
              );
            })}
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}
