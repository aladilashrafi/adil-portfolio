import type { Project } from '@/lib/api';
import { hostname } from '@/lib/text';
import { Spotlight } from '@/components/ui/Spotlight';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealWrapper } from '@/components/ui/RevealWrapper';
import Link from 'next/link';
import Image from 'next/image';

export function ProjectsSection({ projects, showAllLink = false }: { projects: Project[]; showAllLink?: boolean }) {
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

        {showAllLink && (
          <RevealWrapper delay={150}>
            <div className="mt-12 text-center">
              <Link
                href="/projects"
                className="btn-clip inline-flex items-center gap-2 bg-blue text-white font-mono text-[0.72rem] tracking-[0.1em] uppercase px-8 py-3.5 transition-all duration-200 hover:bg-[#0088e0] hover:-translate-y-px"
              >
                View all projects <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </RevealWrapper>
        )}
      </div>
    </section>
  );
}

/** Case-study card: cut corner, picture first, headline result at the foot. */
function ProjectCard({ project }: { project: Project }) {
  const result = project.key_results?.[0];
  const labels = [project.badge, project.industry].filter(Boolean);

  return (
    <article data-spot className="cut-card group relative h-full transition-transform duration-200 ease-out hover:-translate-y-1 active:translate-y-0">
      <div className="cut-card-inner spot flex flex-col h-full bg-dark-2">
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
