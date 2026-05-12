/* ═══════════════════════════════════════════════════════
   FontPair — js/renderer.js
   Card and modal rendering, favourites management.
═══════════════════════════════════════════════════════ */
'use strict';

// ── Helpers ──────────────────────────────────────────────────
function highlightText(text, term) {
  if (!term) return text;
  const regex = new RegExp(`(${term})`, 'gi');
  return text.replace(regex, '<span class="highlight">$1</span>');
}

function shiftColor(hex, amt = 20) {
  const usePound = hex.startsWith('#');
  let color = usePound ? hex.slice(1) : hex;
  let num = parseInt(color, 16);
  let r = (num >> 16) + amt;
  let g = ((num >> 8) & 0x00FF) + amt;
  let b = (num & 0x0000FF) + amt;
  r = Math.min(255, Math.max(0, r));
  g = Math.min(255, Math.max(0, g));
  b = Math.min(255, Math.max(0, b));
  return (usePound ? '#' : '') + (g | (b << 8) | (r << 16)).toString(16).padStart(6, '0');
}

// ── Card HTML builder ─────────────────────────────────────────────────────
function buildCardHTML(p, searchTerm = '') {
  const isFav  = state.favourites.has(p.id);
  const rating = PersistenceModule.getRating(p.id);
  const tags   = (p.tags || []).map(t =>
    `<span class="card-tag" style="background:${p.accent}22;color:${p.accent};">${highlightText(t, searchTerm)}</span>`
  ).join('');
  
  const short  = state.previewText.split(' ').slice(0, 5).join(' ');
  const filled = isFav ? 'fill="currentColor"' : '';
  const star   = rating > 0 ? `<span class="card-rating">🔥 ${rating}</span>` : '';

  return `
  <div class="pair-card" data-id="${p.id}" style="opacity: 0; transform: translateY(20px)">
    <div class="card-accent-bar" style="background:linear-gradient(to right,${p.accent},${shiftColor(p.accent)})"></div>
    <div class="card-main">
      <h2 class="card-heading" style="font-family:'${p.heading}',serif;" data-role="heading">${highlightText(short, searchTerm)}</h2>
      <p class="card-body-text" style="font-family:'${p.body}',sans-serif;" data-role="body">${highlightText(state.previewText, searchTerm)}</p>
    </div>
    <div class="card-tags">${tags}</div>
    <div class="card-footer">
      <div class="card-font-names">
        <div class="card-pair-label">
          <span class="card-pair-dot" style="background:${p.accent}"></span>
          <span class="card-pair-name">${highlightText(p.heading, searchTerm)}</span>
        </div>
        <div class="card-pair-label">
          <span class="card-pair-dot" style="background:${shiftColor(p.accent)}"></span>
          <span class="card-pair-name">${highlightText(p.body, searchTerm)}</span>
        </div>
      </div>
      <div class="card-actions">
        ${star}
        <button class="card-btn btn-fav-card ${isFav ? 'fav-active' : ''}" data-id="${p.id}" title="Favourite">
          <svg viewBox="0 0 24 24" fill="none"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" ${filled}></path></svg>
        </button>
        <button class="card-btn btn-copy-card" data-id="${p.id}" title="Copy CSS">
          <svg viewBox="0 0 24 24" fill="none"><rect x="9" y="9" width="13" height="13" rx="2" stroke="currentColor" stroke-width="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        </button>
      </div>
    </div>
  </div>`;
}

// ── Render Trending ───────────────────────────────────────────────────────
function renderTrending() {
  const track = document.getElementById('trendingTrack');
  if (!track) return;

  const trending = [...FONT_PAIRS]
    .sort((a, b) => PersistenceModule.getRating(b.id) - PersistenceModule.getRating(a.id))
    .slice(0, 8);

  track.innerHTML = trending.map((p, i) => `
    <div class="trend-card stagger-${i+1}" onclick="openModal(${p.id})">
      <div class="trend-tag">NEW</div>
      <div class="trend-preview" style="font-family:'${p.heading}',serif">Aa</div>
      <div class="trend-names">
        <strong>${p.heading}</strong><br>
        <span>${p.body}</span>
      </div>
    </div>
  `).join('');
  
  trending.forEach(p => loadFont(p.heading));
}

// ── Render all visible cards ──────────────────────────────────────────────
function renderCards(pairsArg, searchTerm = '') {
  const grid  = document.getElementById('pairsGrid');
  const empty = document.getElementById('emptyState');
  const pairs = pairsArg || getFilteredPairs();

  document.getElementById('visibleCount').textContent = pairs.length;

  if (pairs.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');

  grid.className = `pairs-grid ${state.viewMode === 'list' ? 'list-view' : ''}`;
  pairs.forEach(p => loadPairFonts(p));

  grid.innerHTML = pairs.map(p => buildCardHTML(p, searchTerm)).join('');

  // Entrance animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  grid.querySelectorAll('.pair-card').forEach(card => {
    observer.observe(card);
    const id = parseInt(card.dataset.id);
    card.addEventListener('click', e => {
      if (e.target.closest('.card-btn')) return;
      openModal(id);
    });
  });

  grid.querySelectorAll('.btn-fav-card').forEach(btn => {
    btn.addEventListener('click', e => { e.stopPropagation(); toggleFav(parseInt(btn.dataset.id)); });
  });
  grid.querySelectorAll('.btn-copy-card').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const pair = FONT_PAIRS.find(p => p.id === parseInt(btn.dataset.id));
      copyCSS(pair);
    });
  });

  applyPreviewText(state.previewText);
}

