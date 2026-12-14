import { MetadataRoute } from 'next';
import projects from './data/projects';
import { siteUrl } from './lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteUrl;

  // Use the newest project date so static pages only change when the portfolio does
  const latestUpdate = new Date(
    projects.reduce((latest, project) => (project.date > latest ? project.date : latest), projects[0].date)
  );

  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: latestUpdate,
      changeFrequency: 'weekly' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: latestUpdate,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/holiday-let-websites`,
      lastModified: new Date("2026-12-14"),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date("2026-12-12"),
      changeFrequency: 'yearly' as const,
      priority: 0.2,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date("2026-12-14"),
      changeFrequency: 'yearly' as const,
      priority: 0.2,
    },
  ];

  // Dynamic project pages
  const projectPages = projects.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: new Date(project.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...projectPages];
}
