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
  ['/?section=switch', 'Switch'],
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
body{margin:0;background:#111;color:rgba(255,255,255,.85);font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.7}
a{color:#ffcc00}
a:hover{color:#fff}
/* ---- barra superior: igual que la web (rojo #b30000, logo, nav en mayúsculas, botón Ko-fi) ---- */
header.site{background:#b30000;position:sticky;top:0;z-index:100}
.bar{min-height:70px;display:flex;flex-wrap:wrap;align-items:center;gap:6px 0;padding:0 30px}
.bar .logo{display:block;height:70px;margin-right:30px}
.bar .logo img{height:70px;width:auto;display:block}
nav.main{display:flex;flex-wrap:wrap;align-items:center}
nav.main a{color:#fff;text-decoration:none;font-weight:bold;font-size:15px;letter-spacing:.3px;padding:8px 14px;border-bottom:2px solid transparent;text-transform:uppercase}
nav.main a:hover{border-bottom-color:rgba(255,255,255,.6);color:#fff}
nav.main a[aria-current="page"]{border-bottom-color:#fff}
.bar .sp{flex:1}
.bar .sk{font-family:"Press Start 2P",monospace;color:#ffcc00;font-size:11px;text-decoration:none;text-shadow:2px 2px 0 #000;letter-spacing:1px;margin-right:25px;white-space:nowrap}
.bar .sk:hover{color:#fff}
.bar .kofi{background:#000;color:#ffcc00;border:2px solid #ffcc00;border-radius:5px;padding:10px 15px;font-weight:bold;font-size:13px;text-decoration:none;white-space:nowrap}
.bar .kofi:hover{background:#ffcc00;color:#000}
/* ---- contenido ---- */
main{max-width:850px;margin:0 auto;padding:40px 20px 70px}
.back{display:inline-block;background:#1a1a1a;color:#fff;border:1px solid #444;border-radius:4px;padding:10px 16px;font-family:"Press Start 2P",monospace;font-size:10px;text-decoration:none;margin-bottom:34px}
.back:hover{border-color:#ffcc00;color:#ffcc00}
.crumbs{font-size:13px;color:#777;margin-bottom:12px}
.crumbs a{color:#999}
h1{font-family:"Press Start 2P",monospace;font-size:24px;line-height:1.5;font-weight:normal;color:#ffcc00;margin:0 0 12px;text-shadow:3px 3px 0 #000}
.meta{font-size:12px;color:#777;margin:0 0 30px;padding-bottom:20px;border-bottom:1px solid #333}
h2{font-size:20px;line-height:1.35;color:#fff;margin:2.4rem 0 1.1rem;padding-bottom:8px;border-bottom:2px solid #b30000}
h3{font-size:15px;color:#ffcc00;margin:1.6rem 0 .5rem}
p,ul,ol,dl,table{margin:0 0 1rem}
ul,ol{padding-left:1.4rem;color:#ccc}
li{margin-bottom:.45rem}
strong{color:#fff}
.lead{font-size:17px;color:#fff;margin-top:1.4rem}
dt{font-weight:bold;color:#ffcc00;margin-top:1rem}
dd{margin:0 0 .5rem 0;color:#ccc}
table{border-collapse:collapse;width:100%;background:#1a1a1a}
th,td{border:1px solid #333;padding:9px 12px;text-align:left}
th{background:#b30000;color:#fff}
.cta{background:#1a1a1a;border:3px solid #b30000;border-radius:6px;padding:22px 24px;margin:2.6rem 0}
.cta p{margin:0 0 .8rem;color:#fff}
.cta a.btn{display:inline-block;margin:6px 12px 0 0;padding:12px 16px;background:#b30000;color:#fff;text-decoration:none;font-family:"Press Start 2P",monospace;font-size:10px;line-height:1.5;border-radius:4px;border:2px solid #b30000}
.cta a.btn:hover{background:#000;color:#ffcc00;border-color:#ffcc00}
.cta a.btn.alt{background:#0a58c9;border-color:#0a58c9}
.cta a.btn.alt:hover{background:#000;color:#ffcc00;border-color:#ffcc00}
.cards{list-style:none;padding:0;margin:0 0 1rem}
.cards li{background:#1a1a1a;border:2px solid #2c2c2c;border-left:5px solid #b30000;border-radius:4px;padding:16px 18px;margin-bottom:14px}
.cards li:hover{border-color:#ffcc00;border-left-color:#ffcc00}
.cards a.t{font-weight:bold;font-size:17px;text-decoration:none;color:#ffcc00}
.cards a.t:hover{color:#fff}
.cards p{margin:.4rem 0 0;color:#bbb;font-size:14px}
.related{margin-top:2.4rem}
.related h2{font-size:16px}
.related ul{list-style:none;padding:0}
.related li{margin-bottom:.5rem}
.related li:before{content:"\\25B6\\00a0";color:#b30000;font-size:11px}
footer.site{background:#000;border-top:2px solid #b30000;color:#888;font-size:12px}
footer.site .in{max-width:1000px;margin:0 auto;padding:22px 20px 26px;text-align:center}
footer.site nav{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 22px;margin-bottom:12px}
footer.site a{color:#ffcc00}
footer.site p{margin:0 0 .5rem;line-height:1.5}
#cc{position:fixed;left:0;right:0;bottom:0;background:#111;color:#fff;border-top:2px solid #b30000;padding:12px 16px;font-size:12px;line-height:1.5;z-index:99999;display:none}
#cc .row{max-width:1000px;margin:0 auto;display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;justify-content:space-between}
#cc button{border:0;border-radius:4px;padding:8px 16px;font-family:"Press Start 2P",monospace;font-size:10px;font-weight:bold;cursor:pointer}
#cc .ok{background:#ffcc00;color:#000}
#cc .no{background:#333;color:#fff}
@media(max-width:820px){header.site{position:static}.bar{padding:6px 14px}.bar .logo,.bar .logo img{height:52px}.bar .logo{margin-right:12px}nav.main a{font-size:13px;padding:6px 9px}.bar .sk{display:none}.bar .sp{display:none}.bar .kofi{margin:6px 0 6px auto;font-size:12px;padding:8px 10px}}
@media(max-width:600px){h1{font-size:17px}h2{font-size:18px}main{padding:28px 16px 56px}}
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
<a class="btn" href="/?section=switch">Nintendo Switch spines</a><a class="btn alt" href="/?section=custom">PlayStation, Xbox &amp; other consoles</a></div>`
      : '';

  const related =
    (page.related || []).length > 0
      ? `<aside class="related"><h2>Related pages</h2><ul>${page.related
          .map((r) => byPath[r])
          .filter(Boolean)
          .map((r) => `<li><a href="/${r.path}">${esc(r.h1)}</a></li>`)
          .join('')}</ul></aside>`
      : '';

  const back = `<a class="back" href="/">&larr; BACK TO HOME</a>`;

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
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap">
<style>${CSS}</style>
</head>
<body>
<header class="site"><div class="bar">
<a class="logo" href="/"><img src="/logo-header.png" alt="The Spine Archive" width="162" height="140"></a>
<nav class="main" aria-label="Main">${nav}</nav>
<span class="sp"></span>
<a class="sk" href="https://www.stopkillinggames.com/" target="_blank" rel="noopener noreferrer">&#9994; #StopKillingGames</a>
<a class="kofi" href="https://ko-fi.com/martineo" target="_blank" rel="noopener noreferrer">&#11088; SUPPORT THE PROJECT</a>
</div></header>
<main>
${back}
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
