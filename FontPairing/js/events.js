/* ═══════════════════════════════════════════════════════
   FontPair — js/events.js
   All DOM event listeners and app initialisation.
═══════════════════════════════════════════════════════ */
'use strict';

function initEvents() {

  // ── Mood filter chips ───────────────────────────────────────────────────
  document.querySelectorAll('.chip[data-filter="mood"]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.chip[data-filter="mood"]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.mood = btn.dataset.value;
      renderCards();
    });
  });

  // ── Style filter chips ──────────────────────────────────────────────────
  document.querySelectorAll('.chip[data-filter="style"]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.chip[data-filter="style"]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.style = btn.dataset.value;
      renderCards();
    });
  });

  // ── Sort select ─────────────────────────────────────────────────────────
  document.getElementById('sortSelect').addEventListener('change', e => {
    state.sort = e.target.value;
    renderCards();
  });

  // ── Search ──────────────────────────────────────────────────────────────
  const searchInput = document.getElementById('searchInput');
  let searchTimer;
  searchInput.addEventListener('input', e => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.search = e.target.value.trim();
      renderCards();
    }, 200);
  });

  // ── Random Pair ─────────────────────────────────────────────────────────
  document.getElementById('btnRandom').addEventListener('click', () => {
    const randomIdx = Math.floor(Math.random() * FONT_PAIRS.length);
    openModal(FONT_PAIRS[randomIdx].id);
  });

  // ── View Toggle ─────────────────────────────────────────────────────────
  document.getElementById('btnGridView').addEventListener('click', () => {
    state.viewMode = 'grid';
    document.getElementById('btnGridView').classList.add('active');
    document.getElementById('btnListView').classList.remove('active');
    renderCards();
  });
  document.getElementById('btnListView').addEventListener('click', () => {
    state.viewMode = 'list';
    document.getElementById('btnListView').classList.add('active');
    document.getElementById('btnGridView').classList.remove('active');
    renderCards();
  });

  // ── Trending Nav ────────────────────────────────────────────────────────
  const trendTrack = document.getElementById('trendingTrack');
  document.getElementById('trendNext').addEventListener('click', () => {
    trendTrack.scrollBy({ left: 300, behavior: 'smooth' });
  });
  document.getElementById('trendPrev').addEventListener('click', () => {
    trendTrack.scrollBy({ left: -300, behavior: 'smooth' });
  });

  // ── Ctrl+K shortcut ─────────────────────────────────────────────────────
  window.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
    }
    if (e.key === 'Escape') closeModal();
  });

  // ── Preview text ─────────────────────────────────────────────────────────
  document.getElementById('previewText').addEventListener('input', e => {
    state.previewText = e.target.value || 'The quick brown fox jumps over the lazy dog';
    applyPreviewText(state.previewText);
  });

  // ── Favourites filter ─────────────────────────────────────────────────────
  document.getElementById('btnFavourites').addEventListener('click', () => {
    state.showFavsOnly = !state.showFavsOnly;
    const btn = document.getElementById('btnFavourites');
    btn.classList.toggle('active', state.showFavsOnly);
    renderCards();
  });

  // ── Theme toggle ──────────────────────────────────────────────────────────
  document.getElementById('btnTheme').addEventListener('click', () => {
    state.isDark = !state.isDark;
    document.documentElement.setAttribute('data-theme', state.isDark ? 'dark' : 'light');
    document.getElementById('iconDark').classList.toggle('hidden',  !state.isDark);
    document.getElementById('iconLight').classList.toggle('hidden', state.isDark);
  });

  // ── Modal Tabs ────────────────────────────────────────────────────────────
  document.querySelectorAll('.modal-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      document.querySelectorAll('.modal-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.modal-tab-content').forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('tab' + target.charAt(0).toUpperCase() + target.slice(1)).classList.add('active');

      // Variable fonts refresh on Preview tab
      if (target === 'preview') {
        const pair = FONT_PAIRS.find(p => p.id === state.currentPairId);
        VariableFonts.renderControls('varControlsContainer', pair.heading, 'Heading');
      }
    });
  });

  // ── Typography Sliders ────────────────────────────────────────────────────
  ['modalHSize', 'modalBSize', 'modalLH', 'modalLS'].forEach(id => {
    document.getElementById(id).addEventListener('input', updateTypography);
  });

  // ── Background Swatches ───────────────────────────────────────────────────
  document.querySelectorAll('.bg-swatch').forEach(swatch => {
    swatch.addEventListener('click', () => {
      document.querySelectorAll('.bg-swatch').forEach(s => s.classList.remove('active'));
      swatch.classList.add('active');
      document.getElementById('modalPreview').style.background = swatch.dataset.color;
    });
  });

  // ── Upvoting ──────────────────────────────────────────────────────────────
  document.getElementById('btnUpvote').addEventListener('click', () => {
    if (state.currentPairId) {
      PersistenceModule.upvote(state.currentPairId);
      document.getElementById('upvoteCount').textContent = PersistenceModule.getRating(state.currentPairId);
      showToast('Vote recorded! 🔥');
    }
  });

  // ── Modal Utils ───────────────────────────────────────────────────────────
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('modalOverlay').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal();
  });
  document.getElementById('btnFavModal').addEventListener('click', () => {
    if (state.currentPairId !== null) toggleFav(state.currentPairId);
  });
  document.getElementById('btnShareURL').addEventListener('click', () => {
    if (state.currentPairId) ExportModule.shareURL(state.currentPairId);
  });
  document.getElementById('btnShareTwitter').addEventListener('click', () => {
    if (state.currentPairId) {
      const pair = FONT_PAIRS.find(p => p.id === state.currentPairId);
      ExportModule.shareTwitter(pair);
    }
  });

  // ── Clear / Reset ─────────────────────────────────────────────────────────
  document.getElementById('btnClear').addEventListener('click',  () => { resetFilters(); renderCards(); });
  document.getElementById('btnReset').addEventListener('click',  () => { resetFilters(); renderCards(); });
}

// ── Main init ─────────────────────────────────────────────────────────────
function init() {
  updateFavBadge();
  initEvents();
  RecentlyViewed.init();
  FontDetect.init();
  renderTrending();
  renderCards();
  console.log(`FontPair ready — ${FONT_PAIRS.length.toLocaleString()} pairs from ${GOOGLE_FONTS_DB.length} typefaces.`);
}

