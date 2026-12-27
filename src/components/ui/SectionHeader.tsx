import { RevealWrapper } from '@/components/ui/RevealWrapper';

interface Props {
  label: string;
  title: string;
  titleAccent?: string;
  centered?: boolean;
}

export function SectionHeader({ label, title, titleAccent, centered = false }: Props) {
  return (
    <div className={`mb-10 lg:mb-12 ${centered ? 'text-center' : 'text-center md:text-left'}`}>
      <RevealWrapper>
        <p
          className={`font-mono text-[0.7rem] tracking-[0.12em] uppercase text-orange
                      flex items-center gap-3 mb-3 ${centered ? 'justify-center' : 'justify-center md:justify-start'}`}
        >
          <span className={`w-8 h-px bg-orange inline-block ${centered ? '' : 'md:hidden'}`} />
          {label}
          <span className="w-8 h-px bg-orange inline-block" />
        </p>
      </RevealWrapper>
      <RevealWrapper delay={80}>
        <h2
          className="font-display font-extrabold leading-[1.1] md:leading-[0.98] tracking-tight text-text"
          style={{ fontSize: 'clamp(2.2rem, 8vw, 3.2rem)', letterSpacing: '-0.035em' }}
        >
          {title}
          {titleAccent && (
            <>
              <br />
              <span className="text-blue">{titleAccent}</span>
            </>
          )}
        </h2>
      </RevealWrapper>
    </div>
  );
}
