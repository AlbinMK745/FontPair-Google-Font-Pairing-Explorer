/* ═══════════════════════════════════════════════════════
   FontPair — js/font-detect.js
   Upload an image → guided Q&A → matched fonts from DB.
═══════════════════════════════════════════════════════ */
'use strict';

const FontDetect = {
  answers: { category: null, weight: null, style: null },

  // ── Open / Close ───────────────────────────────────────────────────────
  open() {
    document.getElementById('fontDetectOverlay').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  },

  close() {
    document.getElementById('fontDetectOverlay').classList.add('hidden');
    document.body.style.overflow = '';
    this.reset();
  },

  reset() {
    this.answers = { category: null, weight: null, style: null };
    const preview  = document.getElementById('detectPreview');
    const zone     = document.getElementById('detectUploadZone');
    const fileInput = document.getElementById('detectFileInput');
    const questions = document.getElementById('detectQuestions');
    const results  = document.getElementById('detectResults');
    if (preview)   preview.innerHTML = '';
    if (zone)      zone.classList.remove('has-image');
    if (fileInput) fileInput.value = '';
    if (questions) questions.classList.add('hidden');
    if (results)   { results.classList.add('hidden'); results.innerHTML = ''; }
    document.querySelectorAll('[data-detect]').forEach(b => b.classList.remove('active'));
  },

  // ── Image loading & canvas analysis ───────────────────────────────────
  loadFile(file) {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = e => {
      const src = e.target.result;
      const preview = document.getElementById('detectPreview');
      const zone    = document.getElementById('detectUploadZone');
      if (preview) preview.innerHTML = `<img src="${src}" alt="Font sample">`;
      if (zone)    zone.classList.add('has-image');
      this.analyzeCanvas(src);
      const questions = document.getElementById('detectQuestions');
      if (questions) questions.classList.remove('hidden');
    };
    reader.readAsDataURL(file);
  },

  analyzeCanvas(src) {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width  = Math.min(img.width,  300);
      canvas.height = Math.min(img.height, 150);
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

      // Average darkness → suggest weight
      let dark = 0;
      for (let i = 0; i < data.length; i += 4) {
        dark += (255 - (data[i] + data[i + 1] + data[i + 2]) / 3);
      }
      dark /= (data.length / 4);
      const suggestedWeight = dark > 120 ? 'bold' : dark > 60 ? 'regular' : 'light';
      this.setAnswer('weight', suggestedWeight, true); // silent = don't re-run find yet
    };
    img.src = src;
  },

  // ── Q&A answers ────────────────────────────────────────────────────────
  setAnswer(type, value, silent = false) {
    this.answers[type] = this.answers[type] === value ? null : value; // toggle
    if (!silent) this.answers[type] = value; // direct set when from canvas

    document.querySelectorAll(`[data-detect="${type}"]`).forEach(btn =>
      btn.classList.toggle('active', btn.dataset.value === this.answers[type])
    );
    if (!silent) this.findMatches();
  },

  // ── Font matching engine ───────────────────────────────────────────────
  findMatches() {
    const catMap = { serif:'serif', sans:'sans-serif', script:'handwriting', mono:'monospace', display:'display' };
    let results = [...GOOGLE_FONTS_DB];

    if (this.answers.category) {
      results = results.filter(f => f.c === catMap[this.answers.category]);
    }
    if (this.answers.weight === 'bold') {
      results = results.filter(f => f.m.includes('bold') || f.p >= 80);
    } else if (this.answers.weight === 'light') {
      results = results.filter(f => f.m.includes('minimal') || f.m.includes('elegant'));
    }
    if (this.answers.style === 'geometric') {
      results = results.filter(f => f.m.includes('modern') || f.m.includes('minimal'));
    } else if (this.answers.style === 'humanist') {
      results = results.filter(f => f.m.includes('warm'));
    } else if (this.answers.style === 'decorative') {
      results = results.filter(f => f.m.includes('editorial') || f.m.includes('playful'));
    }

    results = results.sort((a, b) => b.p - a.p).slice(0, 16);
    this.renderResults(results);
  },

  // ── Render matched fonts ───────────────────────────────────────────────
  renderResults(fonts) {
    const el = document.getElementById('detectResults');
    if (!el) return;
    el.classList.remove('hidden');

    if (fonts.length === 0) {
      el.innerHTML = `<p class="detect-empty">No matches found — try different options.</p>`;
      return;
    }

    fonts.forEach(f => loadFont(f.n));

    el.innerHTML = `
      <div class="detect-results-header">
        <span class="detect-results-title">Matched Fonts <span class="detect-count">${fonts.length}</span></span>
        <span class="detect-results-hint">Click any font to explore it</span>
      </div>
      <div class="detect-font-grid">
        ${fonts.map(f => `
          <button class="detect-font-item" data-font="${f.n}">
            <span class="detect-font-preview" style="font-family:'${f.n}',serif;">Aa</span>
            <span class="detect-font-name">${f.n}</span>
            <span class="detect-font-cat">${f.c}</span>
          </button>`).join('')}
      </div>`;

    el.querySelectorAll('.detect-font-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const fontName = btn.dataset.font;
        state.search = fontName;
        const si = document.getElementById('searchInput');
        if (si) si.value = fontName;
        renderCards();
        this.close();
        showToast(`🔍 Showing pairings for "${fontName}"`);
      });
    });
  },

  // ── Init ───────────────────────────────────────────────────────────────
  init() {
    // Drop zone
    const zone  = document.getElementById('detectUploadZone');
    const input = document.getElementById('detectFileInput');
    if (zone) {
      zone.addEventListener('click', () => input && input.click());
      zone.addEventListener('dragover',  e => { e.preventDefault(); zone.classList.add('drag-over'); });
      zone.addEventListener('dragleave', ()  => zone.classList.remove('drag-over'));
      zone.addEventListener('drop', e => {
        e.preventDefault();
        zone.classList.remove('drag-over');
        this.loadFile(e.dataTransfer.files[0]);
      });
    }
    if (input) {
      input.addEventListener('change', e => this.loadFile(e.target.files[0]));
    }

    // Q&A buttons
    document.querySelectorAll('[data-detect]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.setAnswer(btn.dataset.detect, btn.dataset.value);
      });
    });

    // Close
    const closeBtn = document.getElementById('fontDetectClose');
    if (closeBtn) closeBtn.addEventListener('click', () => this.close());
    const overlay = document.getElementById('fontDetectOverlay');
    if (overlay) overlay.addEventListener('click', e => { if (e.target === overlay) this.close(); });

    // Open button
    const openBtn = document.getElementById('btnFontDetect');
    if (openBtn) openBtn.addEventListener('click', () => this.open());
  },
};
