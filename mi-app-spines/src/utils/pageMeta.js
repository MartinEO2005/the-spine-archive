import { useEffect } from 'react';

// =====================================================================
// Metadatos por vista: <title>, meta description, canonical y robots.
// Antes TODAS las vistas compartían el mismo título/canonical ("/"), así que
// Google veía una sola página. Ahora cada sección tiene los suyos y las vistas
// internas (?view=..., ?search=...) quedan como noindex (el contenido
// indexable vive en las páginas estáticas /about/, /guides/, /privacy/, ...).
// No cambia nada visual.
// =====================================================================

const SITE = 'https://thespinearchive.com';

const HOME = {
  title: 'The Spine Archive | Custom Game Spines Archive & Print Tool',
  description:
    'A free, searchable archive of fan-made custom game spines for Nintendo Switch, PlayStation, Xbox and more, with a print tool that outputs true-size PDFs.',
};

const SECTION_META = {
  switch: {
    title: 'Custom Nintendo Switch Spines Catalog | The Spine Archive',
    description:
      'Browse more than 11,000 fan-made custom Nintendo Switch spines, filter them by style, and print them at true size on Letter or A4 paper.',
  },
  custom: {
    title: 'Custom PlayStation, Xbox, 3DS & Other Console Spines | The Spine Archive',
    description:
      'Browse fan-made custom spines for PlayStation, Xbox, Wii, Nintendo DS/3DS and other consoles, and print them at the right size for each case type.',
  },
};

const VIEW_TITLES = {
  stats: 'Stats & Top Artists',
  requests: 'Bounty Board',
  about: 'About',
  legal: 'Privacy & Terms',
  guide: 'Filter & Tagging Guide',
  'tag-edit': 'Tag Editor',
};

const setTag = (selector, create, attr, value) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
};

const apply = () => {
  const params = new URLSearchParams(window.location.search);
  const sectionParam = params.get('section');
  const view = params.get('view');
  const search = params.get('search');

  // Misma regla que App.jsx: enlaces antiguos (?view / ?search) pertenecen a Switch
  let section = null;
  if (sectionParam === 'switch' || sectionParam === 'custom') section = sectionParam;
  else if (view || search) section = 'switch';

  const base = section ? SECTION_META[section] : HOME;
  const indexable = !view && !search;
  const title = view ? `${VIEW_TITLES[view] || 'The Spine Archive'} | The Spine Archive` : base.title;
  const canonical = section ? `${SITE}/?section=${section}` : `${SITE}/`;

  document.title = title;
  setTag('meta[name="description"]', () => { const m = document.createElement('meta'); m.setAttribute('name', 'description'); return m; }, 'content', base.description);
  setTag('link[rel="canonical"]', () => { const l = document.createElement('link'); l.setAttribute('rel', 'canonical'); return l; }, 'href', canonical);
  setTag('meta[name="robots"]', () => { const m = document.createElement('meta'); m.setAttribute('name', 'robots'); return m; }, 'content', indexable ? 'index,follow' : 'noindex,follow');
};

// pushState no emite eventos: lo envolvemos una sola vez para enterarnos de los cambios de URL.
const patchPushState = () => {
  if (window.__tsaPushStatePatched) return;
  window.__tsaPushStatePatched = true;
  const original = window.history.pushState;
  window.history.pushState = function patched(...args) {
    const result = original.apply(this, args);
    window.dispatchEvent(new Event('tsa:locationchange'));
    return result;
  };
};

export default function usePageMeta() {
  useEffect(() => {
    patchPushState();
    apply();
    window.addEventListener('tsa:locationchange', apply);
    window.addEventListener('popstate', apply);
    return () => {
      window.removeEventListener('tsa:locationchange', apply);
      window.removeEventListener('popstate', apply);
    };
  }, []);
}
