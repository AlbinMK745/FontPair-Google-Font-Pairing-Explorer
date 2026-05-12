/* ═══════════════════════════════════════════════════════
   FontPair — js/state.js
   Centralised application state object.
═══════════════════════════════════════════════════════ */
'use strict';

const state = {
  mood:         'all',
  style:        'all',
  search:       '',
  sort:         'featured', // 'featured', 'newest', 'popular', 'alphabetical'
  previewText:  'The quick brown fox jumps over the lazy dog',
  sizeClass:    'md',
  showLayout:   false,
  showFavsOnly: false,
  currentPairId: null,
  isDark:       true,
  
  // New State
  viewMode:     'grid', // 'grid' or 'list'
  bgColor:      'transparent',
  lhValue:      1.65,
  lsValue:      0,
  
  favourites:   new Set(JSON.parse(localStorage.getItem('fp-favs') || '[]')),
  ratings:      JSON.parse(localStorage.getItem('fp-ratings') || '{}'), // { pairId: score }
  collections:  JSON.parse(localStorage.getItem('fp-collections') || '{"My Favorites": []}'), // { name: [ids] }
};

function saveFavourites() {
  localStorage.setItem('fp-favs', JSON.stringify([...state.favourites]));
}

function saveRatings() {
  localStorage.setItem('fp-ratings', JSON.stringify(state.ratings));
}

function saveCollections() {
  localStorage.setItem('fp-collections', JSON.stringify(state.collections));
}