// ── Modal ─────────────────────────────────────────────────────────────────
function openModal(id) {
  const pair = FONT_PAIRS.find(p => p.id === id);
  if (!pair) return;
  state.currentPairId = id;
  loadPairFonts(pair);
  RecentlyViewed.addId(id);

  // Reset Tabs
  document.querySelectorAll('.modal-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.modal-tab-content').forEach(c => c.classList.remove('active'));
  document.querySelector('[data-tab="preview"]').classList.add('active');
  document.getElementById('tabPreview').classList.add('active');

  // Fill Header
  document.getElementById('modalHeadingName').textContent = pair.heading;
  document.getElementById('modalHeadingName').style.fontFamily = `'${pair.heading}', serif`;
  document.getElementById('modalBodyName').textContent = pair.body;
  document.getElementById('modalBodyName').style.fontFamily = `'${pair.body}', sans-serif`;
  document.getElementById('modalTags').innerHTML = (pair.tags || []).map(t =>
    `<span class="card-tag" style="background:${pair.accent}22;color:${pair.accent};">${t}</span>`
  ).join('');

  // Apply Styles to Preview
  const article = document.getElementById('modalArticle');
  document.getElementById('mpH1').style.fontFamily = `'${pair.heading}', serif`;
  document.getElementById('mpH2').style.fontFamily = `'${pair.heading}', serif`;
  document.getElementById('mpBody').style.fontFamily = `'${pair.body}', sans-serif`;
  
  // Set default controls
  state.lhValue = 1.65; state.lsValue = 0;
  document.getElementById('modalHSize').value = 52;
  document.getElementById('modalBSize').value = 16;
  document.getElementById('modalLH').value = 1.65;
  document.getElementById('modalLS').value = 0;
  updateTypography();

  // Phase 3 Tools
  SimilarModule.renderSimilar('similarGrid', id);
  VariableFonts.renderControls('varControlsContainer', pair.heading, 'Heading');
  TypeScaleModule.render('typeScaleContainer', pair);
  
  // Refresh layouts and a11y if active
  const activeTab = document.querySelector('.modal-tab.active')?.dataset.tab;
  if (activeTab === 'layouts') LayoutExplorer.renderPreview('modalPreview');
  if (activeTab === 'a11y') A11yChecker.updateA11yReport(pair, document.querySelector('.bg-swatch.active')?.dataset.color || 'transparent');

  updateFavModalBtn(id);
  document.getElementById('upvoteCount').textContent = PersistenceModule.getRating(id);
  document.getElementById('btnGFonts').href = `https://fonts.google.com/share?selection.family=${encodeURIComponent(pair.heading)}|${encodeURIComponent(pair.body)}`;

  document.getElementById('modalOverlay').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function updateTypography() {
  const hSize = document.getElementById('modalHSize').value;
  const bSize = document.getElementById('modalBSize').value;
  const lh    = document.getElementById('modalLH').value;
  const ls    = document.getElementById('modalLS').value;

  document.getElementById('modalHSizeVal').textContent = hSize + 'px';
  document.getElementById('modalBSizeVal').textContent = bSize + 'px';
  document.getElementById('modalLHVal').textContent = lh;
  document.getElementById('modalLSVal').textContent = ls + 'px';

  const h1 = document.getElementById('mpH1');
  const h2 = document.getElementById('mpH2');
  const body = document.getElementById('mpBody');

  if (h1) h1.style.fontSize = hSize + 'px';
  if (h2) h2.style.fontSize = (hSize * 0.7) + 'px';
  if (body) {
    body.style.fontSize = bSize + 'px';
    body.style.lineHeight = lh;
    body.style.letterSpacing = ls + 'px';
  }
}

function closeModal() {
  document.getElementById('modalOverlay').classList.add('hidden');
  document.body.style.overflow = '';
  state.currentPairId = null;
}

function toggleFav(id) {
  if (state.favourites.has(id)) {
    state.favourites.delete(id);
    showToast('Removed from favourites');
  } else {
    state.favourites.add(id);
    showToast('❤️ Added to favourites!');
  }
  saveFavourites();
  updateFavBadge();
  renderCards();
  if (state.currentPairId !== null) updateFavModalBtn(state.currentPairId);
}

function updateFavBadge() {
  const count = state.favourites.size;
  const badge = document.getElementById('favCount');
  if (badge) {
    badge.textContent = count;
    badge.classList.toggle('hidden', count === 0);
  }
}

function updateFavModalBtn(id) {
  const btn = document.getElementById('btnFavModal');
  if (!btn) return;
  const isFav = state.favourites.has(id);
  btn.classList.toggle('fav-active', isFav);
  btn.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" ${isFav ? 'fill="currentColor"' : ''}></path></svg>
    ${isFav ? 'Saved!' : 'Save to Favourites'}
  `;
}

// ── Global Exports ─────────────────────────────────────────────────────────
window.openModal = openModal;
window.closeModal = closeModal;
window.toggleFav = toggleFav;
window.renderCards = renderCards;
window.renderTrending = renderTrending;
window.renderCards = renderCards;
