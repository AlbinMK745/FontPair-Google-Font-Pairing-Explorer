/**
 * Layout Explorer Module
 * Manages different preview templates.
 */
const LayoutExplorer = {
  templates: {
    blog: {
      name: 'Blog Post',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19h16v-7H4v7zm0-9h16V3H4v7z"/></svg>',
      html: (pair) => `
        <article class="layout-blog">
          <h1 class="l-h1">${pair.heading} for Modern Readers</h1>
          <p class="l-meta">Published March 26, 2026 • 5 min read</p>
          <p class="l-lead">Typography is the silent brand ambassador of every website. It speaks before a single word is read.</p>
          <p class="l-p">Using <strong>${pair.body}</strong> for content ensures that long-form reading remains a pleasure rather than a chore. The balance between stroke weights and x-heights is crucial.</p>
          <h2 class="l-h2">The Power of Pairing</h2>
          <p class="l-p">When we pair <strong>${pair.heading}</strong> with <strong>${pair.body}</strong>, we create a rhythmic flow that guides the eye effortlessly across the page.</p>
        </article>
      `
    },
    landing: {
      name: 'Landing Page',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/></svg>',
      html: (pair) => `
        <div class="layout-landing">
          <header class="l-nav">Logo</header>
          <section class="l-hero">
            <h1 class="l-h1">Design Your Future with ${pair.heading}</h1>
            <p class="l-sub">Experience the perfect harmony of ${pair.body} for your next big project.</p>
            <div class="l-actions">
              <button class="l-btn-primary">Get Started</button>
              <button class="l-btn-secondary">Learn More</button>
            </div>
          </section>
          <section class="l-features">
            <div class="l-feat">
              <h3 class="l-h3">Beautiful Typography</h3>
              <p class="l-p">Every detail matters in modern design.</p>
            </div>
          </section>
        </div>
      `
    },
    ui: {
      name: 'Dashboard UI',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20V10M18 20V4M6 20v-4"/></svg>',
      html: (pair) => `
        <div class="layout-ui">
          <aside class="l-sidebar">Menu</aside>
          <main class="l-main">
            <header class="l-dash-head">
              <h1 class="l-h1">Project Stats</h1>
              <span class="l-badge">Active</span>
            </header>
            <div class="l-stats-grid">
              <div class="l-stat-card">
                <span class="l-stat-label">Total Views</span>
                <span class="l-stat-val">12,450</span>
              </div>
              <div class="l-stat-card">
                <span class="l-stat-label">Conversion</span>
                <span class="l-stat-val">4.5%</span>
              </div>
            </div>
            <p class="l-p">This UI uses <strong>${pair.heading}</strong> for headers and <strong>${pair.body}</strong> for all interface labels.</p>
          </main>
        </div>
      `
    }
  },

  currentLayout: 'blog',

  /**
   * Render layout selector
   */
  renderSelector(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
      <div class="layout-selector">
        <label class="ctrl-label">Preview Layout</label>
        <div class="layout-chips">
          ${Object.entries(this.templates).map(([key, t]) => `
            <button class="layout-chip ${this.currentLayout === key ? 'active' : ''}" data-layout="${key}">
              ${t.icon} ${t.name}
            </button>
          `).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('.layout-chip').forEach(btn => {
      btn.onclick = () => {
        this.currentLayout = btn.dataset.layout;
        this.renderPreview('modalPreview');
        this.renderSelector(containerId);
      };
    });
  },

  /**
   * Render actual preview
   */
  renderPreview(previewId) {
    const container = document.getElementById(previewId);
    if (!container) return;

    const pair = FONT_PAIRS.find(p => p.id === state.currentPairId);
    if (!pair) return;

    const template = this.templates[this.currentLayout];
    container.innerHTML = template.html(pair);
    
    // Maintain font families and sizes
    const article = container.firstElementChild;
    article.style.setProperty('--h-font', `"${pair.heading}", sans-serif`);
    article.style.setProperty('--b-font', `"${pair.body}", sans-serif`);
    
    // Apply current slider values
    const hSize = document.getElementById('modalHSize')?.value || 52;
    const bSize = document.getElementById('modalBSize')?.value || 16;
    const lh = document.getElementById('modalLH')?.value || 1.65;
    const ls = document.getElementById('modalLS')?.value || 0;

    container.querySelectorAll('.l-h1, .l-h2, .l-h3').forEach(el => el.style.fontSize = hSize + 'px');
    container.querySelectorAll('.l-p, .l-lead, .l-meta, .l-sub, .l-stat-val, .l-stat-label').forEach(el => el.style.fontSize = bSize + 'px');
    container.querySelectorAll('.l-p').forEach(el => el.style.lineHeight = lh);
    container.querySelectorAll('.l-h1, .l-h2').forEach(el => el.style.letterSpacing = ls + 'px');
  }
};
