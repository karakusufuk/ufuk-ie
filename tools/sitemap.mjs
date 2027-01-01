// Writes ../site/sitemap.xml (run: npm run sitemap). lastmod = last commit date of the file, or today if changed.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pages } from './content.mjs';
import { pages as seoPages, articles } from './seo-content.mjs';

const site = path.join(path.dirname(new URL(import.meta.url).pathname), '../site');
const urls = ['', 'work.html', 'about.html', 'contact.html', 'kus.html', 'master-id.html', 'passpath.html', 'match-id.html', 'sortid.html', 'relayid.html', 'tipid.html', ...pages.map((p) => p.slug + '.html'), 'privacy.html', 'apps.html', ...seoPages.map((p) => p.file), 'website-footer-generator.html', ...['dublin','cork','galway','limerick','kildare','waterford','drogheda','kilkenny','sligo','dundalk','athlone','naas','wexford','bray','navan'].map((c) => `web-design-${c}.html`), 'articles/', ...articles.map((a) => `articles/${a.slug}.html`)];
const git = (...a) => execFileSync('git', a, { cwd: site, encoding: 'utf8' }).trim();
const today = new Date().toLocaleDateString('sv-SE');
const mod = (u) => { const f = u === '' ? 'index.html' : u.endsWith('/') ? u + 'index.html' : u; return git('status', '--porcelain', '--', f) ? today : git('log', '-1', '--format=%cs', '--', f) || today; };
const list = [...new Set(urls)];
fs.writeFileSync(path.join(site, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${list.map((u) => `  <url><loc>https://ufuk.ie/${u === 'apps.html' ? 'apps' : u}</loc><lastmod>${mod(u)}</lastmod></url>`).join('\n')}\n</urlset>\n`);
console.log(`sitemap.xml: ${list.length} urls`);
