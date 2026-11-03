import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '..', 'dist');
const indexPath = path.join(distDir, 'index.html');
const notFoundPath = path.join(distDir, '404.html');

if (fs.existsSync(indexPath)) {
  fs.copyFileSync(indexPath, notFoundPath);
  console.log('[postbuild] Created dist/404.html for GitHub Pages SPA routing.');
}

/* ---------- robots.txt + sitemap.xml ---------- */

const SITE = process.env.VITE_SITE_URL || 'https://khalil98dev.github.io';
const formationsPath = path.resolve(__dirname, '..', 'src', 'content', 'generated', 'formations.json');

const routes = ['/', '/certifications'];
if (fs.existsSync(formationsPath)) {
  const { formations = [] } = JSON.parse(fs.readFileSync(formationsPath, 'utf8'));
  for (const f of formations) routes.push(`/certifications/${f.slug}`);
}

const today = new Date().toISOString().slice(0, 10);
const urls = routes
  .map(
    (route) =>
      `  <url>\n    <loc>${SITE}${route}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${route === '/' ? '1.0' : '0.7'}</priority>\n  </url>`,
  )
  .join('\n');

fs.writeFileSync(
  path.join(distDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
fs.writeFileSync(path.join(distDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`[postbuild] Wrote robots.txt and sitemap.xml (${routes.length} URLs).`);
