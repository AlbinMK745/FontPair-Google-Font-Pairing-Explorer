/* ═══════════════════════════════════════════════════════
   FontPair — js/pairing-engine.js
   Generates FONT_PAIRS from GOOGLE_FONTS_DB algorithmically.
   Produces 1,000+ unique pairings across all moods/styles.
═══════════════════════════════════════════════════════ */
'use strict';

// ── Accent color palette ─────────────────────────────────────────────────
const ACCENT_PALETTE = [
  '#c9a96e','#b8a9c9','#7ba7a0','#e07b54','#5c85d6','#a78bfa','#e8505b',
  '#7fd6c2','#f4a261','#38bdf8','#4ade80','#fb923c','#c084fc','#f43f5e',
  '#22d3ee','#a3e635','#fbbf24','#34d399','#60a5fa','#f97316','#d97706',
  '#94a3b8','#64748b','#86efac','#7dd3fc','#fde047','#f472b6','#e2c084',
  '#d4af37','#9575cd','#6ee7b7','#818cf8','#5eead4','#c4a882','#fb7185',
];

function accentFor(fontName) {
  let h = 0;
  for (let i = 0; i < fontName.length; i++) h = ((h << 5) - h) + fontName.charCodeAt(i);
  return ACCENT_PALETTE[Math.abs(h) % ACCENT_PALETTE.length];
}

// ── Curated body font pools (always readable, widely available) ──────────
const BODY = {
  sansLight:  ['Open Sans','Lato','Roboto','Source Sans Pro','Nunito','Raleway','Inter'],
  sansModern: ['Karla','Work Sans','DM Sans','Jost','Manrope','Cabin','Mulish'],
  sansPlayful:['Nunito','Quicksand','Varela Round','Comfortaa','Dosis'],
  sansTech:   ['Inter','IBM Plex Sans','Space Grotesk','Barlow','Titillium Web'],
  serifBody:  ['Merriweather','Lora','Crimson Text','Bitter','Source Serif 4','EB Garamond'],
  monoBody:   ['Inter','Roboto','Source Sans Pro','Open Sans','DM Sans'],
};

// ── Style map: category pair → style tag ────────────────────────────────
const STYLE_MAP = {
  'serif+sans':       'serif-sans',
  'serif+serif':      'serif-serif',
  'sans-serif+sans-serif': 'sans-sans',
  'display+sans':     'display-sans',
  'handwriting+sans': 'display-sans',
  'monospace+sans':   'mono',
  'monospace+mono':   'mono',
};

function styleFor(headCat, bodyCat) {
  const key = `${headCat}+${bodyCat === 'sans-serif' ? 'sans' : bodyCat}`;
  return STYLE_MAP[key] || STYLE_MAP[`${headCat}+sans`] || 'sans-sans';
}

// ── Tag generator ────────────────────────────────────────────────────────
const MOOD_TAGS = {
  elegant:   [['Classic','Refined'],['Luxury','Display'],['Literary','Academic']],
  editorial: [['Magazine','Culture'],['Print','Layout'],['Feature','Story']],
  modern:    [['SaaS','App'],['Dashboard','UI'],['Tech','Startup']],
  minimal:   [['Clean','Swiss'],['Geometric','Pure'],['Minimal','Simple']],
  bold:      [['Poster','Impact'],['Sports','Strong'],['Headline','Power']],
  playful:   [['Fun','Casual'],['Kids','Game'],['Friendly','Creative']],
  warm:      [['Blog','Story'],['Artisan','Cozy'],['Slab','Classic']],
  tech:      [['Developer','Code'],['Engineering','System'],['Tool','CLI']],
};
function tagsFor(font) {
  const m = font.m[0] || 'modern';
  const pool = MOOD_TAGS[m] || [['Clean','Modern']];
  const idx = Math.abs(font.n.charCodeAt(0) + font.n.length) % pool.length;
  return pool[idx];
}

