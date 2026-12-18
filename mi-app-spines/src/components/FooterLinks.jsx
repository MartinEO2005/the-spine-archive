import React from 'react';

// Enlaces reales (<a href>) a las páginas estáticas: son los que Google/AdSense pueden rastrear.
// Hereda el estilo del footer (mismo tamaño, color y subrayado que el enlace de privacidad anterior).
const LINKS = [
  ['/about/', 'About'],
  ['/guides/', 'Guides'],
  ['/privacy/', 'Privacy Policy'],
  ['/terms/', 'Terms'],
  ['/content-removal/', 'DMCA'],
  ['/contact/', 'Contact'],
];

const FooterLinks = () => (
  <>
    {LINKS.map(([href, label]) => (
      <a key={href} href={href} style={{ color: 'inherit', textDecoration: 'underline' }}>
        {label}
      </a>
    ))}
  </>
);

export default FooterLinks;
