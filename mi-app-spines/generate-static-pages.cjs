// =====================================================================
// generate-static-pages.cjs
// Genera páginas HTML estáticas (con su propia URL, <title>, descripción y
// canonical) a partir de static-content.cjs  ->  public/<ruta>/index.html
//
// Se ejecuta en el build:  node generate-sitemap.cjs && node generate-static-pages.cjs && vite build
// Vite copia public/ tal cual a dist/, y Vercel sirve /about/ -> dist/about/index.html
// =====================================================================
const fs = require('fs');
const path = require('path');
const { SITE, EMAIL, UPDATED, AUTHOR, LINKS, pages } = require('./static-content.cjs');

const OUT_DIR = process.env.STATIC_OUT || path.join(__dirname, 'public');
const ADSENSE_CLIENT = 'ca-pub-9420513914554005';
const GA_ID = 'G-1VE51SY1F3';
const CONSENT_COOKIE = 'thespinearchive_cookie_consent';

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const byPath = Object.fromEntries(pages.map((p) => [p.path, p]));
const url = (p) => `${SITE}/${p}`;

const NAV = [
  ['/?section=switch', 'Switch Spines'],
  ['/?section=custom', 'Other Consoles'],
  ['/guides/', 'Guides'],
  ['/about/', 'About'],
  ['/contact/', 'Contact'],
];

const FOOTER_LINKS = [
  ['/about/', 'About'],
  ['/guides/', 'Guides'],
  ['/privacy/', 'Privacy Policy'],
  ['/terms/', 'Terms of Use'],
  ['/content-removal/', 'Content Removal & DMCA'],
  ['/contact/', 'Contact'],
];

const CSS = `
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:#111;color:#e6e6e6;font-family:Arial,Helvetica,sans-serif;font-size:17px;line-height:1.7}
a{color:#ffcc00}
a:hover{color:#fff}
header.site{background:#000;border-bottom:3px solid #b30000}
.bar{max-width:1000px;margin:0 auto;padding:12px 20px;display:flex;flex-wrap:wrap;align-items:center;gap:12px 28px}
.brand{display:flex;align-items:center;gap:10px;color:#fff;text-decoration:none;font-weight:bold;letter-spacing:1px;font-size:15px}
.brand img{width:36px;height:36px;border-radius:4px;object-fit:cover}
nav.main{display:flex;flex-wrap:wrap;gap:6px 20px}
nav.main a{color:#ddd;text-decoration:none;font-size:15px;padding:4px 0;border-bottom:2px solid transparent}
nav.main a:hover,nav.main a[aria-current="page"]{color:#ffcc00;border-bottom-color:#ffcc00}
main{max-width:820px;margin:0 auto;padding:28px 20px 56px}
.crumbs{font-size:14px;color:#aaa;margin-bottom:10px}
.crumbs a{color:#ccc}
h1{font-size:2rem;line-height:1.25;margin:0 0 14px;color:#fff}
h2{font-size:1.4rem;line-height:1.3;margin:2.2rem 0 .6rem;color:#fff;border-left:5px solid #b30000;padding-left:12px}
h3{font-size:1.1rem;margin:1.6rem 0 .4rem;color:#ffcc00}
p,ul,ol,dl,table{margin:0 0 1rem}
ul,ol{padding-left:1.4rem}
li{margin-bottom:.4rem}
.lead{font-size:1.15rem;color:#fff}
.meta{color:#aaa;font-size:14px}
dt{font-weight:bold;color:#ffcc00;margin-top:.8rem}
dd{margin:0 0 .4rem 0}
table{border-collapse:collapse;width:100%;background:#181818}
th,td{border:1px solid #333;padding:8px 12px;text-align:left}
th{background:#222;color:#fff}
.cta{background:#1b1b1b;border:1px solid #333;border-left:5px solid #ffcc00;border-radius:4px;padding:16px 18px;margin:2rem 0}
.cta p{margin:0 0 .5rem}
.cta a.btn{display:inline-block;margin:6px 10px 0 0;padding:9px 16px;background:#b30000;color:#fff;text-decoration:none;font-weight:bold;border-radius:4px;font-size:15px}
.cta a.btn:hover{background:#d40000;color:#fff}
.cards{list-style:none;padding:0;margin:0 0 1rem}
.cards li{background:#181818;border:1px solid #2c2c2c;border-radius:4px;padding:14px 16px;margin-bottom:12px}
.cards a.t{font-weight:bold;font-size:1.1rem}
.cards p{margin:.3rem 0 0;color:#cfcfcf;font-size:15px}
.related h2{font-size:1.1rem}
footer.site{background:#000;border-top:3px solid #b30000;color:#aaa;font-size:14px}
footer.site .in{max-width:1000px;margin:0 auto;padding:22px 20px}
footer.site nav{display:flex;flex-wrap:wrap;gap:6px 22px;margin-bottom:12px}
footer.site a{color:#ccc}
footer.site p{margin:0 0 .5rem;line-height:1.5}
#cc{position:fixed;left:0;right:0;bottom:0;background:#111;color:#fff;border-top:2px solid #b30000;padding:12px 16px;font-size:13px;line-height:1.5;z-index:99999;display:none}
#cc .row{max-width:1000px;margin:0 auto;display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;justify-content:space-between}
#cc button{border:0;border-radius:4px;padding:9px 18px;font-weight:bold;cursor:pointer;font-size:13px}
#cc .ok{background:#ffcc00;color:#000}
#cc .no{background:#333;color:#fff}
@media(max-width:600px){body{font-size:16px}h1{font-size:1.6rem}}
`;

