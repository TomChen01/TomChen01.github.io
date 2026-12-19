import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const site = import.meta.env.SITE;

export const GET: APIRoute = async () => {
  const projects = (await getCollection('projects')).filter((project) => project.data.published);
  const notes = (await getCollection('notes')).filter((note) => note.data.published);
  const notesLastmod = notes
    .map((note) => note.data.updatedDate ?? note.data.pubDate)
    .sort((a, b) => b.getTime() - a.getTime())[0]
    ?.toISOString()
    .slice(0, 10);
  const paths = [
    { path: '/' },
    { path: '/about/' },
    { path: '/about/privacy-preserving-imaging/' },
    { path: '/projects/' },
    { path: '/blog/' },
    ...(await getCollection('blog')).map(post => ({ path: `/blog/${post.id}/` })),
    ...projects.map((project) => ({ path: `/projects/${project.id}/` })),
    { path: '/notes/', lastmod: notesLastmod },
    ...notes.map((note) => ({
      path: `/notes/${note.id}/`,
      lastmod: (note.data.updatedDate ?? note.data.pubDate).toISOString().slice(0, 10),
    })),
  ];
  const urls = paths
    .map(({ path, lastmod }) => `<url><loc>${new URL(path, site).toString()}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`)
    .join('');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
