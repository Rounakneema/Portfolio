import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = 'https://rounakneema.in';
const output = join(process.cwd(), 'api/static');
const routes = [
  '/', '/portfolio', '/hire', '/open-source', '/projects', '/freelance', '/contact', '/tools',
  '/tools/cidr-calculator', '/tools/kubernetes-rbac-viewer', '/tools/log-anomaly-visualizer',
  '/blog/posts/distroless-docker-go-apps',
];
const errors = [];
const titles = new Set();
function htmlPath(path) {
  const p = path.replace(/^\//, '');
  return [join(output, p + '.html'), join(output, p, 'index.html')].find(existsSync);
}
for (const route of routes) {
  const file = htmlPath(route);
  if (!file) { errors.push(`${route}: missing static page`); continue; }
  const html = readFileSync(file, 'utf8');
  const tags = html.match(/<link\s+[^>]*>/g) || [];
  const canonicals = tags.filter(t => /\brel="canonical"/.test(t)).map(t => t.match(/\bhref="([^"]+)"/)?.[1]);
  const canonical = route === '/' ? root : root + route;
  if (canonicals.length !== 1 || canonicals[0]?.replace(/\/$/, '') !== canonical) {
    errors.push(`${route}: wrong or duplicate canonical (${canonicals.join(', ')})`);
  }
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1]?.trim();
  if (!title || titles.has(title)) errors.push(`${route}: missing or duplicate title`);
  if (title) titles.add(title);
  if (/<meta\s+[^>]*name="robots"[^>]*content="[^"]*\bnoindex\b/.test(html)) {
    errors.push(`${route}: noindex on a priority page`);
  }
}
const read = path => existsSync(join(output, path)) ? readFileSync(join(output, path), 'utf8') : '';
const sitemap = read('sitemap.xml');
const blogSitemap = read('blog/sitemap.xml');
const robots = read('robots.txt');
for (const route of routes) {
  const loc = root + route;
  if (![sitemap, blogSitemap].some(xml => xml.includes(`<loc>${loc}</loc>`) || (route === '/' && xml.includes(`<loc>${root}</loc>`)))) {
    errors.push(`${route}: missing from sitemap`);
  }
}
for (const path of ['/sitemap.xml', '/projects/sitemap.xml', '/blog/sitemap.xml']) {
  if (!robots.includes(root + path)) errors.push(`robots.txt: missing ${path}`);
}
if (sitemap.includes('/projects/axiom-os<')) errors.push('Sitemap still advertises the deprecated Axiom URL');
if (!read('portfolio/index.html').includes('"@type":"ProfilePage"')) errors.push('Portfolio: missing ProfilePage JSON-LD');
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`SEO checks passed for ${routes.length} priority routes, their sitemaps and robots.txt`);
}
