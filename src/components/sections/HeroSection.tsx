import { RevealWrapper } from '@/components/ui/RevealWrapper';
import { AtomSvg } from '@/components/ui/AtomSvg';
import DynamicIcon from '@/components/ui/DynamicIcon';
import { CountUp } from '@/components/ui/CountUp';
import { Tilt } from '@/components/ui/Tilt';
import { ClientStrip } from '@/components/sections/ClientStrip';
import type { Client, HighlightedCards } from '@/lib/api';

const FALLBACK_STATS = [
  { id: 'years', title: '4+', subtitle: 'Years of Experience', icon: '' },
  { id: 'brands', title: '30+', subtitle: 'Brands Scaled', icon: '' },
  { id: 'products', title: '3', subtitle: 'Products Built', icon: '' },
];

export function HeroSection({
  resumeUrl,
  profile,
  highlightedCards,
  clients,
}: {
  resumeUrl: string | null;
  profile: any;
  highlightedCards?: HighlightedCards;
  clients: Client[];
}) {
  const nameParts = (profile.name || 'Al Adil Ashrafi').split(' ');
  const firstName = nameParts.slice(0, -1).join(' ');
  const lastName = nameParts.slice(-1)[0];

  return (
    <section id="hero" className="px-6 lg:px-16 pt-28 lg:pt-32 relative overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(1,156,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(1,156,255,0.04) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 72% 50%, black 30%, transparent 100%)',
          maskImage: 'radial-gradient(ellipse 80% 70% at 72% 50%, black 30%, transparent 100%)',
        }}
      />

      {/* Orbs */}
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          right: '-80px', top: '-80px', width: '580px', height: '580px',
          background: 'radial-gradient(circle, rgba(1,156,255,0.11) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          right: '260px', bottom: '60px', width: '260px', height: '260px',
          background: 'radial-gradient(circle, rgba(254,84,1,0.09) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-[1200px] mx-auto w-full relative">
        <div className="grid grid-cols-1 md:grid-cols-[1.15fr_1fr] lg:grid-cols-2 items-center gap-4 md:gap-8 relative z-10">
          {/* Portrait: above the text on phones, beside it from tablet up */}
          <Tilt className="order-first md:order-last flex justify-center w-[210px] md:w-full max-w-[560px] mx-auto aspect-square">
            <AtomSvg />
          </Tilt>

          <div className="max-w-[620px] mx-auto md:mx-0 text-center md:text-left">
            <RevealWrapper>
              <div className="inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.12em] uppercase text-blue bg-[rgba(1,156,255,0.08)] border border-[rgba(1,156,255,0.22)] px-4 py-1.5 mb-8" style={{ borderRadius: '2px' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-blue animate-[pulseDot_2s_ease_infinite]" />
                Available · {profile.location || 'Mohammadpur, Dhaka'}
              </div>
            </RevealWrapper>

            <RevealWrapper delay={100}>
              <h1
                className="font-display font-extrabold leading-[0.93] mb-1"
                style={{ fontSize: 'clamp(2.8rem, 10vw, 5.8rem)', letterSpacing: '-0.04em' }}
              >
                {firstName} <span className="text-blue">{lastName}</span>
              </h1>
            </RevealWrapper>

            <RevealWrapper delay={200}>
              <p
                className="font-display italic text-muted mb-4"
                style={{ fontSize: 'clamp(1.4rem, 5vw, 2.6rem)', letterSpacing: '-0.025em' }}
              >
                {profile.tagline || 'The Marketing Alchemist'}
              </p>
            </RevealWrapper>

            <RevealWrapper delay={300}>
              <p className="font-mono text-[0.72rem] lg:text-[0.72rem] tracking-[0.08em] text-muted flex items-center justify-center md:justify-start gap-3 mb-7">
                <span className="w-5 lg:w-7 h-px bg-muted inline-block" />
                Mktg + Sales = Growth
              </p>
            </RevealWrapper>

            <RevealWrapper delay={400}>
              <div 
                className="text-[0.95rem] lg:text-[1.05rem] text-muted leading-[1.8] max-w-[500px] mx-auto md:mx-0 mb-9 [&_strong]:text-text [&_strong]:font-medium [&_a]:text-blue [&_a]:hover:underline"
                dangerouslySetInnerHTML={{ __html: profile.hero_bio || 'Digital marketing specialist who blends data-driven strategy with creative precision.' }}
              />
            </RevealWrapper>

            <RevealWrapper delay={500}>
              <div className="flex gap-4 justify-center md:justify-start flex-wrap mb-10">
                <a
                  href="#contact"
                  className="btn-clip inline-flex items-center gap-2 bg-blue text-white font-mono text-[0.72rem] tracking-[0.1em] uppercase px-8 py-3.5 transition-all duration-200 hover:bg-[#0088e0] hover:-translate-y-px"
                  style={{ borderRadius: '2px' }}
                >
                  Let's Work <span className="arrow" aria-hidden="true">→</span>
                </a>
                <a
                  href={resumeUrl || '#'}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-clip-reverse inline-flex items-center gap-2 bg-[rgba(254,84,1,0.12)] text-orange font-mono text-[0.72rem] tracking-[0.1em] uppercase px-8 py-3.5 transition-all duration-200 hover:bg-orange hover:text-white"
                  style={{ borderRadius: '2px' }}
                >
                  View Resume
                </a>
              </div>
            </RevealWrapper>

            <RevealWrapper delay={600}>
              <div className="grid grid-cols-3 gap-4 md:flex md:gap-8 lg:gap-10 pt-7 border-t border-[rgba(1,156,255,0.1)]">
                {(highlightedCards?.cards?.length ? highlightedCards.cards : FALLBACK_STATS).map((card) => (
                  <div key={card.id} className="text-center md:text-left">
                    {card.icon && (
                      <DynamicIcon name={card.icon} className="text-blue mb-1.5 mx-auto md:mx-0" size={20} strokeWidth={1.75} />
                    )}
                    <div className="font-display font-extrabold text-[1.8rem] lg:text-[2rem] text-blue leading-none mb-1">
                      <CountUp value={card.title} />
                    </div>
                    <div className="font-mono text-[0.7rem] tracking-[0.04em] text-muted leading-[1.45]">
                      {card.subtitle}
                    </div>
                  </div>
                ))}
              </div>
            </RevealWrapper>
          </div>

        </div>

        <RevealWrapper delay={250}>
          <ClientStrip clients={clients} />
        </RevealWrapper>
      </div>
    </section>
  );
}
