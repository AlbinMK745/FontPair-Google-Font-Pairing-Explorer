/**
 * Variable Fonts Module
 * Handles detection and control of font axes.
 */
const VariableFonts = {
  // Common variable fonts from Google Fonts
  variableFonts: [
    'Inter', 'Roboto Flex', 'Playfair Display', 'Oswis', 'Montserrat', 
    'Open Sans', 'Roboto Serif', 'Work Sans', 'Lora', 'Fraunces'
  ],

  /**
   * Check if a font is variable
   */
  isVariable(fontName) {
    return this.variableFonts.includes(fontName);
  },

  /**
   * Render sliders for variable axes
   */
  renderControls(containerId, fontName, type) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (!this.isVariable(fontName)) {
      container.innerHTML = '<p class="ctrl-hint">Standard font - axes not available.</p>';
      return;
    }

    container.innerHTML = `
      <div class="var-controls">
        <label class="ctrl-label">${type} Weight (Variable)</label>
        <input type="range" class="var-slider" data-axis="wght" min="100" max="900" value="400" />
        <span class="ctrl-val">400</span>
      </div>
    `;

    container.querySelectorAll('.var-slider').forEach(slider => {
      slider.oninput = (e) => {
        const val = e.target.value;
        slider.nextElementSibling.textContent = val;
        this.applyAxis(fontName, 'wght', val, type);
      };
    });
  },

  /**
   * Apply axis value to preview
   */
  applyAxis(fontName, axis, value, type) {
    const selector = type === 'Heading' ? '.mp-h1, .mp-h2, .l-h1, .l-h2' : '.mp-body, .l-p';
    document.querySelectorAll(selector).forEach(el => {
      el.style.fontVariationSettings = `"${axis}" ${value}`;
    });
  }
};
