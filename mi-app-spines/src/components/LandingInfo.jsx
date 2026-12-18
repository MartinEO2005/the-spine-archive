import React from 'react';

// =====================================================================
// Bloque informativo bajo la portada (landing).
// Antes la portada tenía ~20 palabras visibles y ningún enlace a About / Privacy / Contact.
// Se renderiza DEBAJO de .tsa-landing, así que la portada arcade queda exactamente igual.
// =====================================================================

const wrap = {
  background: '#0b0b0b',
  borderTop: '3px solid #b30000',
  color: '#d8d8d8',
  fontFamily: 'Arial, Helvetica, sans-serif',
  fontSize: '16px',
  lineHeight: 1.7,
  padding: '48px 20px 110px 20px', // margen inferior para no quedar bajo el banner de cookies
};
const inner = { maxWidth: '860px', margin: '0 auto' };
const h2 = {
  fontFamily: '"Press Start 2P", monospace',
  fontSize: '13px',
  lineHeight: 1.7,
  color: '#ffcc00',
  margin: '36px 0 12px 0',
  fontWeight: 'normal',
};
const p = { margin: '0 0 14px 0' };
const link = { color: '#ffcc00' };

const LandingInfo = () => (
  <section className="tsa-info" style={wrap} aria-label="About The Spine Archive">
    <div style={inner}>
      <h2 style={{ ...h2, marginTop: 0 }}>WHAT IS THE SPINE ARCHIVE?</h2>
      <p style={p}>
        Retail game cases are uniform by design: every Nintendo Switch game has the same red spine, and every PlayStation
        or Xbox case shares its console's colours. That is practical in a shop, but on a collector's shelf it makes a big
        library hard to scan. Custom spines are the hobby that grew around this: artists redraw the spine of a game using
        its logo, characters and key art, and collectors print them and slip them onto their own cases.
      </p>
      <p style={p}>
        The Spine Archive collects those fan-made designs in one free, searchable place. You can search by game or
        artist, filter by visual style, select the spines you want and download a print-ready PDF at real size, without
        any image-editing software.
      </p>

      <h2 style={h2}>HOW IT WORKS</h2>
      <ol style={{ margin: '0 0 14px 0', paddingLeft: '22px' }}>
        <li style={{ marginBottom: '8px' }}>
          <strong>Choose a platform.</strong> The <a style={link} href="?section=switch">Nintendo Switch catalogue</a>{' '}
          holds more than 11,000 designs. The <a style={link} href="?section=custom">Other Consoles catalogue</a> covers
          PlayStation, Xbox, Wii, DS/3DS and more, and it keeps growing.
        </li>
        <li style={{ marginBottom: '8px' }}>
          <strong>Pick your spines.</strong> Click any design to add it to your sheet. Spines from the same artist or in
          the same style make a shelf look unified; the{' '}
          <a style={link} href="/guides/spine-design-styles/">design styles guide</a> explains the filters.
        </li>
        <li style={{ marginBottom: '8px' }}>
          <strong>Print at true size.</strong> The tool lays everything out on Letter or A4 with cutting guides. Print at
          100% ("Actual size"), never "Fit to page". The{' '}
          <a style={link} href="/guides/how-to-print-custom-spines/">printing guide</a> covers paper, settings, cutting
          and troubleshooting.
        </li>
      </ol>

      <h2 style={h2}>WHERE THE DESIGNS COME FROM</h2>
      <p style={p}>
        Every design was made by a community artist and first shared publicly on Reddit, mainly in{' '}
        <a style={link} href="https://www.reddit.com/r/SwitchSpines/" target="_blank" rel="noopener noreferrer">r/SwitchSpines</a>{' '}
        and{' '}
        <a style={link} href="https://www.reddit.com/r/CustomGameSpines/" target="_blank" rel="noopener noreferrer">r/CustomGameSpines</a>.
        The archive does not claim this work as its own: each spine shows its artist's username, and you can search by
        artist name. Artists can ask for a credit to be corrected or for their work to be removed at any time, see{' '}
        <a style={link} href="/content-removal/">content removal and credit requests</a>.
      </p>

      <h2 style={h2}>GUIDES</h2>
      <ul style={{ margin: '0 0 14px 0', paddingLeft: '22px' }}>
        <li style={{ marginBottom: '6px' }}><a style={link} href="/guides/how-to-print-custom-spines/">How to print custom game spines at the right size</a></li>
        <li style={{ marginBottom: '6px' }}><a style={link} href="/guides/switch-spine-size/">Nintendo Switch spine size and layout</a></li>
        <li style={{ marginBottom: '6px' }}><a style={link} href="/guides/measure-your-game-case/">How to measure your game case</a></li>
        <li style={{ marginBottom: '6px' }}><a style={link} href="/guides/spine-design-styles/">Custom spine design styles explained</a></li>
        <li style={{ marginBottom: '6px' }}><a style={link} href="/guides/playstation-xbox-and-other-console-spines/">Custom spines for PlayStation, Xbox and other consoles</a></li>
      </ul>

      <h2 style={h2}>INDEPENDENT FAN PROJECT</h2>
      <p style={p}>
        The Spine Archive is built and maintained by an independent developer as a spare-time project for the community.
        It is free to use and has no accounts; hosting costs are covered by voluntary donations and advertising. It is not
        affiliated with, endorsed by or sponsored by Nintendo, Sony, Microsoft or any other publisher.
      </p>

      <nav
        aria-label="Site links"
        style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 22px', marginTop: '28px', paddingTop: '18px', borderTop: '1px solid #2a2a2a', fontSize: '14px' }}
      >
        <a style={link} href="/about/">About</a>
        <a style={link} href="/guides/">Guides</a>
        <a style={link} href="/privacy/">Privacy Policy</a>
        <a style={link} href="/terms/">Terms of Use</a>
        <a style={link} href="/content-removal/">Content Removal &amp; DMCA</a>
        <a style={link} href="/contact/">Contact</a>
      </nav>
      <p style={{ margin: '14px 0 0 0', fontSize: '13px', color: '#888' }}>
        &copy; {new Date().getFullYear()} The Spine Archive. All game titles, characters and logos belong to their respective owners.
      </p>
    </div>
  </section>
);

export default LandingInfo;
