/**
 * Custom Fonts Module
 * Handles local font file uploads.
 */
const CustomFonts = {
  /**
   * Initialize drop zone
   */
  init(dropZoneId) {
    const zone = document.getElementById(dropZoneId);
    if (!zone) return;

    zone.addEventListener('dragover', (e) => {
      e.preventDefault();
      zone.classList.add('drag-over');
    });

    zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));

    zone.addEventListener('drop', (e) => {
      e.preventDefault();
      zone.classList.remove('drag-over');
      const file = e.dataTransfer.files[0];
      if (file) this.handleFontFile(file);
    });

    const input = zone.querySelector('input[type="file"]');
    if (input) {
      input.onchange = (e) => {
        const file = e.target.files[0];
        if (file) this.handleFontFile(file);
      };
    }
  },

  /**
   * Process and load the font file
   */
  handleFontFile(file) {
    const reader = new FileReader();
    reader.onload = async (e) => {
      const fontName = 'Custom-' + file.name.split('.')[0];
      const fontData = e.target.result;

      try {
        const fontFace = new FontFace(fontName, fontData);
        await fontFace.load();
        document.fonts.add(fontFace);
        
        Toast.show(`Loaded: ${file.name} 🎨`);
        
        // Apply to current selection or add to a "Recent" list
        this.applyCustomFont(fontName);
      } catch (err) {
        Toast.show('Error loading font file ❌');
        console.error(err);
      }
    };
    reader.readAsArrayBuffer(file);
  },

  /**
   * Apply font to current preview
   */
  applyCustomFont(fontName) {
    // For now, let's just update the body font to test it
    document.querySelectorAll('.mp-body, .l-p').forEach(el => {
      el.style.fontFamily = `"${fontName}", sans-serif`;
    });
    
    // Update state so it can be exported
    state.customFontName = fontName;
  }
};
