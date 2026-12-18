// =====================================================================
// CONTENIDO DE LAS PÁGINAS ESTÁTICAS (lo consume generate-static-pages.cjs)
// Cada entrada genera  public/<path>/index.html  con su propio <title>,
// meta description y canonical. Edita aquí los textos; el build regenera todo.
// =====================================================================

const SITE = 'https://thespinearchive.com';
const EMAIL = 'contact@thespinearchive.com';
const UPDATED = '2026-12-18';          // fecha "última revisión" de los textos
const AUTHOR = 'Martin Otero Di Lorenzo';

const LINKS = {
  subSwitch: 'https://www.reddit.com/r/SwitchSpines/',
  subCustom: 'https://www.reddit.com/r/CustomGameSpines/',
  discord: 'https://discord.gg/YrVvT3kR7Q',
  kofi: 'https://ko-fi.com/martineo',
  redditPM: 'https://www.reddit.com/user/Certain-Issue5855/',
};

const pages = [
  // ------------------------------------------------------------------ ABOUT
  {
    path: 'about/',
    type: 'page',
    title: 'About The Spine Archive | Community Archive of Custom Game Spines',
    description:
      'The Spine Archive is an independent, searchable archive of fan-made custom game spines for Nintendo Switch, PlayStation, Xbox and more, with a free 1:1 PDF print tool.',
    h1: 'About The Spine Archive',
    body: `
<p class="lead">The Spine Archive is a free, searchable library of fan-made custom spines for physical video game cases, plus a tool that turns the designs you pick into a print-ready PDF at real-world size.</p>

<h2>What it is</h2>
<p>Retail game cases are uniform by design: every Nintendo Switch game has the same red spine, and every PlayStation or Xbox case shares its console's colour and logo band. That is practical in a shop, but on a collector's shelf it makes a large library hard to scan and visually flat. Custom spines are a hobby that grew around this problem. Artists redraw the spine of a game using its logo, characters and key art, and collectors print them and slip them onto their own cases.</p>
<p>The archive collects those designs in one place so they can be searched by game, franchise or artist, filtered by visual style, and printed together on a single sheet. It currently holds more than 11,000 Nintendo Switch spines and a smaller, growing collection for PlayStation, Xbox, Nintendo 3DS, Wii and other systems.</p>

<h2>Where the designs come from</h2>
<p>Every design in the archive was made by a community artist and first shared publicly on Reddit, mainly in <a href="${LINKS.subSwitch}" rel="noopener" target="_blank">r/SwitchSpines</a> for Nintendo Switch and <a href="${LINKS.subCustom}" rel="noopener" target="_blank">r/CustomGameSpines</a> for other consoles. The archive does not claim any of this work as its own. Each spine is shown with the Reddit username of the artist who posted it, the catalogue can be searched by artist name, and the statistics page ranks creators by how often their work is chosen.</p>
<p>If you are an artist and want your work credited differently, updated, or removed, see the <a href="/content-removal/">content removal and credit page</a>. Requests are handled personally.</p>

<h2>How the archive is curated</h2>
<ul>
  <li><strong>Collection:</strong> new community posts are collected with a script that downloads each image, converts it to the lightweight WebP format and stores it with a backup copy.</li>
  <li><strong>Shape check:</strong> images that do not have the tall, narrow proportions of a spine (screenshots, full covers, memes) are skipped automatically.</li>
  <li><strong>Duplicates:</strong> each post is imported only once, and a hash of every image is stored so that exact duplicates are not added again.</li>
  <li><strong>Combined images:</strong> when an artist posts several spines side by side in a single image (for example a trilogy), the importer for other consoles splits it into individual spines so each one can be chosen and printed on its own.</li>
  <li><strong>Tagging:</strong> Nintendo Switch designs are categorised by text alignment, overall style and special features so that you can filter for a consistent look. The rules are explained in the <a href="/guides/spine-design-styles/">spine design styles guide</a>.</li>
  <li><strong>Maintenance:</strong> broken, low-quality, duplicated or incorrectly sized images are removed when they are reported or found.</li>
</ul>

<h2>The print tool</h2>
<p>Select the spines you want, choose Letter or A4 paper, and the generator lays them out at real size using exact millimetre dimensions, with cutting guides. You do not need any image-editing software. The <a href="/guides/how-to-print-custom-spines/">printing guide</a> walks through the whole process, and the <a href="/guides/measure-your-game-case/">case measuring guide</a> explains how to check that a design fits your own cases.</p>

<h2>Who runs it</h2>
<p>The Spine Archive is built and maintained by ${AUTHOR}, an independent developer, as a spare-time project for the community. The goal is simple: make the work of spine artists easy to find, credit them properly, and remove the friction of preparing a print file.</p>

<h2>Cost, advertising and support</h2>
<p>The site is free to use and has no account system. Hosting and image storage have a running cost, so the site may display advertising and accepts voluntary donations through <a href="${LINKS.kofi}" rel="noopener" target="_blank">Ko-fi</a>. Advertising never changes which designs are shown or how they are ranked.</p>

<h2>Independence</h2>
<p>The Spine Archive is an independent fan project. It is not affiliated with, endorsed by or sponsored by Nintendo, Sony, Microsoft or any other game publisher. All game titles, characters and logos belong to their respective owners. See the <a href="/terms/">terms of use</a> for details.</p>

<h2>Get involved</h2>
<ul>
  <li>Post your own designs on <a href="${LINKS.subSwitch}" rel="noopener" target="_blank">r/SwitchSpines</a> or <a href="${LINKS.subCustom}" rel="noopener" target="_blank">r/CustomGameSpines</a> and they can be picked up by the archive.</li>
  <li>Ask for a spine that is missing on the Bounty Board inside the app, or join the <a href="${LINKS.discord}" rel="noopener" target="_blank">Discord community</a>.</li>
  <li>Report a wrong size, a broken image or a credit problem through the <a href="/contact/">contact page</a>.</li>
</ul>
`,
    related: ['guides/how-to-print-custom-spines/', 'guides/spine-design-styles/', 'content-removal/'],
  },

  // ------------------------------------------------------------ GUIDES INDEX
  {
    path: 'guides/',
    type: 'index',
    title: 'Custom Spine Guides | Printing, Sizing and Design Styles',
    description:
      'Practical guides for printing and fitting custom game spines: printer settings, exact sizes, measuring your cases, design styles and tips for PlayStation, Xbox and other consoles.',
    h1: 'Custom Spine Guides',
    body: `
<p class="lead">Practical, step-by-step guides for getting a custom spine from your screen onto your game case at exactly the right size.</p>
<p>Custom spines are artwork made by fans for the narrow side of a game case. Printing them well comes down to three things: using a design that matches your case, printing at true size, and cutting cleanly. These guides cover each one, and every page is written for collectors who have never done it before.</p>

<h2>All guides</h2>
{{GUIDE_LIST}}

<h2>Quick answers</h2>
<dl>
  <dt>What size is a Nintendo Switch spine?</dt>
  <dd>The archive prints Switch spines at 10.5 mm wide by 161 mm tall. See the <a href="/guides/switch-spine-size/">Switch spine size guide</a>.</dd>
  <dt>What is the most important printer setting?</dt>
  <dd>Print at 100% (<em>Actual size</em>), never <em>Fit to page</em>. Scaling is the most common reason a spine comes out slightly too short or too long. Details are in the <a href="/guides/how-to-print-custom-spines/">printing guide</a>.</dd>
  <dt>How do I know if a design will fit my case?</dt>
  <dd>Measure your case in millimetres and compare it with the size used by the tool. The <a href="/guides/measure-your-game-case/">measuring guide</a> explains how.</dd>
  <dt>Do you support PlayStation and Xbox cases?</dt>
  <dd>Yes. The <a href="/?section=custom">Other Consoles</a> section covers PlayStation, Xbox, Wii, DS/3DS and more. Read the <a href="/guides/playstation-xbox-and-other-console-spines/">other consoles guide</a> before printing.</dd>
  <dt>Who makes the designs?</dt>
  <dd>Community artists, who first shared them publicly on Reddit. Every spine shows the artist's username. See the <a href="/about/">About page</a>.</dd>
</dl>
`,
    related: [
      'guides/how-to-print-custom-spines/',
      'guides/switch-spine-size/',
      'guides/measure-your-game-case/',
      'guides/spine-design-styles/',
      'guides/playstation-xbox-and-other-console-spines/',
    ],
  },

  // ------------------------------------------------------------ HOW TO PRINT
  {
    path: 'guides/how-to-print-custom-spines/',
    type: 'guide',
    title: 'How to Print Custom Game Spines at the Right Size (Step by Step)',
    description:
      'Step-by-step guide to printing custom game spines at true size: paper choice, the 100% / Actual Size setting, test prints, cutting and fixing common printing problems.',
    h1: 'How to Print Custom Game Spines at the Right Size',
    body: `
<p class="lead">Printing a custom spine is easy, but one wrong printer setting can leave it a few millimetres too long, too short or too narrow. This guide covers every step, from choosing paper to cutting, and explains how to fix the most common problems.</p>

<h2>What you need</h2>
<ul>
  <li>A colour printer (inkjet gives the best results for photo-style artwork).</li>
  <li>Paper: Letter or A4, ideally glossy or semi-glossy photo paper of roughly 120&ndash;180 gsm. Plain paper works for test prints.</li>
  <li>A paper trimmer or a craft knife with a metal ruler, and a cutting mat.</li>
  <li>A ruler or calipers marked in millimetres.</li>
</ul>

<h2>Step 1: Choose your spines</h2>
<p>In the catalogue, click every spine you want. Each click adds it to your sheet and the counter in the top bar updates. Spines from the same artist or in the same style make a shelf look unified, so use the search box and the style filters before you commit to a batch.</p>

<h2>Step 2: Generate the PDF</h2>
<p>Open the printing view, pick your paper size and download the PDF. <strong>Letter</strong> is the default for home printing in North America; <strong>A4</strong> is the standard almost everywhere else. The generator places each spine using exact millimetre dimensions and adds thin guide lines to help you cut.</p>

<h2>Step 3: Print at 100% (Actual Size)</h2>
<p>This is the step that matters most. If the printer enlarges or shrinks the page, every spine changes size with it.</p>
<ul>
  <li>In <strong>Adobe Acrobat / Reader</strong>, choose <em>Actual size</em> under <em>Page Sizing &amp; Handling</em>.</li>
  <li>In <strong>Chrome's PDF viewer</strong>, open <em>More settings</em> and set <em>Scale</em> to <em>Default</em> (100%), not <em>Fit to page</em>.</li>
  <li>In <strong>macOS Preview</strong>, set <em>Scale</em> to 100%.</li>
  <li>In your printer driver, turn off options such as <em>Fit to printable area</em>, <em>Shrink to fit</em> or <em>Scale to paper</em>, and turn off page headers and footers.</li>
  <li>Select the paper size that matches the paper actually loaded in the printer.</li>
</ul>

<h2>Step 4: Do a test print</h2>
<p>Before using good photo paper, print one page on plain paper. Measure a printed spine with a ruler. It should match the size shown in the tool, within a fraction of a millimetre. If it does not, a scaling option is still active (see the troubleshooting list below). Then hold the test strip against a real case to confirm the fit.</p>

<h2>Step 5: Choose the paper and print for real</h2>
<p>Glossy or semi-glossy photo paper reproduces saturated colours and sharp logo edges better than office paper. Heavier paper (around 150&ndash;180 gsm) is easier to handle and less likely to wrinkle when applied. Let the print dry for a few minutes before cutting so the ink does not smear.</p>

<h2>Step 6: Cut precisely</h2>
<p>A guillotine trimmer gives the straightest edges. With a craft knife, press a metal ruler firmly on the paper, cut on the outside edge of the guide line and make several light passes instead of one hard one. Cutting just inside the guide line removes any thin white edge.</p>

<h2>Step 7: Fit it to the case</h2>
<p>Methods vary between case types. Many people open the case, slide out the cover insert and place the printed spine over the original spine area, either held by the clear sleeve or by a thin layer of glue stick or double-sided tape. Try it on a spare or inexpensive case first.</p>

<h2>Troubleshooting</h2>
<ul>
  <li><strong>The spine is slightly too long or too short.</strong> Almost always a scaling setting. Re-check <em>Actual size</em> and the driver options, then measure a new test print. If the error is the same percentage on every spine, it is scaling; if only some cases differ, measure the cases (see the <a href="/guides/measure-your-game-case/">measuring guide</a>).</li>
  <li><strong>A white edge shows on one side.</strong> Cut slightly inside the guide line, or check that the case insert is not shifted.</li>
  <li><strong>Colours look dull.</strong> Use photo paper, choose the highest quality setting in the printer, and make sure the paper type in the driver matches what you loaded.</li>
  <li><strong>The page prints with margins cut off.</strong> Some printers cannot print to the page edge. The layout keeps spines inside normal margins, so this usually means the wrong paper size was selected.</li>
</ul>
`,
    related: ['guides/measure-your-game-case/', 'guides/switch-spine-size/', 'guides/spine-design-styles/'],
  },

  // ------------------------------------------------------------ SWITCH SIZE
  {
    path: 'guides/switch-spine-size/',
    type: 'guide',
    title: 'Nintendo Switch Spine Size: Exact Dimensions for Custom Spines',
    description:
      'The exact size of a Nintendo Switch game case spine used by custom spines (10.5 mm by 161 mm), how a Switch spine is laid out, and how to check your print.',
    h1: 'Nintendo Switch Spine Size and Layout',
    body: `
<p class="lead">The Spine Archive prints every Nintendo Switch spine at <strong>10.5 mm wide by 161 mm tall</strong>. This page explains those dimensions, how a Switch spine is laid out, and how to confirm that your printed result is correct.</p>

<h2>The dimensions</h2>
<table>
  <thead><tr><th>Measurement</th><th>Millimetres</th><th>Inches</th></tr></thead>
  <tbody>
    <tr><td>Width (case thickness)</td><td>10.5 mm</td><td>about 0.41 in</td></tr>
    <tr><td>Height</td><td>161 mm</td><td>about 6.34 in</td></tr>
    <tr><td>Proportion (height : width)</td><td colspan="2">about 15.3 : 1</td></tr>
  </tbody>
</table>
<p>Because the spine is so narrow and tall, even a small scaling error is visible. One percent of 161 mm is already 1.6 mm, which is enough to see a mismatch at the top or bottom of the case.</p>

<h2>How a Switch spine is laid out</h2>
<p>Official Switch spines follow a simple structure that most custom designs keep, so that custom and original spines can sit side by side on a shelf:</p>
<ul>
  <li><strong>Top banner:</strong> a red band carrying the console branding. Designs leave this area as it is or recreate it faithfully.</li>
  <li><strong>Title area:</strong> the game's logo or name runs vertically below the banner. Where the title sits (right under the banner, centred, near the bottom or covering most of the spine) is one of the main ways designs differ.</li>
  <li><strong>Artwork:</strong> background art, characters or a plain colour fill the rest of the spine.</li>
  <li><strong>Bottom logo:</strong> a publisher or platform logo near the base.</li>
</ul>
<p>The archive tags designs for these features so you can filter for a consistent look. See the <a href="/guides/spine-design-styles/">design styles guide</a> for the full list.</p>

<h2>Switch 1 and Switch 2 templates</h2>
<p>Some designs follow the original Nintendo Switch spine template and others a newer variant for next-generation cases. The archive records the template used by each design so that you can filter for it. Always compare a printed spine with the case you own before printing a whole batch.</p>

<h2>Checking your print</h2>
<ol>
  <li>Print one page at <em>Actual size</em> (see the <a href="/guides/how-to-print-custom-spines/">printing guide</a>).</li>
  <li>Measure a printed spine: it should read 10.5 mm by 161 mm.</li>
  <li>Lay it against a real case. The top edge should meet the top of the spine area and the bottom edge the base.</li>
</ol>
<p>If the printed size is correct but the fit is not, your case may differ slightly from the standard. The <a href="/guides/measure-your-game-case/">measuring guide</a> explains how to check.</p>
`,
    related: ['guides/how-to-print-custom-spines/', 'guides/measure-your-game-case/', 'guides/spine-design-styles/'],
  },

  // ------------------------------------------------------- MEASURE YOUR CASE
  {
    path: 'guides/measure-your-game-case/',
    type: 'guide',
    title: 'How to Measure Your Game Case Spine for Custom Spines',
    description:
      'How to measure the spine of any game case in millimetres, compare it with a design, and adjust the size without distorting the artwork.',
    h1: 'How to Measure Your Game Case Spine',
    body: `
<p class="lead">Case sizes vary between consoles and sometimes between regions and manufacturers. Measuring your own case takes two minutes and tells you whether a design will fit or needs a small size adjustment.</p>

<h2>What to measure</h2>
<ul>
  <li><strong>Width:</strong> the thickness of the case, measured across the spine. Standard retail Blu-ray and DVD-style cases are commonly about 14 mm thick, while slimmer cases are thinner and cartridge cases are much smaller.</li>
  <li><strong>Height:</strong> the length of the spine area from the top edge to the bottom edge of the case. Measure the area the spine will cover, not the cover art.</li>
</ul>

<h2>How to do it</h2>
<ol>
  <li>Place the case flat with the spine facing you. Remove any stickers or loose plastic from the spine.</li>
  <li>Use a steel ruler or digital calipers. Calipers are more accurate for the width.</li>
  <li>Measure to the nearest half millimetre. Measure twice and, if you have several copies of the same console's cases, measure two or three; they are usually identical.</li>
  <li>Write the numbers down in millimetres.</li>
</ol>

<h2>Compare with the design</h2>
<p>The printing tool shows the size it will use. If your measurement is within about one or two millimetres, the design will fit well after trimming. A larger difference usually means that a different case profile should be used.</p>
<p>To work out a scale, divide your measured height by the tool's height. For example, a case measuring 165 mm where the tool uses 160 mm needs a factor of 1.03, which is a 3% increase.</p>

<h2>Adjust carefully</h2>
<p>For consoles other than the Nintendo Switch, the printing view has a panel where the width and height of each case type can be set in millimetres. Change one value at a time and keep adjustments small. Designs are drawn with a fixed proportion, so large changes stretch the artwork and text. If a design is more than a few percent off, it is better to choose a design made for your case type than to stretch it.</p>

<h2>Verify with a test print</h2>
<p>After changing a size, print a single spine on plain paper at <em>Actual size</em>, measure it, and test it against the case before printing a full sheet on photo paper. See the <a href="/guides/how-to-print-custom-spines/">printing guide</a> for the exact printer settings.</p>
`,
    related: ['guides/how-to-print-custom-spines/', 'guides/switch-spine-size/', 'guides/playstation-xbox-and-other-console-spines/'],
  },

  // ---------------------------------------------------------- DESIGN STYLES
  {
    path: 'guides/spine-design-styles/',
    type: 'guide',
    title: 'Custom Spine Design Styles: Text Alignment, Style and Tags Explained',
    description:
      'A visual vocabulary for custom game spines: title alignment, minimalist versus scenic versus maximalist designs, DNN style, set and panorama spines, and how the archive tags them.',
    h1: 'Custom Spine Design Styles Explained',
    body: `
<p class="lead">To keep a large archive searchable, every design is categorised with a small set of visual rules. The same vocabulary is useful if you want to choose spines that look good together on one shelf, or if you design your own.</p>

<h2>1. Text alignment</h2>
<p>This describes where the main title or logo sits along the length of the spine. It matters most to collectors who want titles to line up across a shelf.</p>
<dl>
  <dt>Top centred</dt>
  <dd>The title sits immediately below the top banner with almost no gap. This mimics the placement used on official retail spines and leaves the lower part free for artwork.</dd>
  <dt>Top centred with margin</dt>
  <dd>The title is in the upper section but there is a deliberate empty gap (often 60 to 100 pixels in the source artwork) between the banner and the title. The gap lets sky, scenery or lighting breathe before the text starts.</dd>
  <dt>Centre</dt>
  <dd>The title floats in the middle with equal space above and below. Popular for minimalist and poster-style designs.</dd>
  <dt>Bottom</dt>
  <dd>The title is grouped in the lower half, near the base logo, which leaves the top and middle open for tall character art or landscapes.</dd>
  <dt>Cover all</dt>
  <dd>The title runs along almost the entire spine from the banner to the base. Ideal for long names or large stylised typography.</dd>
</dl>

<h2>2. Main style</h2>
<dl>
  <dt>Minimalist</dt>
  <dd>Clean designs built on negative space, solid colours, soft gradients or subtle textures. A small character or logo at the base still counts as minimalist as long as the area behind the title stays clean.</dd>
  <dt>Scenic / detailed</dt>
  <dd>Fully illustrated backgrounds that cover the whole spine: concept art, landscapes or panoramic game environments running uninterrupted behind the title.</dd>
  <dt>Maximalist (kitsch)</dt>
  <dd>Deliberately dense and loud: many characters, overlapping logos, saturated patterns and strong contrast, with no negative space.</dd>
</dl>

<h2>3. Extras and special tags</h2>
<dl>
  <dt>DNN style</dt>
  <dd>A community template in which a character's face is framed in a perfect circle placed directly above the publisher logo. The circle must be an added decorative frame, not a company logo, and the spine must not have other characters overlapping along its length.</dd>
  <dt>Character bottom</dt>
  <dd>A single character, headshot or element sits at the base as a focal point without extending up the spine.</dd>
  <dt>Characters throughout the spine</dt>
  <dd>Several characters or portraits are distributed along the full length.</dd>
  <dt>Set / panorama</dt>
  <dd>The artwork is part of a connected series. The edges line up with neighbouring boxes on a shelf, or the design belongs to a numbered volume or multi-game set.</dd>
</dl>

<h2>4. Core attributes</h2>
<ul>
  <li><strong>Title typography:</strong> <em>simple text</em> uses one clean typeface across titles for a cohesive library; <em>original logo</em> keeps the game's own logo and branding.</li>
  <li><strong>Platform template:</strong> whether the design follows the original Nintendo Switch spine layout or the newer next-generation variant.</li>
  <li><strong>Lower logo:</strong> official console or publisher branding at the base, or a custom creator signature or other logo.</li>
  <li><strong>Base colour:</strong> the dominant background tone seen from a distance: red, blue, yellow, green, pink, orange, purple, white, black, gray or multicolour. A design is tagged multicolour when it blends three or more strong, contrasting colours with no single clear background colour.</li>
</ul>

<h2>Choosing spines that look good together</h2>
<p>For the most unified shelf, pick one artist or one combination of alignment and style for a whole franchise or console. Mixing a minimalist top-centred design with a maximalist cover-all design is a deliberate look but rarely a harmonious one. Use the filters in the catalogue to narrow by these tags, then read the artist name on each spine to find more of their work.</p>
`,
    related: ['guides/switch-spine-size/', 'guides/how-to-print-custom-spines/', 'about/'],
  },

  // -------------------------------------------------- OTHER CONSOLES GUIDE
  {
    path: 'guides/playstation-xbox-and-other-console-spines/',
    type: 'guide',
    title: 'Custom Spines for PlayStation, Xbox, 3DS and Other Consoles',
    description:
      'How custom spines work for PlayStation, Xbox, Wii, Nintendo DS/3DS and other consoles: case families, how to pick the right case profile, and how to get an accurate fit.',
    h1: 'Custom Spines for PlayStation, Xbox and Other Consoles',
    body: `
<p class="lead">Nintendo Switch cases are all the same size, which makes spines simple. Other consoles are different: case dimensions, colours and logo bands vary by platform, so choosing the right profile matters more.</p>

<h2>Consoles covered</h2>
<p>The "Other Consoles" section of the archive collects designs from <a href="${LINKS.subCustom}" rel="noopener" target="_blank">r/CustomGameSpines</a>. The importer recognises these platforms from the post title:</p>
<ul>
  <li><strong>PlayStation:</strong> PS5, PS4, PS3, PS2, PS1, PS Vita and PSP.</li>
  <li><strong>Xbox:</strong> Xbox Series, Xbox One, Xbox 360 and the original Xbox.</li>
  <li><strong>Nintendo:</strong> Wii, Wii U, GameCube, DS and 3DS.</li>
</ul>
<p>The collection is smaller than the Nintendo Switch one and grows as new designs are posted. If a console you collect for is thin or missing, it is usually because few designs have been shared yet, not because it is unsupported.</p>

<h2>Why case families matter</h2>
<p>Several platforms share a case type, which is why the printing view groups them by case rather than by console:</p>
<ul>
  <li><strong>Blu-ray-style cases</strong> (PlayStation 3, 4 and 5, and recent Xbox generations) are tall, relatively slim cases. PlayStation 3, 4 and 5 each have their own profile, because their cases differ by a few millimetres.</li>
  <li><strong>DVD-style cases</strong> (PlayStation 2, Wii and Xbox 360) are taller than Blu-ray cases, which is why they have a separate profile. The original Xbox and the GameCube have their own as well.</li>
  <li><strong>Handheld and small cases</strong> (Nintendo DS and 3DS, PS Vita, PSP, and PlayStation 1 jewel cases) are much smaller, and each has its own proportions. Wii U cases also have a profile of their own.</li>
</ul>

<h2>Picking the right profile</h2>
<p>In the printing view for other consoles, each spine is printed using the size of its own case type, and you can fine-tune the width and height of every case type in a panel. The values for the most common types (PlayStation and DS/3DS) were calibrated against real community designs and measured cases. For the other case types they are estimates, so treat them as starting points: measure one of your own cases first and adjust. The <a href="/guides/measure-your-game-case/">measuring guide</a> shows how, and your adjustments are remembered in your browser.</p>

<h2>Getting an accurate fit</h2>
<ol>
  <li>Pick spines for one case family at a time so that they print at a consistent size.</li>
  <li>Check the case size panel against a real case and adjust by small amounts if needed.</li>
  <li>Print one spine on plain paper at <em>Actual size</em> and test it before printing a full sheet. The <a href="/guides/how-to-print-custom-spines/">printing guide</a> has the details.</li>
</ol>

<h2>Dual-platform games</h2>
<p>Many games are released for two consoles, for example a PlayStation 4 title with a PlayStation 5 version. Where a post names both, the archive records both platforms for the design. The cases for those two consoles are not identical, so choose the version that matches the case you own.</p>

<h2>Requesting or sharing designs</h2>
<p>If you cannot find a game, ask for it on the Bounty Board in the app or in the community channels listed on the <a href="/contact/">contact page</a>. If you design spines yourself, post them in r/CustomGameSpines with the console in the title, for example "(PS4)", so they can be recognised and categorised.</p>
`,
    related: ['guides/measure-your-game-case/', 'guides/how-to-print-custom-spines/', 'about/'],
  },

  // ---------------------------------------------------------------- PRIVACY
  {
    path: 'privacy/',
    type: 'legal',
    title: 'Privacy Policy | The Spine Archive',
    description:
      'How The Spine Archive handles data: analytics, advertising cookies (Google AdSense), the request board, and your choices and rights.',
    h1: 'Privacy Policy',
    body: `
<p class="meta">Last updated: December 18, 2026</p>
<p>This policy explains what information is collected when you use The Spine Archive at thespinearchive.com (the "site"), why it is collected and what choices you have. We keep data collection to the minimum needed to run the site.</p>

<h2>1. Information the site processes</h2>
<h3>Technical information</h3>
<p>When you visit, our hosting provider and the services we use receive standard technical data such as your IP address, browser type, device type, referring page and the time of the visit. This is used to deliver the site, keep it secure and understand how it is used.</p>
<h3>Settings stored on your device</h3>
<p>The site stores small items in your browser, for example your cookie choice and the case sizes you set for the print tool. These stay on your device.</p>
<h3>Anonymous usage counters</h3>
<p>When you add a spine to your sheet, the site increments an anonymous counter for that spine and its artist. This is used for the popularity statistics. It is not linked to you.</p>
<h3>Bounty Board requests</h3>
<p>If you post a request on the Bounty Board, the details you type (game title, description, a name of your choice, console version and language) are stored and shown publicly. If an artist answers a request, the artist name and link they provide are stored with it. Requests expire automatically after 45 days. Please do not put personal information in them.</p>

<h2>2. Cookies and similar technologies</h2>
<p>The site uses cookies and similar technologies for two purposes: measuring traffic and showing advertising.</p>
<ul>
  <li><strong>Google Analytics</strong> measures visits and page views, for example which pages are popular and what devices visitors use.</li>
  <li><strong>Google AdSense</strong> may be used to show ads. Google and its advertising partners use cookies and identifiers to serve and measure ads and, where permitted, to personalise them based on your visits to this and other sites.</li>
</ul>
<p>When you first visit, a banner asks you to accept or decline. The site passes your choice to Google's tools through Google Consent Mode: until you accept, analytics and advertising storage and ad personalisation are switched off, and declining keeps them off. You can change your mind at any time by deleting this site's cookies in your browser; the banner will appear again.</p>
<p>To learn how Google uses data from sites that use its services, see <a href="https://policies.google.com/technologies/partner-sites" rel="noopener" target="_blank">How Google uses information from sites or apps that use our services</a>. You can manage personalised advertising at <a href="https://adssettings.google.com" rel="noopener" target="_blank">Google Ad Settings</a>, or opt out of third-party vendors' personalised advertising at <a href="https://www.aboutads.info/choices/" rel="noopener" target="_blank">aboutads.info</a> (US) or <a href="https://www.youronlinechoices.com/" rel="noopener" target="_blank">youronlinechoices.com</a> (EU).</p>

<h2>3. How we use information</h2>
<ul>
  <li>To operate, secure and improve the site and its print tool.</li>
  <li>To understand which designs and features are used so that the archive can be improved.</li>
  <li>To display advertising that helps cover hosting and storage costs.</li>
</ul>
<p>We do not sell personal information and we do not build user profiles of our own.</p>

<h2>4. Third-party services</h2>
<p>The site relies on third-party services that may process data under their own policies: Google (Analytics, AdSense, Fonts), Vercel (hosting), Backblaze and Cloudflare (image storage and delivery), and a managed database for counters and requests. The site also links to external services such as Reddit, Discord and Ko-fi, which have their own privacy policies.</p>

<h2>5. Your rights</h2>
<p>Depending on where you live (for example under the GDPR in the European Economic Area and the UK, or the CCPA in California), you may have the right to access, correct or delete personal data, to object to or restrict processing, and to withdraw consent. Because the site has no accounts, most of this is handled by clearing your browser data. For anything else, contact us and we will help.</p>

<h2>6. Children</h2>
<p>The site is not directed at children under 13 and we do not knowingly collect personal information from them.</p>

<h2>7. Changes</h2>
<p>We may update this policy when the site changes. The date at the top shows the latest revision.</p>

<h2>8. Contact</h2>
<p>Questions about this policy: <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>
`,
    related: ['terms/', 'content-removal/', 'contact/'],
  },

  // ------------------------------------------------------------------ TERMS
  {
    path: 'terms/',
    type: 'legal',
    title: 'Terms of Use | The Spine Archive',
    description:
      'Terms of use for The Spine Archive: personal use of the print tool, artist credit, trademarks, acceptable use and limitation of liability.',
    h1: 'Terms of Use',
    body: `
<p class="meta">Last updated: December 18, 2026</p>
<p>By using thespinearchive.com (the "site") you agree to these terms. If you do not agree, please do not use the site.</p>

<h2>1. Personal, non-commercial use</h2>
<p>The site and its print tool are provided free for personal use, such as customising the game cases in your own collection. You may download the PDFs the tool generates for that purpose. Selling prints or the designs themselves, or using them in commercial products, is not permitted, and in most cases the rights to do so belong to the original artists, not to this site.</p>

<h2>2. Artists and credit</h2>
<p>Every design is the work of its creator and was first shared publicly by them. The site shows the artist's Reddit username next to their work. If you reuse or share designs, keep the credit. Artists can ask for changes or removal at any time; see the <a href="/content-removal/">content removal page</a>.</p>

<h2>3. Trademarks and affiliation</h2>
<p>The Spine Archive is an independent fan project. It is not affiliated with, endorsed by or sponsored by Nintendo, Sony, Microsoft or any other game publisher or developer. All game titles, characters, logos and console names are trademarks or copyrights of their respective owners and appear for identification purposes in connection with personal collection customisation.</p>

<h2>4. Acceptable use</h2>
<p>You agree not to:</p>
<ul>
  <li>copy, mirror or redistribute the site's code, interface or database, or build a competing service from it without written permission;</li>
  <li>use automated tools to bulk-download images or PDFs, or to overload the service;</li>
  <li>try to interfere with the security or operation of the site;</li>
  <li>post content on the Bounty Board that is unlawful, abusive or contains personal information.</li>
</ul>

<h2>5. No warranty</h2>
<p>The site is provided "as is" and "as available". Sizes and layouts are provided as a convenience and case dimensions can vary between products, so always check a test print before printing a full batch. We do not guarantee that the site will be uninterrupted or error free.</p>

<h2>6. Limitation of liability</h2>
<p>To the extent permitted by law, The Spine Archive and its operator are not liable for any loss or damage arising from use of the site, including printing costs, wasted paper or ink, or damage to cases or games.</p>

<h2>7. Changes and contact</h2>
<p>We may update these terms; the date above shows the latest revision. Questions: <a href="mailto:${EMAIL}">${EMAIL}</a>. See also the <a href="/privacy/">privacy policy</a>.</p>
`,
    related: ['privacy/', 'content-removal/', 'contact/'],
  },

  // ------------------------------------------------------- CONTENT REMOVAL
  {
    path: 'content-removal/',
    type: 'legal',
    title: 'Content Removal, Credit and DMCA Requests | The Spine Archive',
    description:
      'How artists and rights holders can request removal, correction or credit changes for designs in The Spine Archive, including DMCA notices.',
    h1: 'Content Removal, Credit and DMCA Requests',
    body: `
<p class="meta">Last updated: December 18, 2026</p>
<p>The Spine Archive exists to showcase the work of community artists, so we take credit and removal requests seriously and handle them personally.</p>

<h2>If you are an artist</h2>
<p>You can ask us to:</p>
<ul>
  <li><strong>remove</strong> any of your designs from the archive;</li>
  <li><strong>correct the credit</strong> (for example a changed username or a design attributed to the wrong person);</li>
  <li><strong>replace</strong> a design with a newer or higher-quality version.</li>
</ul>
<p>Send the link to the original Reddit post or the spine ID and tell us what you would like changed. If the request comes from a different account than the original poster, we may ask you to confirm your identity, for example by sending the message from the Reddit account that posted the design.</p>

<h2>If you are a copyright or trademark holder (DMCA)</h2>
<p>If you believe that content on the site infringes your rights, please send a notice to <a href="mailto:${EMAIL}">${EMAIL}</a> that includes:</p>
<ol>
  <li>your name and contact details;</li>
  <li>a description of the work you say is infringed;</li>
  <li>the location of the material on the site (the spine ID, its title or a link);</li>
  <li>a statement that you have a good-faith belief that the use is not authorised by the rights holder, its agent or the law;</li>
  <li>a statement that the information in the notice is accurate and that you are the rights holder or authorised to act for them.</li>
</ol>

<h2>What happens next</h2>
<p>We aim to review requests within a few business days. Material that is the subject of a valid request is removed from the catalogue promptly and we will confirm by reply.</p>

<h2>Contact</h2>
<p>Email: <a href="mailto:${EMAIL}">${EMAIL}</a><br>
Reddit: <a href="${LINKS.redditPM}" rel="noopener" target="_blank">send a private message</a></p>
`,
    related: ['terms/', 'privacy/', 'about/'],
  },

  // ---------------------------------------------------------------- CONTACT
  {
    path: 'contact/',
    type: 'page',
    title: 'Contact The Spine Archive',
    description:
      'Contact The Spine Archive for size problems, bug reports, credit or removal requests, and design requests. Email, Reddit and Discord.',
    h1: 'Contact',
    body: `
<p class="lead">The Spine Archive is a one-person community project. Every message is read; replies can take a few days.</p>

<h2>How to reach us</h2>
<ul>
  <li><strong>Email:</strong> <a href="mailto:${EMAIL}">${EMAIL}</a> for legal, privacy, credit and removal questions, or anything that needs a private answer.</li>
  <li><strong>Reddit:</strong> <a href="${LINKS.redditPM}" rel="noopener" target="_blank">private message</a>, or post in <a href="${LINKS.subSwitch}" rel="noopener" target="_blank">r/SwitchSpines</a> and <a href="${LINKS.subCustom}" rel="noopener" target="_blank">r/CustomGameSpines</a>.</li>
  <li><strong>Discord:</strong> <a href="${LINKS.discord}" rel="noopener" target="_blank">join the community server</a> to ask for spines and talk to artists.</li>
</ul>

<h2>What to write about</h2>
<ul>
  <li><strong>A spine does not fit.</strong> Tell us the console, the game, and the measurements of your case in millimetres. Please read the <a href="/guides/how-to-print-custom-spines/">printing guide</a> first, since most size problems come from a printer scaling setting.</li>
  <li><strong>A broken, low-quality or duplicate image.</strong> Include the game title and, if possible, the spine ID.</li>
  <li><strong>Credit or removal.</strong> See <a href="/content-removal/">content removal and credit</a>.</li>
  <li><strong>A missing game.</strong> Use the Bounty Board in the app, or ask in the community channels above.</li>
  <li><strong>Privacy questions.</strong> See the <a href="/privacy/">privacy policy</a>.</li>
</ul>

<h2>Support the project</h2>
<p>The site is free. If you would like to help cover hosting and storage costs, you can donate through <a href="${LINKS.kofi}" rel="noopener" target="_blank">Ko-fi</a>.</p>
`,
    related: ['about/', 'guides/', 'content-removal/'],
  },
];

module.exports = { SITE, EMAIL, UPDATED, AUTHOR, LINKS, pages };
