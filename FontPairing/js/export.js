/* ═══════════════════════════════════════════════════════
   FontPair — js/export.js
   Exports: CSS, SCSS, Tailwind, PNG, URLs.
═══════════════════════════════════════════════════════ */
'use strict';

const ExportModule = {
  
  /**
   * Generates CSS file content and triggers download
   */
  downloadCSS(pair, sizeH, sizeB) {
    const css = this.generateCSSCode(pair, sizeH, sizeB);
    this.triggerDownload(`${pair.id}-styles.css`, css);
  },

  /**
   * Generates SCSS variables and mixin and triggers download
   */
  downloadSCSS(pair) {
    const scss = `// FontPairing: ${pair.heading} + ${pair.body}
$font-heading: '${pair.heading}', serif;
$font-body:    '${pair.body}', sans-serif;

@mixin font-pair-heading {
  font-family: $font-heading;
  font-weight: 700;
}

@mixin font-pair-body {
  font-family: $font-body;
  line-height: 1.6;
}`;
    this.triggerDownload(`${pair.id}-styles.scss`, scss);
  },

  /**
   * Generates Tailwind CSS config snippet and triggers download
   */
  downloadTailwind(pair) {
    const tailwind = `// tailwind.config.js snippet
module.exports = {
  theme: {
    extend: {
      fontFamily: {
        'heading': ['"${pair.heading}"', 'serif'],
        'body': ['"${pair.body}"', 'sans-serif'],
      },
    },
  },
}`;
    this.triggerDownload(`${pair.id}-tailwind.js`, tailwind);
  },

  /**
   * Copies a shareable URL to clipboard
   */
  shareURL(pairId) {
    const url = new URL(window.location.href);
    url.hash = `pair=${pairId}`;
    navigator.clipboard.writeText(url.toString()).then(() => {
      if (window.showToast) showToast('Link copied to clipboard! 🔗');
    });
  },

  /**
   * Opens Twitter share intent
   */
  shareTwitter(pair) {
    const text = `Check out this font pairing: ${pair.heading} + ${pair.body} on FontPair Explorer! 🎨✨`;
    const url = encodeURIComponent(window.location.href + `#pair=${pair.id}`);
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${url}`, '_blank');
  },

  /**
   * Exports pair card as PNG using html2canvas
   */
  async exportPNG(elementId, filename) {
    if (!window.html2canvas) {
      console.error('html2canvas not loaded');
      return;
    }
    const element = document.getElementById(elementId);
    try {
      const canvas = await html2canvas(element, {
        backgroundColor: '#13131f',
        scale: 2,
        logging: false,
        useCORS: true
      });
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `${filename}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('PNG Export failed:', err);
    }
  },

  // Helpers
  generateCSSCode(pair, sizeH, sizeB) {
    return `/* FontPair: ${pair.heading} + ${pair.body} */
@import url('https://fonts.googleapis.com/css2?family=${pair.heading.replace(/ /g, '+')}:wght@700&family=${pair.body.replace(/ /g, '+')}:wght@400;700&display=swap');

:root {
  --font-heading: '${pair.heading}', serif;
  --font-body:    '${pair.body}', sans-serif;
}

h1, h2, h3 {
  font-family: var(--font-heading);
  font-size: ${sizeH}px;
  font-weight: 700;
  line-height: 1.1;
}

p, body {
  font-family: var(--font-body);
  font-size: ${sizeB}px;
  line-height: 1.65;
}`;
  },

  triggerDownload(filename, content) {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }
};
