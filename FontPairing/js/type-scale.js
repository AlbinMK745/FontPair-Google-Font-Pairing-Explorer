/* ═══════════════════════════════════════════════════════
   FontPair — js/type-scale.js
   Calculates and renders typographic scales.
═══════════════════════════════════════════════════════ */
'use strict';

const TypeScaleModule = {
  
  scales: {
    '1.067': 'Minor Second',
    '1.125': 'Major Second',
    '1.200': 'Minor Third',
    '1.250': 'Major Third',
    '1.333': 'Perfect Fourth',
    '1.414': 'Augmented Fourth',
    '1.500': 'Perfect Fifth',
    '1.618': 'Golden Ratio'
  },

  /**
   * Generates type scale steps
   */
  generateSteps(baseSize, ratio, steps = 8) {
    const results = [];
    for (let i = steps - 1; i >= 0; i--) {
      const size = Math.round(baseSize * Math.pow(ratio, i));
      results.push({ label: `Step ${i + 1}`, size });
    }
    return results;
  },

  /**
   * Renders type scale preview into the modal
   */
  renderScale(containerId, pair, baseSize = 16, ratio = 1.250) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const steps = this.generateSteps(baseSize, ratio);
    
    container.innerHTML = `
      <div class="ts-controls">
        <div class="ts-ctrl">
          <label>Base Size</label>
          <input type="number" value="${baseSize}" onchange="TypeScaleModule.update(this.value, null)" />
        </div>
        <div class="ts-ctrl">
          <label>Ratio</label>
          <select onchange="TypeScaleModule.update(null, this.value)">
            ${Object.entries(this.scales).map(([val, name]) => `
              <option value="${val}" ${val == ratio ? 'selected' : ''}>${name} (${val})</option>
            `).join('')}
          </select>
        </div>
      </div>
      <div class="ts-list">
        ${steps.map((s, i) => `
          <div class="ts-step">
            <div class="ts-step-meta">${s.label} — ${s.size}px</div>
            <div class="ts-step-preview" style="font-family: '${i < 4 ? pair.heading : pair.body}', sans-serif; font-size: ${s.size}px">
              ${s.size}px — The quick brown fox jumps...
            </div>
          </div>
        `).join('')}
      </div>
    `;
  },

  update(newBase, newRatio) {
    // This will be called by UI, needs to re-trigger render
    // logic will be wired in events.js
    const pair = FONT_PAIRS.find(p => p.id === state.currentPairId);
    const base = newBase || document.querySelector('.ts-ctrl input').value;
    const ratio = newRatio || document.querySelector('.ts-ctrl select').value;
    this.renderScale('typeScaleContainer', pair, parseInt(base), parseFloat(ratio));
  }
};
