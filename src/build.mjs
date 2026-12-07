// Static site generator: node src/build.mjs → writes HTML into ./site
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from './data/site.mjs';
import { projects, legacyProjectSlugs, legacyProjectIds } from './data/projects.mjs';
import { rentCategories } from './data/rent.mjs';
import { news } from './data/content.mjs';
import { ctx, layout, logoMark, icons, esc, PREVIEW } from './lib.mjs';
import { home } from './pages/home.mjs';
import { about, servicesPage, documentsPage, careersPage, tendersPage, contactsPage } from './pages/company.mjs';
import { projectsPage, projectPage, rentPage, rentCategoryPage, newsPage, newsItemPage, blogPage, blogItemPage, articles } from './pages/catalog.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'site');
const pages = [];
const write = (path, html) => {
  const file = path === '' ? 'index.html' : path.endsWith('.html') ? path : join(path, 'index.html');
  const full = join(OUT, file);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, html);
  if (!path.endsWith('.html')) pages.push(path);
};
const page = (path, fn) => write(path, fn(ctx(path)));

page('', home);
page('about/', about);
page('services/', servicesPage);
page('projects/', projectsPage);
projects.forEach((p, i) => page(`projects/${p.slug}/`, (c) => projectPage(c, p, i)));
page('rent/', rentPage);
rentCategories.forEach((r) => page(`rent/${r.slug}/`, (c) => rentCategoryPage(c, r)));
page('news/', newsPage);
news.forEach((n) => page(`news/${n.slug}/`, (c) => newsItemPage(c, n)));
page('blog/', blogPage);
articles.forEach((a) => page(`blog/${a.newSlug}/`, (c) => blogItemPage(c, a)));
page('documents/', documentsPage);
page('careers/', careersPage);
page('tenders/', tendersPage);
page('contacts/', contactsPage);

// 404 (absolute links so it works from any URL)
const c404 = ctx('404.html');
const html404 = layout(c404, {
  title: 'Сторінку не знайдено',
  description: 'Сторінку не знайдено. Перейдіть на головну сторінку компанії РОМБ.',
  body: `<section class="section notfound"><div class="container stack" style="--stack:20px">
    <div class="notfound__code" aria-hidden="true">404</div>
    <h1 class="h2">Сторінку не знайдено</h1>
    <p class="lead" style="margin-inline:auto">Можливо, адресу змінено після оновлення сайту. Скористайтеся меню або перейдіть до основних розділів.</p>
    <div class="btn-row" style="justify-content:center"><a class="btn" href="${c404.u('')}">На головну ${icons.arrow}</a><a class="btn btn--outline" href="${c404.u('projects/')}">Проекти</a><a class="btn btn--outline" href="${c404.u('contacts/')}">Контакти</a></div>
  </div></section>`,
});
write('404.html', PREVIEW ? html404 : html404.replace('<meta name="description"', '<meta name="robots" content="noindex">\n<meta name="description"'));

// sitemap & robots
const today = new Date().toISOString().slice(0, 10);
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${site.domain}/${p}</loc><lastmod>${today}</lastmod><priority>${p === '' ? '1.0' : p.split('/').filter(Boolean).length === 1 ? '0.8' : '0.6'}</priority></url>`).join('\n')}
</urlset>
`);
writeFileSync(
  join(OUT, 'robots.txt'),
  PREVIEW ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nDisallow: /send.php\n\nSitemap: ${site.domain}/sitemap.xml\n`,
);

// Brand assets
mkdirSync(join(OUT, 'assets/img'), { recursive: true });
writeFileSync(join(OUT, 'assets/img/favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -20 370 410"><style>.k{stroke:#1a1c1f}@media (prefers-color-scheme:dark){.k{stroke:#fff}}</style><g fill="none" stroke-width="30"><path class="k" d="M26.5 181.5L10 165 165 10l155 155-155 155L43.5 198.5"/><path d="M304.5 197.5L318 210 165 360 15 210 165 58 287.5 180.5" stroke="#E50003"/></g></svg>`);
writeFileSync(join(OUT, 'assets/img/logo.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 370"><g fill="none" stroke-width="15"><path d="M26.5 181.5L10 165 165 10l155 155-155 155L43.5 198.5" stroke="#1a1c1f"/><path d="M304.5 197.5L318 210 165 360 15 210 165 58 287.5 180.5" stroke="#E50003"/></g></svg>`);

// Redirects from the old site structure (Netlify-style _redirects + nginx map in /docs)
const R = [
  ['/ua', '/'], ['/ru', '/'], ['/en', '/'], ['/index.php', '/'],
  ['/about-ua', '/about/'], ['/about.php', '/about/'], ['/services-ua', '/services/'], ['/projects-ua', '/projects/'],
  ['/rent-ua', '/rent/'], ['/news-ua', '/news/'], ['/blog-ua', '/blog/'], ['/documents-ua', '/documents/'], ['/contacts-ua', '/contacts/'],
  ['/vacancies.php', '/careers/'], ['/vacancies_all.php', '/careers/'], ['/tenders.php', '/tenders/'],
];
Object.entries(legacyProjectSlugs).forEach(([old, slug]) => {
  R.push([`/project-${old}-ua`, `/projects/${slug}/`]);
  const cap = old.split('_').map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w)).join('_');
  if (cap !== old) R.push([`/project-${cap}-ua`, `/projects/${slug}/`]);
});
rentCategories.forEach((r) => R.push([`/${r.legacy}`, `/rent/${r.slug}/`]));
news.forEach((n) => n.legacy && R.push([`/${n.legacy}`, `/news/${n.slug}/`]));
R.push(['/news-Nazva_novunu-ua', '/news/']);
articles.forEach((a) => R.push([`/${a.slug}`, `/blog/${a.newSlug}/`]));
writeFileSync(join(OUT, '_redirects'), R.map(([a, b]) => `${a} ${b} 301`).join('\n') + '\n');
mkdirSync(join(ROOT, 'docs'), { recursive: true });
writeFileSync(
  join(ROOT, 'docs/nginx-redirects.conf'),
  `# 301 redirects from the old romb.company URLs to the new structure.\n# Include inside the server {} block of romb.company.\n` +
    R.map(([a, b]) => `location = ${a} { return 301 ${b}; }`).join('\n') +
    `\n# project.php?id=N → new project page\nlocation = /project.php {\n` +
    Object.entries(legacyProjectIds).map(([id, slug]) => `  if ($arg_id = ${id}) { return 301 /projects/${slug}/; }`).join('\n') +
    `\n  return 301 /projects/;\n}\n`,
);

console.log(`Built ${pages.length} pages + 404, sitemap, robots, redirects (${R.length}).`);
