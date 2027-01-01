// Builds the search pages and articles, and applies titles, short descriptions, footer links and breadcrumbs
// to every other page. build.mjs and apps.mjs call seoize() so their output stays identical to what is in site/.
// Run: npm run seo (after build and apps). Then npm run sitemap.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages, articles, SOURCES, CHECKED, ISO } from './seo-content.mjs';
import { FOOTER_TOOL, footerToolMain, footerToolLd } from './small-print.mjs';

const SITE = 'https://ufuk.ie';
const site = path.join(path.dirname(fileURLToPath(import.meta.url)), '../site');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const TITLES = {
  'index.html': 'Web designer in Dublin and Kildare · Ufuk Karakuş',
  'work.html': 'Work: websites, apps and systems · ufuk.ie',
  'about.html': 'About Ufuk, web designer in Celbridge, near Dublin · ufuk.ie',
  'contact.html': 'Contact a web designer in Dublin and Kildare · ufuk.ie',
  'brennock.html': 'Haulage website design: Brennock · ufuk.ie',
  'reilly.html': 'Engineering website design: Reilly · ufuk.ie',
  'bawn.html': 'B2B grower website design: Bawn · ufuk.ie',
  'fennel.html': 'Dental website design: Fennel · ufuk.ie',
  'kenilworth.html': 'Vet website design: Kenilworth · ufuk.ie',
  'garvey.html': 'Solicitor website design: Garvey Lennon · ufuk.ie',
  'tierney.html': 'Recruitment website design: Tierney · ufuk.ie',
  'midland.html': 'Car dealer website design: Midland · ufuk.ie',
  'monument.html': 'Estate agent website design: Monument · ufuk.ie',
  'lear.html': 'New homes website design: Lear · ufuk.ie',
  'ashgrove.html': 'Hotel website design: Ashgrove · ufuk.ie',
};
const LINKS = [['/websites.html', 'Websites'], ['/web-design-dublin.html', 'Web design Dublin'], ['/web-design-kildare.html', 'Web design Kildare'], ['/articles/', 'Articles'], ['/faq.html', 'Questions'], ['/privacy.html', 'Privacy'], ['https://www.facebook.com/profile.php?id=61597868294319', 'Facebook']];
const more = `<nav class="more" aria-label="More pages" style="display:flex;flex-wrap:wrap;gap:12px 28px;margin-top:24px;font-size:15px">${LINKS.map(([h, t]) => `<a style="color:inherit" href="${h}">${t}</a>`).join('')}</nav>`;
const ldTag = (o) => `<script type="application/ld+json" data-seo>${JSON.stringify(o)}</script>`;
const crumbs = (list) => ({ '@type': 'BreadcrumbList', itemListElement: list.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + url })) });
const shorten = (d) => {
  if (d.length <= 160) return d;
  let out = '';
  for (const s of d.match(/[^.!?]+[.!?]+/g) || []) { if ((out + s).trim().length > 160) break; out += s; }
  return out.trim().length > 50 ? out.trim() : d.slice(0, d.lastIndexOf(' ', 157)).replace(/[,;:]$/, '') + '…';
};

const PROJECTS = ['kus', 'master-id', 'passpath', 'match-id', 'sortid', 'relayid', 'tipid', 'brennock', 'reilly', 'bawn', 'fennel', 'kenilworth', 'garvey', 'tierney', 'midland', 'monument', 'lear', 'ashgrove', 'companyid'];

