// Sitemap for Google, Bing and every other engine. Built from content.json on each
// deploy, so projects and photos added in the CMS appear here automatically.
import { projects } from '../data/projects.js';

const PAGES = ['/', '/about/', '/services/', '/projects/', '/make-it-right/', '/make-it-easy/', '/testimonials/', '/press/', '/contact/', '/privacy/', '/terms/', '/accessibility/'];
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function GET({ site }) {
  const abs = (p) => esc(new URL(p, site).href);
  const urls = PAGES.map((p) => `  <url><loc>${abs(p)}</loc></url>`);
  for (const p of projects) {
    const imgs = (p.images || [])
      .filter((src) => !/\.mp4$/i.test(src))
      .map((src) => `    <image:image><image:loc>${abs(src)}</image:loc></image:image>`);
    urls.push([`  <url>`, `    <loc>${abs(`/projects/${p.slug}/`)}</loc>`, ...imgs, `  </url>`].join('\n'));
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