// ── Main pairing generator ────────────────────────────────────────────────
function generatePairings() {
  const pairs = [];
  let id = 1;

  const byCategory = {};
  GOOGLE_FONTS_DB.forEach(f => {
    (byCategory[f.c] = byCategory[f.c] || []).push(f);
  });

  const serifs      = byCategory['serif']       || [];
  const sanses      = byCategory['sans-serif']  || [];
  const displays    = byCategory['display']     || [];
  const handwriting = byCategory['handwriting'] || [];
  const monos       = byCategory['monospace']   || [];

  function push(headFont, bodyName, headCat, styleCat) {
    if (headFont.n === bodyName) return; // skip self-same pairing
    const bodyFont = GOOGLE_FONTS_DB.find(f => f.n === bodyName);
    const bodyCat  = bodyFont ? bodyFont.c : 'sans-serif';
    pairs.push({
      id: id++,
      heading:    headFont.n,
      body:       bodyName,
      mood:       headFont.m,
      style:      styleFor(headCat, bodyCat),
      accent:     accentFor(headFont.n),
      popularity: headFont.p,
      tags:       tagsFor(headFont),
    });
  }

  // 1. Serif → 4 sans body fonts (spread across pools)
  serifs.forEach((f, i) => {
    push(f, BODY.sansLight[i % BODY.sansLight.length],   'serif', 'sans-serif');
    push(f, BODY.sansModern[i % BODY.sansModern.length], 'serif', 'sans-serif');
    push(f, BODY.sansLight[(i + 2) % BODY.sansLight.length], 'serif', 'sans-serif');
  });

  // 2. Serif → serif body (book/long-form pairings)
  serifs.forEach((f, i) => {
    push(f, BODY.serifBody[i % BODY.serifBody.length], 'serif', 'serif');
  });

  // 3. Sans-serif → itself (single-family uniformity)
  sanses.forEach(f => {
    push(f, f.n, 'sans-serif', 'sans-serif');
  });

  // 4. Sans-serif → complementary sans
  sanses.forEach((f, i) => {
    const bodies = [...BODY.sansLight, ...BODY.sansModern];
    push(f, bodies[i % bodies.length], 'sans-serif', 'sans-serif');
  });

  // 5. Display → warm sans body
  displays.forEach((f, i) => {
    push(f, BODY.sansLight[i % BODY.sansLight.length],   'display', 'sans-serif');
    push(f, BODY.sansModern[i % BODY.sansModern.length], 'display', 'sans-serif');
  });

  // 6. Handwriting → clean sans body
  handwriting.forEach((f, i) => {
    push(f, BODY.sansLight[i % BODY.sansLight.length],   'handwriting', 'sans-serif');
    push(f, BODY.sansModern[i % BODY.sansModern.length], 'handwriting', 'sans-serif');
  });

  // 7. Monospace → sans or mono body
  monos.forEach((f, i) => {
    push(f, BODY.monoBody[i % BODY.monoBody.length], 'monospace', 'sans-serif');
    push(f, monos[(i + 1) % monos.length].n,         'monospace', 'monospace');
  });

  // 8. Cross-category special combos (serif heading + modern sans)
  const specialBodySans = ['Karla','Jost','Work Sans','Outfit','Bricolage Grotesque','Plus Jakarta Sans','Space Grotesk'];
  serifs.slice(0, 30).forEach((f, i) => {
    push(f, specialBodySans[i % specialBodySans.length], 'serif', 'sans-serif');
  });

  // 9. Display heading + playful sans body
  displays.slice(0, 30).forEach((f, i) => {
    push(f, BODY.sansPlayful[i % BODY.sansPlayful.length], 'display', 'sans-serif');
  });

  // 10. Monospace heading + tech sans body
  monos.forEach((f, i) => {
    push(f, BODY.sansTech[i % BODY.sansTech.length], 'monospace', 'sans-serif');
  });

  return pairs;
}

// Generate and expose globally
const FONT_PAIRS = generatePairings();