// Consent Mode v2: todo denegado por defecto; se concede solo si el visitante ya aceptó.
// Misma cookie que usa el banner de React (react-cookie-consent): valor "true" / "false".
const CONSENT_HEAD = `<script>
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
try{if(document.cookie.indexOf('${CONSENT_COOKIE}=true')>-1){gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});}}catch(e){}
gtag('js',new Date());gtag('config','${GA_ID}');
</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}" crossorigin="anonymous"></script>`;

const BANNER = `<div id="cc" role="dialog" aria-label="Cookie consent">
<div class="row"><span>We use cookies to analyze site traffic (Google Analytics) and to show ads (Google AdSense). By accepting, you agree to our <a href="/privacy/">privacy policy</a>.</span>
<span><button class="ok" id="cc-ok" type="button">ACCEPT</button> <button class="no" id="cc-no" type="button">DECLINE</button></span></div></div>
<script>
(function(){
  var N='${CONSENT_COOKIE}',el=document.getElementById('cc');
  if(!el)return;
  function has(){return document.cookie.indexOf(N+'=')>-1;}
  function save(v){document.cookie=N+'='+v+'; max-age=12960000; path=/; SameSite=Lax';el.style.display='none';}
  if(!has())el.style.display='block';
  document.getElementById('cc-ok').onclick=function(){save('true');if(window.gtag)gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});};
  document.getElementById('cc-no').onclick=function(){save('false');};
})();
</script>`;

