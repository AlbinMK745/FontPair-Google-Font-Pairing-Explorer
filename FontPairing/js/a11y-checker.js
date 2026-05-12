/**
 * Accessibility Checker Module
 * Calculates contrast ratios and provides WCAG feedback.
 */
const A11yChecker = {
  /**
   * Calculate relative luminance of a color
   * @param {string} hex - Color in hex format
   * @returns {number} - Relative luminance
   */
  getLuminance(hex) {
    if (!hex || hex === 'transparent') return 1; // Assume white background
    
    // Remove # and convert to RGB
    const color = hex.replace('#', '');
    const r = parseInt(color.substr(0, 2), 16) / 255;
    const g = parseInt(color.substr(2, 2), 16) / 255;
    const b = parseInt(color.substr(4, 2), 16) / 255;

    const transform = (v) => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    
    return 0.2126 * transform(r) + 0.7152 * transform(g) + 0.0722 * transform(b);
  },

  /**
   * Calculate contrast ratio between two colors
   * @param {string} color1 - Hex (text)
   * @param {string} color2 - Hex (bg)
   * @returns {number} - Contrast ratio
   */
  getContrastRatio(color1, color2) {
    const l1 = this.getLuminance(color1);
    const l2 = this.getLuminance(color2);
    
    const brightest = Math.max(l1, l2);
    const darkest = Math.min(l1, l2);
    
    return ((brightest + 0.05) / (darkest + 0.05)).toFixed(2);
  },

  /**
   * Get WCAG rating (AA, AAA) based on ratio and font size
   * @param {number} ratio 
   * @param {number} fontSize 
   * @returns {object}
   */
  getRating(ratio, fontSize) {
    const isLarge = fontSize >= 24 || (fontSize >= 18.5); // Simplistic large font check
    
    return {
      AA: isLarge ? ratio >= 3 : ratio >= 4.5,
      AAA: isLarge ? ratio >= 4.5 : ratio >= 7
    };
  },

  /**
   * Refresh UI in A11y Tab
   */
  updateA11yReport(currentPair, bgColor) {
    const container = document.getElementById('a11yContainer');
    if (!container) return;

    // Default text color based on background luminance if transparent or dynamic
    const effectiveBg = bgColor === 'transparent' ? '#ffffff' : bgColor;
    // For now, assume text is #000000 on light and #ffffff on dark, or use actual color swatches if we add them
    // Let's assume black text for now as a baseline
    const textColor = this.getLuminance(effectiveBg) > 0.5 ? '#000000' : '#ffffff';

    const ratio = this.getContrastRatio(textColor, effectiveBg);
    const rating = this.getRating(ratio, 16); // Check against body size

    container.innerHTML = `
      <div class="a11y-card">
        <div class="a11y-score-circle ${ratio >= 4.5 ? 'pass' : 'fail'}">
          <span class="ratio-val">${ratio}:1</span>
          <span class="ratio-label">Contrast</span>
        </div>
        <div class="a11y-details">
          <div class="a11y-row">
            <span>WCAG 2.1 AA</span>
            <span class="badge ${rating.AA ? 'pass' : 'fail'}">${rating.AA ? 'PASS' : 'FAIL'}</span>
          </div>
          <div class="a11y-row">
            <span>WCAG 2.1 AAA</span>
            <span class="badge ${rating.AAA ? 'pass' : 'fail'}">${rating.AAA ? 'PASS' : 'FAIL'}</span>
          </div>
          <p class="a11y-hint">
            ${ratio < 4.5 ? '⚠️ Increase contrast for better readability.' : '✅ Good contrast for text.'}
          </p>
          ${ratio < 4.5 ? '<button class="btn-a11y-fix" id="btnA11yFix">✨ Fix with AI</button>' : ''}
        </div>
      </div>
    `;

    const fixBtn = document.getElementById('btnA11yFix');
    if (fixBtn) {
      fixBtn.onclick = () => this.fixContrast(effectiveBg, textColor);
    }
  },

  /**
   * Suggest a better color for contrast
   */
  fixContrast(bg, text) {
    const lText = this.getLuminance(text);
    let newBg = lText > 0.5 ? '#111111' : '#f8f9fa'; // Simple polar fix
    
    // Apply new background
    document.getElementById('modalArticle').style.background = newBg;
    if (document.getElementById('modalPreview')) document.getElementById('modalPreview').style.background = newBg;
    
    // Refresh report
    this.updateA11yReport(null, newBg);
    Toast.show('Contrast fixed! ✨');
  }
};
