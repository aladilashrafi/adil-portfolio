import type { MetadataRoute } from 'next';
import { getProjects } from '@/lib/api';

const SITE_URL = 'https://adilashrafi.com';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },
    { url: `${SITE_URL}/projects`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/resume`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/blog`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.6 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    lastModified: project.modified ? new Date(project.modified) : new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  // Individual blog posts are canonicalized to markimist.com, so they are
  // intentionally left out of this sitemap (sitemaps should list canonical URLs only).
  return [...staticRoutes, ...projectRoutes];
}