function jsonLd(page) {
  const crumbs = [{ name: 'Home', item: `${SITE}/` }];
  if (page.path.startsWith('guides/') && page.path !== 'guides/') crumbs.push({ name: 'Guides', item: url('guides/') });
  if (page.path !== '') crumbs.push({ name: page.h1, item: url(page.path) });

  const graph = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.item })),
    },
  ];
  const publisher = {
    '@type': 'Organization',
    name: 'The Spine Archive',
    url: `${SITE}/`,
    logo: { '@type': 'ImageObject', url: `${SITE}/logo.jpg` },
  };
  if (page.type === 'guide') {
    graph.push({
      '@type': 'Article',
      headline: page.h1,
      description: page.description,
      dateModified: UPDATED,
      inLanguage: 'en',
      author: { '@type': 'Person', name: AUTHOR },
      publisher,
      mainEntityOfPage: url(page.path),
    });
  } else {
    const t = page.path === 'about/' ? 'AboutPage' : page.path === 'contact/' ? 'ContactPage' : 'WebPage';
    graph.push({
      '@type': t,
      name: page.title,
      description: page.description,
      url: url(page.path),
      dateModified: UPDATED,
      inLanguage: 'en',
      isPartOf: { '@type': 'WebSite', name: 'The Spine Archive', url: `${SITE}/` },
      publisher,
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

function guideList() {
  const items = pages.filter((p) => p.type === 'guide');
  return `<ul class="cards">${items
    .map(
      (g) =>
        `<li><a class="t" href="/${g.path}">${esc(g.h1)}</a><p>${esc(g.description)}</p></li>`
    )
    .join('')}</ul>`;
}

function render(page) {
  const canonical = url(page.path);
  let body = page.body.replace('{{GUIDE_LIST}}', guideList());

  const crumbs =
    page.path.startsWith('guides/') && page.path !== 'guides/'
      ? `<div class="crumbs"><a href="/">Home</a> &rsaquo; <a href="/guides/">Guides</a> &rsaquo; ${esc(page.h1)}</div>`
      : `<div class="crumbs"><a href="/">Home</a> &rsaquo; ${esc(page.h1)}</div>`;

  const review =
    page.type === 'guide'
      ? `<p class="meta">By ${esc(AUTHOR)} &middot; Last reviewed ${new Date(UPDATED + 'T00:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}</p>`
      : '';

  const cta =
    page.type === 'guide' || page.path === 'about/'
      ? `<div class="cta"><p><strong>Ready to build your sheet?</strong> Browse the catalogue, pick your spines and download a print-ready PDF.</p>
<a class="btn" href="/?section=switch">Nintendo Switch spines</a><a class="btn" href="/?section=custom">PlayStation, Xbox &amp; other consoles</a></div>`
      : '';

  const related =
    (page.related || []).length > 0
      ? `<aside class="related"><h2>Related pages</h2><ul>${page.related
          .map((r) => byPath[r])
          .filter(Boolean)
          .map((r) => `<li><a href="/${r.path}">${esc(r.h1)}</a></li>`)
          .join('')}</ul></aside>`
      : '';

  const nav = NAV.map(([href, label]) => {
    const current = href === `/${page.path}` ? ' aria-current="page"' : '';
    return `<a href="${href}"${current}>${esc(label)}</a>`;
  }).join('');

  const footerNav = FOOTER_LINKS.map(([href, label]) => `<a href="${href}">${esc(label)}</a>`).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${CONSENT_HEAD}
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="author" content="${esc(AUTHOR)}">
<link rel="canonical" href="${canonical}">
<link rel="icon" type="image/jpeg" href="/logo.jpg">
<meta property="og:site_name" content="The Spine Archive">
<meta property="og:type" content="${page.type === 'guide' ? 'article' : 'website'}">
<meta property="og:url" content="${canonical}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:image" content="${SITE}/logo.jpg">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${esc(page.title)}">
<meta name="twitter:description" content="${esc(page.description)}">
<meta name="google-site-verification" content="evAbUqYISZpTJVK6BWzu4jgHAjx_E7KYqoWgQTvRfw4">
<script type="application/ld+json">${jsonLd(page)}</script>
<style>${CSS}</style>
</head>
<body>
<header class="site"><div class="bar">
<a class="brand" href="/"><img src="/logo.jpg" alt="The Spine Archive logo" width="36" height="36"><span>THE SPINE ARCHIVE</span></a>
<nav class="main" aria-label="Main">${nav}</nav>
</div></header>
<main>
${crumbs}
<article>
<h1>${esc(page.h1)}</h1>
${review}
${body}
</article>
${cta}
${related}
</main>
<footer class="site"><div class="in">
<nav aria-label="Footer">${footerNav}</nav>
<p>&copy; ${new Date(UPDATED).getUTCFullYear()} The Spine Archive. Designs belong to their original artists, who are credited in the catalogue.</p>
<p>The Spine Archive is an independent fan project and is not affiliated with, endorsed by or sponsored by Nintendo, Sony or Microsoft. Contact: <a href="mailto:${EMAIL}">${EMAIL}</a></p>
</div></footer>
${BANNER}
</body>
</html>
`;
}

let written = 0;
for (const page of pages) {
  const dir = path.join(OUT_DIR, page.path);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), render(page), 'utf8');
  written++;
}
console.log(`✅ ${written} páginas estáticas generadas en ${OUT_DIR}`);
