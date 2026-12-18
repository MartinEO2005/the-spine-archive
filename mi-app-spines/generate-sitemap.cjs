// =====================================================================
// generate-sitemap.cjs
// Sitemap con SOLO las URLs que tienen contenido propio e indexable:
//   · la portada y los dos catálogos
//   · las páginas estáticas (about, guides, privacy, terms, contacto...) de static-content.cjs
//
// Antes incluía ~11.600 URLs "/?search=slug" que cargaban la misma aplicación con el mismo
// título/canonical: para Google eran miles de páginas duplicadas/finas, justo lo que dispara
// "contenido de poco valor". Las imágenes se descubren al renderizar el catálogo.
// =====================================================================
const fs = require('fs');
const path = require('path');
const { SITE, UPDATED, pages } = require('./static-content.cjs');

const SITEMAP_PATH = path.join(__dirname, 'public', 'sitemap.xml');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
const today = new Date().toISOString().split('T')[0];

const urls = [
  { loc: `${SITE}/`, lastmod: today, changefreq: 'daily', priority: '1.0' },
  { loc: `${SITE}/?section=switch`, lastmod: today, changefreq: 'daily', priority: '0.9' },
  { loc: `${SITE}/?section=custom`, lastmod: today, changefreq: 'weekly', priority: '0.8' },
  ...pages.map((p) => ({
    loc: `${SITE}/${p.path}`,
    lastmod: UPDATED,
    changefreq: 'monthly',
    priority: p.type === 'guide' || p.path === 'about/' || p.path === 'guides/' ? '0.7' : '0.4',
  })),
];

let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
for (const u of urls) {
  xml += `  <url>\n    <loc>${esc(u.loc)}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>\n`;
}
xml += `</urlset>\n`;

try {
  fs.writeFileSync(SITEMAP_PATH, xml, 'utf8');
  console.log(`✅ Sitemap generado con ${urls.length} URLs en public/sitemap.xml`);
} catch (err) {
  console.error('❌ Error generando el sitemap:', err.message);
  process.exit(1);
}
