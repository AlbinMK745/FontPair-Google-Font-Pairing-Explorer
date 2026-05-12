/* ═══════════════════════════════════════════════════════
   FontPair — js/persistence.js
   Handles ratings, votes, and custom collections.
═══════════════════════════════════════════════════════ */
'use strict';

const PersistenceModule = {
  
  // ── Ratings / Votes ───────────────────────────────────────────
  
  /**
   * Upvotes a pair ID
   */
  upvote(pairId) {
    if (!state.ratings[pairId]) state.ratings[pairId] = 0;
    state.ratings[pairId]++;
    saveRatings();
    if (window.renderCards) renderCards(); // update UI if grid visible
  },

  /**
   * Downvotes a pair ID
   */
  downvote(pairId) {
    if (!state.ratings[pairId]) state.ratings[pairId] = 0;
    state.ratings[pairId]--;
    saveRatings();
    if (window.renderCards) renderCards();
  },

  getRating(pairId) {
    return state.ratings[pairId] || 0;
  },

  // ── Collections ───────────────────────────────────────────────

  /**
   * Creates a new custom collection
   */
  createCollection(name) {
    if (state.collections[name]) return false;
    state.collections[name] = [];
    saveCollections();
    return true;
  },

  /**
   * Adds a pair to a named collection
   */
  addToCollection(collectionName, pairId) {
    if (!state.collections[collectionName]) return false;
    if (state.collections[collectionName].includes(pairId)) return true;
    state.collections[collectionName].push(pairId);
    saveCollections();
    return true;
  },

  /**
   * Removes a pair from a named collection
   */
  removeFromCollection(collectionName, pairId) {
    if (!state.collections[collectionName]) return false;
    state.collections[collectionName] = state.collections[collectionName].filter(id => id !== pairId);
    saveCollections();
    return true;
  },

  /**
   * Deletes an entire collection
   */
  deleteCollection(name) {
    if (name === 'My Favorites') return false; // protected
    delete state.collections[name];
    saveCollections();
    return true;
  },

  getCollectionsForPair(pairId) {
    return Object.keys(state.collections).filter(name => state.collections[name].includes(pairId));
  }
};
