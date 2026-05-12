/* ═══════════════════════════════════════════════════════
   FontPair — js/utils.js
   Shared utility functions: font loading, colors, toast,
   preview text, size controls, CSS generation.
═══════════════════════════════════════════════════════ */
'use strict';

// ── Font Loading ──────────────────────────────────────────────────────────
const loadedFonts = new Set();

function loadFont(family) {
  if (!family || loadedFonts.has(family)) return;
  loadedFonts.add(family);
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:ital,wght@0,300;0,400;0,600;0,700;0,800;1,400&display=swap`;
  document.head.appendChild(link);
}

function loadPairFonts(pair) {
  loadFont(pair.heading);
  if (pair.body !== pair.heading) loadFont(pair.body);
}

// ── Color Utilities ───────────────────────────────────────────────────────
function shiftColor(hex) {
  try {
    const r = parseInt(hex.slice(1,3), 16);
    const g = parseInt(hex.slice(3,5), 16);
    const b = parseInt(hex.slice(5,7), 16);
    return '#' + [
      Math.min(255, r + 40),
      Math.min(255, g + 20),
      Math.max(0,   b - 30),
    ].map(v => v.toString(16).padStart(2,'0')).join('');
  } catch { return hex; }
}

// ── Toast Notification ────────────────────────────────────────────────────
let _toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => t.classList.remove('show'), 2500);
}

// ── Preview Text ──────────────────────────────────────────────────────────
function applyPreviewText(previewText) {
  const short = previewText.split(' ').slice(0, 5).join(' ');
  document.querySelectorAll('[data-role="heading"]').forEach(el => el.textContent = short);
  document.querySelectorAll('[data-role="body"]').forEach(el => el.textContent = previewText);
}

// ── Font Size Controls ────────────────────────────────────────────────────
const SIZE_MAP = {
  sm: { h: '26px', b: '13px' },
  md: { h: '34px', b: '15px' },
  lg: { h: '44px', b: '18px' },
  xl: { h: '58px', b: '22px' },
};

function applySize(sizeClass) {
  const s = SIZE_MAP[sizeClass] || SIZE_MAP.md;
  document.querySelectorAll('.card-heading').forEach(el => el.style.fontSize = s.h);
  document.querySelectorAll('.card-body-text').forEach(el => el.style.fontSize = s.b);
}

// ── Layout Toggle ─────────────────────────────────────────────────────────
function applyLayout(showLayout) {
  document.querySelectorAll('.pair-card').forEach(card =>
    card.classList.toggle('layout-mode', showLayout)
  );
}

// ── Modal Sizes ───────────────────────────────────────────────────────────
function applyModalSizes(h, b) {
  const h1 = document.getElementById('mpH1');
  const h2 = document.getElementById('mpH2');
  const body = document.getElementById('mpBody');
  if (h1) h1.style.fontSize = h + 'px';
  if (h2) h2.style.fontSize = Math.round(h * 0.55) + 'px';
  if (body) body.style.fontSize = b + 'px';
  const hv = document.getElementById('modalHSizeVal');
  const bv = document.getElementById('modalBSizeVal');
  if (hv) hv.textContent = h + 'px';
  if (bv) bv.textContent = b + 'px';
}

// ── CSS Generation ────────────────────────────────────────────────────────
function buildCSS(pair) {
  const gUrl = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(pair.heading)}:wght@400;700&family=${encodeURIComponent(pair.body)}:wght@400;600&display=swap`;
  return `/* Google Fonts import */
@import url('${gUrl}');

/* Heading */
h1, h2, h3 {
  font-family: '${pair.heading}', serif;
  font-weight: 700;
  letter-spacing: -0.02em;
}

/* Body text */
body, p {
  font-family: '${pair.body}', sans-serif;
  font-weight: 400;
  line-height: 1.6;
}`;
}

function updateCSSPanel(pair) {
  const el = document.getElementById('cssCode');
  if (el) el.textContent = buildCSS(pair);
}

function copyCSS(pair) {
  if (!pair) return;
  navigator.clipboard.writeText(buildCSS(pair))
    .then(() => showToast('CSS copied to clipboard! 📋'));
}
