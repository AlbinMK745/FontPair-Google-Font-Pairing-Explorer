/* ═══════════════════════════════════════════════════════
   FontPair — js/similar.js
   Finds and suggests similar font pairings.
═══════════════════════════════════════════════════════ */
'use strict';

const SimilarModule = {
  
  /**
   * Finds similar pairings for a given pair ID
   */
  findSimilar(pairId, limit = 4) {
    const currentPair = FONT_PAIRS.find(p => p.id === pairId);
    if (!currentPair) return [];

    // Scoring system to find relevance
    const results = FONT_PAIRS.filter(p => p.id !== pairId).map(p => {
      let score = 0;
      
      // 1. Same heading font (High similarity)
      if (p.heading === currentPair.heading) score += 50;
      
      // 2. Same body font (High similarity)
      if (p.body === currentPair.body) score += 30;
      
      // 3. Same mood (Medium similarity)
      if (p.mood === currentPair.mood) score += 10;
      
      // 4. Same style category (Serif+Sans etc)
      if (p.style === currentPair.style) score += 5;

      return { pair: p, score };
    });

    // Sort by score and return top results
    return results
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map(item => item.pair);
  },

  /**
   * Renders similar pairs into the modal container
   */
  renderSimilar(containerId, pairId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const similarPairs = this.findSimilar(pairId);
    if (similarPairs.length === 0) {
      container.innerHTML = '<p class="text-dim text-xs">No similar pairings found.</p>';
      return;
    }

    container.innerHTML = similarPairs.map(p => `
      <div class="similar-item" onclick="openModal('${p.id}')">
        <div class="similar-preview" style="font-family: '${p.heading}', serif">Aa</div>
        <div class="similar-info">
          <div class="similar-name">${p.heading}</div>
          <div class="similar-sub">${p.body}</div>
        </div>
      </div>
    `).join('');
    
    // Ensure fonts are loaded for previews
    similarPairs.forEach(p => {
      if (window.loadGoogleFont) loadGoogleFont(p.heading);
    });
  }
};