export function seoize(html, file) {
  if (TITLES[file]) html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(TITLES[file])}</title>`).replace(/(property="og:title" content=")[^"]*/, `$1${esc(TITLES[file])}`);
  html = html.replace(/(<meta (?:name="description"|property="og:description") content=")([^"]*)/g, (m, a, d) => a + shorten(d));
  if (html.includes('class="more"')) html = html.replace(/<nav class="more"[\s\S]*?<\/nav>/, () => more);
  else {
    if (html.includes('<div class="base">')) html = html.replace('<div class="base">', `${more}\n  <div class="base">`);
    else if (html.includes('<div class="foot">')) html = html.replace('<div class="foot">', `<div style="padding-top:64px">${more}</div>\n  <div class="foot">`);
    else if (html.includes('</footer>')) html = html.replace('</footer>', `${more}</footer>`);
  }
  const slug = file.replace('.html', '');
  if (PROJECTS.includes(slug) && !html.includes('data-seo')) {
    const name = (html.match(/<title>([^<]*?)(?: · ufuk\.ie)?<\/title>/) || [, slug])[1];
    html = html.replace('</head>', `${ldTag({ '@context': 'https://schema.org', '@graph': [crumbs([['Home', '/'], ['Work', '/work.html'], [name, '/' + file]]), { '@type': 'CreativeWork', name, url: `${SITE}/${file}`, creator: { '@id': `${SITE}/#business` } }] })}\n</head>`);
  }
  return html;
}

const CSS = `:root{--ground:#EEF1F5;--ink:#1A2238;--ink-2:#4D5873;--rule:#D6DCE6;--pink:#F7D2DE;--night:#151C2E;--d:'Bricolage Grotesque','Helvetica Neue',Arial,sans-serif;--b:'Geist','Helvetica Neue',Arial,sans-serif;--g:clamp(20px,7vw,100px)}
*{box-sizing:border-box}body{margin:0;background:var(--ground);color:var(--ink);font:400 18px/1.6 var(--b);-webkit-font-smoothing:antialiased}a{color:inherit;text-underline-offset:3px}
h1,h2{font-family:var(--d);font-weight:600;text-wrap:balance;margin:0}
.top{display:flex;justify-content:space-between;align-items:center;padding:24px var(--g)}.top a{text-decoration:none}.mark{font:600 20px var(--d)}.top nav{display:flex;gap:24px;font-size:16px}
.head{padding:clamp(48px,11vh,130px) var(--g) clamp(48px,8vh,96px)}.head h1{font-size:clamp(42px,7vw,108px);line-height:.95;letter-spacing:-.045em;max-width:15ch}
.lead{font-size:clamp(20px,2.2vw,28px);line-height:1.4;max-width:30em;margin:36px 0 0;padding-left:clamp(0px,22vw,340px)}
.crumb{font-size:14px;color:var(--ink-2);margin:0 0 28px}
.row{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:12px 64px;padding:44px var(--g);border-top:1px solid var(--rule)}
.row h2{font-size:clamp(24px,2.6vw,38px);line-height:1.08;letter-spacing:-.025em}.row p,.row ul{margin:0 0 14px;max-width:38em}.row ul{padding-left:1.1em}
.list{list-style:none;margin:0;padding:0;counter-reset:n}.list li{counter-increment:n;border-top:1px solid var(--rule)}
.list a{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:8px 64px;padding:36px var(--g);text-decoration:none;align-items:baseline;transition:background .25s}.list a:hover{background:var(--pink)}
.list a::before{content:counter(n,decimal-leading-zero);font:600 clamp(40px,6vw,88px)/.9 var(--d);letter-spacing:-.05em;color:var(--ink-2)}
.list b{font:600 clamp(22px,2.6vw,38px)/1.12 var(--d);letter-spacing:-.025em}
.note{padding:32px var(--g);font-size:15px;color:var(--ink-2);border-top:1px solid var(--rule)}
.foot{background:var(--night);color:#E9ECF3;padding:88px var(--g) 40px;margin-left:var(--g)}.foot h2{font-size:clamp(40px,5.4vw,84px);line-height:.95;letter-spacing:-.045em;color:var(--pink);max-width:13ch;margin-bottom:36px}
.btn{display:inline-block;background:var(--pink);color:var(--night);padding:16px 26px;text-decoration:none;font-weight:500;margin-right:24px}.mail{user-select:all}.foot .more{margin-top:56px}.base{display:flex;justify-content:space-between;flex-wrap:wrap;gap:16px;margin-top:28px;font-size:15px;color:#8E97AD}
@media(max-width:800px){.row,.list a{grid-template-columns:minmax(0,1fr)}.lead{padding-left:0}.foot{margin-left:0}.top nav{gap:16px;font-size:15px}}`;

const WA = 'https://wa.me/353832079387?text=Hi%20Ufuk%2C%20I%20found%20you%20on%20ufuk.ie.';
function doc({ url, title, desc, ld, main }) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="theme-color" content="#EEF1F5">
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="ufuk.ie"><meta property="og:locale" content="en_IE">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE}${url}">
<meta property="og:image" content="${SITE}/img/og/work.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="32x32"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" as="font" type="font/woff2" href="/fonts/bricolage-grotesque-latin-opsz-normal.woff2" crossorigin><link rel="preload" as="font" type="font/woff2" href="/fonts/geist-latin-wght-normal.woff2" crossorigin>
<link rel="stylesheet" href="/fonts/fonts.css"><link rel="stylesheet" href="/seo.css">
${ldTag(ld)}
<script>window.goatcounter = { path: function (p) { return location.host + p } }</script>
<script data-goatcounter="https://ufuk.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</head><body>
<header class="top"><a class="mark" href="/">ufuk.ie</a><nav aria-label="Main"><a href="/work.html">Work</a><a href="/about.html">About</a><a href="/contact.html">Contact</a></nav></header>
<main>
${main}
</main>
<footer class="foot">
  <h2>Tell me about your business.</h2>
  <p><a class="btn" href="${WA}" target="_blank" rel="noopener">Chat on WhatsApp</a><span class="mail">hello@ufuk.ie</span></p>
  ${more}
  <div class="base"><span>Ufuk Karakuş · Designer and developer · Ireland</span><span>© 2026 ufuk.ie</span></div>
</footer>
</body></html>
`;
}
const head = (crumb, h1, lead) => `<section class="head"><p class="crumb">${crumb}</p><h1>${h1}</h1><p class="lead">${lead}</p></section>`;
const rows = (r) => r.map(([h, b]) => `<section class="row"><h2>${h}</h2><div>${b}</div></section>`).join('\n');

function write(rel, html) { const f = path.join(site, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); }

function stub(file) {
  const slug = file.replace('.html', '');
  write(`${slug}/index.html`, `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><title>ufuk.ie</title>\n<script>location.replace('/${slug}' + location.search + location.hash);</script>\n<meta http-equiv="refresh" content="0; url=/${slug}">\n<link rel="canonical" href="${SITE}/${file}">\n<meta name="robots" content="noindex">\n</head><body>\n<p><a href="/${slug}">ufuk.ie/${slug}</a></p>\n</body></html>\n`);
}

function main() {
  write('seo.css', CSS + '\n');
  for (const p of pages) {
    const url = '/' + p.file;
    const graph = [crumbs([['Home', '/'], [p.crumb, url]])];
    if (p.file === 'websites.html') graph.push({ '@type': 'Service', serviceType: 'Website design and development', provider: { '@id': `${SITE}/#business` }, areaServed: 'Ireland', url: SITE + url });
    write(p.file, doc({ url, title: p.title, desc: p.desc, ld: { '@context': 'https://schema.org', '@graph': graph }, main: `${head(`<a href="/">Home</a> / ${p.crumb}`, p.h1, p.lead)}\n${rows(p.rows)}\n<p class="note">Updated ${CHECKED}.</p>` }));
    stub(p.file);
  }
  write(FOOTER_TOOL.file, doc({ url: '/' + FOOTER_TOOL.file, title: FOOTER_TOOL.title, desc: FOOTER_TOOL.desc, ld: footerToolLd(SITE, crumbs), main: footerToolMain(head, rows) }));
  stub(FOOTER_TOOL.file);
  const how = `Written with AI assistance and checked against the sources linked on ${CHECKED}. General information, not legal or grant advice; confirm with the official body before you act. ufuk.ie is independent of every organisation named.`;
  write('articles/index.html', doc({ url: '/articles/', title: 'Articles: websites for Irish small businesses · ufuk.ie', desc: 'Short, sourced answers for Irish small businesses about websites: cost, law, cookies, domains, grants and search.',
    ld: { '@context': 'https://schema.org', '@graph': [crumbs([['Home', '/'], ['Articles', '/articles/']])] },
    main: `${head('<a href="/">Home</a> / Articles', 'Straight answers about business websites.', 'One question per page, the answer in the first line.')}\n<ol class="list">${articles.map((a) => `<li><a href="/articles/${a.slug}.html"><b>${a.q}</b></a></li>`).join('')}</ol>\n${rows([['Free tool', `<p><a href="/${FOOTER_TOOL.file}">Website footer generator</a>: the legal details an Irish business website has to show, written out for you.</p>`]])}\n<p class="note">${how}</p>` }));
  articles.forEach((a, i) => {
    const url = `/articles/${a.slug}.html`;
    const next = articles[(i + 1) % articles.length];
    const src = a.src.length ? [['Sources', `<ul>${a.src.map((k) => `<li><a href="${SOURCES[k][1]}" target="_blank" rel="noopener">${SOURCES[k][0]}</a></li>`).join('')}</ul>`]] : [];
    write(`articles/${a.slug}.html`, doc({ url, title: `${a.q} · ufuk.ie`, desc: a.desc,
      ld: { '@context': 'https://schema.org', '@graph': [crumbs([['Home', '/'], ['Articles', '/articles/'], [a.q, url]]), { '@type': 'Article', headline: a.q, datePublished: ISO, dateModified: ISO, author: { '@type': 'Organization', name: 'ufuk.ie', url: SITE }, publisher: { '@id': `${SITE}/#business` }, mainEntityOfPage: SITE + url }] },
      main: `${head('<a href="/">Home</a> / <a href="/articles/">Articles</a>', a.q, a.a)}\n${rows([...a.body, ...src, ['Next', `<p><a href="/articles/${next.slug}.html">${next.q}</a></p><p><a href="/websites.html">How I build websites</a></p>`]])}\n<p class="note">${how}</p>` }));
  });
  for (const f of fs.readdirSync(site).filter((f) => f.endsWith('.html'))) {
    if (f === 'games.html' || pages.some((p) => p.file === f)) continue;
    const full = path.join(site, f), old = fs.readFileSync(full, 'utf8'), neu = seoize(old, f);
    if (neu !== old) fs.writeFileSync(full, neu);
  }
  console.log(`built ${pages.length} pages, ${articles.length} articles`);
}
if (process.argv[1] === fileURLToPath(import.meta.url)) main();
