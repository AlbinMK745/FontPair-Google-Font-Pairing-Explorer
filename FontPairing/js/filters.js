/* ═══════════════════════════════════════════════════════
   FontPair — js/filters.js
   Filtering, searching, and sorting logic.
═══════════════════════════════════════════════════════ */
'use strict';

function getFilteredPairs() {
  let pairs = [...FONT_PAIRS];

  if (state.showFavsOnly) {
    pairs = pairs.filter(p => state.favourites.has(p.id));
  }
  if (state.mood !== 'all') {
    pairs = pairs.filter(p => p.mood.includes(state.mood));
  }
  if (state.style !== 'all') {
    pairs = pairs.filter(p => p.style === state.style);
  }
  if (state.search) {
    const q = state.search.toLowerCase();
    pairs = pairs.filter(p =>
      p.heading.toLowerCase().includes(q) ||
      p.body.toLowerCase().includes(q) ||
      (p.tags || []).some(t => t.toLowerCase().includes(q))
    );
  }

  if (state.sort === 'popular') {
    pairs.sort((a, b) => {
      const scoreA = PersistenceModule.getRating(a.id) + (a.popularity || 0) / 1000;
      const scoreB = PersistenceModule.getRating(b.id) + (b.popularity || 0) / 1000;
      return scoreB - scoreA;
    });
  } else if (state.sort === 'az') {
    pairs.sort((a, b) => a.heading.localeCompare(b.heading));
  } else if (state.sort === 'newest') {
    pairs.sort((a, b) => b.id - a.id);
  }
  // 'featured' = default insertion order

  return pairs;
}

function resetFilters() {
  state.mood = 'all';
  state.style = 'all';
  state.search = '';
  state.showFavsOnly = false;
  state.sort = 'featured';

  const searchInput = document.getElementById('searchInput');
  if (searchInput) searchInput.value = '';
  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) sortSelect.value = 'featured';

  document.querySelectorAll('.chip[data-filter="mood"]').forEach((b, i)  => b.classList.toggle('active', i === 0));
  document.querySelectorAll('.chip[data-filter="style"]').forEach((b, i) => b.classList.toggle('active', i === 0));

  const favBtn = document.getElementById('btnFavourites');
  if (favBtn) favBtn.classList.remove('active');
}
