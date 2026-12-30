// The page list for Google: /sitemap.xml. New case studies are added by themselves.
// A new page that is not a case study: add its address to "pages".
import type { APIRoute } from 'astro';
import { caseStudies } from '../data/caseStudies';

const pages = ['/', '/work/', '/play/', ...caseStudies.map((study) => `/work/${study.slug}/`)];

export const GET: APIRoute = ({ site }) => {
  const urls = pages.map((page) => `  <url><loc>${new URL(page, site).href}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
