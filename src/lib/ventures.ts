import type { Project } from '@/lib/api';

/**
 * Ventures are ordinary CMS projects shown in their own "Associated Ventures"
 * section instead of the client projects grid.
 *
 * A project counts as a venture when it has the "Associated Ventures" project
 * category in WordPress, or when its slug is listed below. The list also sets
 * the display order and Adil's role on each card.
 */
export const VENTURES_CATEGORY_SLUG = 'associated-ventures';

const VENTURE_ROLES: Record<string, string> = {
  markimist: 'Founder',
  'bangla-track': 'Founder',
  'omega-mart': 'Founder',
  'goynar-sur': 'Brand Builder & Investor',
};

const VENTURE_ORDER = Object.keys(VENTURE_ROLES);

export function isVenture(project: Project): boolean {
  return (
    project.slug in VENTURE_ROLES ||
    !!project.categories?.some((c) => c?.slug === VENTURES_CATEGORY_SLUG)
  );
}

export function ventureRole(project: Project): string {
  return VENTURE_ROLES[project.slug] ?? '';
}

export function getVentures(projects: Project[]): Project[] {
  const rank = (p: Project) => {
    const i = VENTURE_ORDER.indexOf(p.slug);
    return i === -1 ? VENTURE_ORDER.length : i;
  };
  return projects.filter(isVenture).sort((a, b) => rank(a) - rank(b));
}

export function getClientProjects(projects: Project[]): Project[] {
  return projects.filter((p) => !isVenture(p));
}
