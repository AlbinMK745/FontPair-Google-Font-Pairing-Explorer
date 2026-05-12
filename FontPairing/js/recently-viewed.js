/* ═══════════════════════════════════════════════════════
   FontPair — js/recently-viewed.js
   Tracks recently opened font pairs and renders a
   horizontal scrollable bar above the grid.
═══════════════════════════════════════════════════════ */
'use strict';

const RecentlyViewed = {
  MAX : 10,
  KEY : 'fp-recent',

  // ── Persistence ────────────────────────────────────────────────────────
  getIds() {
    return JSON.parse(localStorage.getItem(this.KEY) || '[]');
  },

  addId(pairId) {
    let ids = this.getIds().filter(id => id !== pairId);
    ids.unshift(pairId);
    localStorage.setItem(this.KEY, JSON.stringify(ids.slice(0, this.MAX)));
    this.render();
  },

  clear() {
    localStorage.removeItem(this.KEY);
    this.render();
  },

  // ── Render ─────────────────────────────────────────────────────────────
  render() {
    const ids       = this.getIds();
    const container = document.getElementById('recentlyViewed');
    const list      = document.getElementById('rvList');
    if (!container || !list) return;

    if (ids.length === 0) {
      container.classList.add('hidden');
      return;
    }

    const pairs = ids.map(id => FONT_PAIRS.find(p => p.id === id)).filter(Boolean);
    pairs.forEach(p => loadFont(p.heading));

    container.classList.remove('hidden');
    list.innerHTML = pairs.map(p => `
      <button class="rv-item" data-id="${p.id}" title="${p.heading} + ${p.body}">
        <span class="rv-preview" style="font-family:'${p.heading}',serif;color:${p.accent}">Aa</span>
        <span class="rv-heading">${p.heading}</span>
        <span class="rv-body">+ ${p.body}</span>
      </button>`).join('');

    list.querySelectorAll('.rv-item').forEach(btn =>
      btn.addEventListener('click', () => openModal(parseInt(btn.dataset.id)))
    );
  },

  // ── Init ───────────────────────────────────────────────────────────────
  init() {
    const clearBtn = document.getElementById('rvClear');
    if (clearBtn) clearBtn.addEventListener('click', () => this.clear());
    this.render();
  },
};
