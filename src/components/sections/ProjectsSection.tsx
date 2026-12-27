import type { Project } from '@/lib/api';
import { hostname } from '@/lib/text';
import { Spotlight } from '@/components/ui/Spotlight';
import { AUTO_SCROLL_COPIES } from '@/lib/auto-scroll';
import { AutoScroll } from '@/components/ui/AutoScroll';
import { MotionToggle } from '@/components/ui/MotionToggle';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealWrapper } from '@/components/ui/RevealWrapper';
import Link from 'next/link';
import Image from 'next/image';

/** Two rows drifting in opposite directions, for the homepage. */
export function ProjectsCarousel({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;
  const half = Math.ceil(projects.length / 2);
  // A short list would leave a second row almost empty, so it stays in one.
  const rows = projects.length < 6 ? [projects] : [projects.slice(0, half), projects.slice(half)];

  return (
    <section id="projects" className="py-16 lg:py-20 bg-dark overflow-hidden">
      <div className="px-6 lg:px-16">
        <div className="max-w-[1200px] mx-auto">
          <SectionHeader label="Projects" title="Case studies &" titleAccent="formulas" />
        </div>
      </div>

      <RevealWrapper delay={100} className="space-y-8">
        {rows.map((row, r) => (
          <AutoScroll key={r} speed={r % 2 ? -38 : 38}>
            {Array.from({ length: AUTO_SCROLL_COPIES }, (_, copy) => (
              <ul key={copy} aria-hidden={copy > 0 || undefined} className="list-none flex shrink-0">
                {row.map((project) => (
                  <li key={project.id} className="pr-5 lg:pr-6">
                    <ProjectTile project={project} tabIndex={copy > 0 ? -1 : undefined} />
                  </li>
                ))}
              </ul>
            ))}
          </AutoScroll>
        ))}
      </RevealWrapper>

      <div className="mt-10 px-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <Link
          href="/projects"
          className="btn-clip inline-flex items-center gap-2 bg-blue text-white font-mono text-[0.72rem] tracking-[0.1em] uppercase px-8 py-3.5 transition-all duration-200 hover:bg-[#0088e0] hover:-translate-y-px"
        >
          View all projects <span className="arrow" aria-hidden="true">→</span>
        </Link>
        <MotionToggle label="the project carousel" />
      </div>
    </section>
  );
}

function ProjectTile({ project, tabIndex }: { project: Project; tabIndex?: number }) {
  const result = project.key_results?.[0];

  return (
    <article className="group w-[280px] sm:w-[360px] lg:w-[420px]">
      <Link href={`/projects/${project.slug}`} tabIndex={tabIndex} className="block">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] border border-[rgba(1,156,255,0.2)] transition-colors duration-200 group-hover:border-blue">
          {project.image_url ? (
            <Image
              src={project.image_url}
              alt=""
              fill
              sizes="(max-width: 640px) 280px, (max-width: 1024px) 360px, 420px"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.05]"
            />
          ) : (
            <div className="image-fallback-gradient absolute inset-0" />
          )}
          <span
            aria-hidden="true"
            className="absolute right-3 bottom-3 bg-[#050c14] text-white font-mono text-[0.72rem] px-3.5 py-2 rounded-[3px] opacity-0 translate-y-2 transition-[opacity,transform] duration-200 ease-out group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0"
          >
            View project ↗
          </span>
        </div>
        <h3 className="font-display font-bold text-[1.05rem] lg:text-[1.15rem] text-text leading-snug mt-4 truncate group-hover:text-blue transition-colors duration-200">{project.name}</h3>
        <p className="text-[0.85rem] mt-1.5 truncate">
          {project.badge && <span className="text-orange">{project.badge}</span>}
          {(result || project.industry) && <span className="text-muted">{project.badge && '  /  '}{result || project.industry}</span>}
        </p>
      </Link>
    </article>
  );
}

/** Every project in a plain grid, for the /projects page. */
export function ProjectsSection({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;

  return (
    <section id="projects" className="px-6 lg:px-16 py-16 lg:py-20 bg-dark">
      <div className="max-w-[1200px] mx-auto">
        <SectionHeader label="Projects" title="Case studies &" titleAccent="formulas" />

        <RevealWrapper delay={100}>
          <Spotlight className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </Spotlight>
        </RevealWrapper>
      </div>
    </section>
  );
}

/** Case-study card: picture first, headline result at the foot. */
function ProjectCard({ project }: { project: Project }) {
  const result = project.key_results?.[0];
  const labels = [project.badge, project.industry].filter(Boolean);

  return (
    <article data-spot className="spot group h-full overflow-hidden rounded-[4px] border border-[rgba(1,156,255,0.18)] bg-dark-2 transition-[transform,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-blue active:translate-y-0">
      <div className="flex flex-col h-full">
        <div className="relative w-full aspect-[16/10] overflow-hidden">
          {project.image_url ? (
            <Image
              src={project.image_url}
              alt={project.image_alt || project.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div className="image-fallback-gradient absolute inset-0" />
          )}
        </div>

        <div className="p-6 lg:p-7 flex-1 flex flex-col">
          {labels.length > 0 && (
            <p className="font-mono text-[0.7rem] tracking-[0.04em] text-muted mb-3">
              <span className="text-orange">{labels[0]}</span>
              {labels[1] && <span> / {labels[1]}</span>}
            </p>
          )}
          <h3 className="font-display font-bold text-[1.25rem] text-text leading-tight mb-3">
            <Link href={`/projects/${project.slug}`} className="card-link after:absolute after:inset-0">
              {project.name}
            </Link>
          </h3>
          <p className="text-[0.9rem] text-muted leading-[1.65] line-clamp-3">{project.excerpt || project.description}</p>

          <div className="mt-auto pt-6 flex items-end justify-between gap-4">
            {result ? (
              <p className="font-display font-semibold text-[0.95rem] text-blue leading-snug">{result}</p>
            ) : (
              <p className="font-display font-semibold text-[0.95rem] text-blue">Read the case study</p>
            )}
            <span aria-hidden="true" className="arrow text-blue text-lg leading-none shrink-0">→</span>
          </div>

          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="relative z-10 self-start inline-flex items-center gap-2 min-h-11 mt-3 font-mono text-[0.72rem] tracking-[0.04em] text-muted hover:text-blue transition-colors duration-200"
            >
              <span className="underline-grow">{hostname(project.url)}</span> <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
