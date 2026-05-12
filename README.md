# FontPair – Google Font Pairing Explorer

A modern web application for discovering, previewing, and exporting beautiful Google Font pairings. Explore 1,000+ professional font combinations across 350+ typefaces with powerful filtering, accessibility features, and instant CSS export.

## ✨ Features

- **1,000+ Font Pairings** – Curated combinations of Google Fonts ready to use
- **Advanced Filtering** – Filter by mood, style, and design characteristics
- **Live Preview** – See font pairings instantly as you browse
- **Quick Search** – Find fonts by name with keyboard shortcuts
- **CSS Export** – Copy ready-to-use CSS code with one click
- **Font Detection** – Analyze and identify fonts on web pages
- **Type Scale Generator** – Create harmonious typographic hierarchies
- **Layout Explorer** – Test font pairings in realistic layouts
- **Variable Fonts Support** – Explore modern variable font capabilities
- **Accessibility Checker** – Verify contrast ratios and readability
- **Recently Viewed** – Quick access to your recently explored pairings
- **Dark/Light Theme** – Comfortable viewing in any environment
- **Offline Support** – PWA with service worker for offline functionality
- **Responsive Design** – Works seamlessly on desktop, tablet, and mobile

## 🚀 Quick Start

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No installation required – runs entirely in the browser

### Installation

1. **Clone or download the repository:**
   ```bash
   git clone <repository-url>
   cd FontPairing
   ```

2. **Open in a local server** (recommended for development):
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Or using Node.js with http-server
   npx http-server
   ```

3. **Access the app:**
   - Navigate to `http://localhost:8000` in your browser

4. **Install as PWA** (optional):
   - Click the install button in your browser's address bar
   - Or use the installation prompt within the app

## 📖 Usage

### Finding Font Pairings

1. Browse the grid of font pair cards
2. Use filters to narrow by mood or style preference
3. Search by typing font names in the search bar (Ctrl+K)
4. View detailed information by clicking on any pairing

### Previewing & Exporting

- **Preview** – See live rendering of the font pairing
- **Copy CSS** – Get ready-to-use CSS with Google Fonts import
- **Customize** – Adjust sizes, weights, and styling in the preview
- **Save** – Pairings are automatically saved to recently viewed

### Advanced Features

- **Font Detector** – Analyze fonts used on any website
- **Type Scale** – Generate proportional sizing scales (e.g., 1.5x, 1.618x golden ratio)
- **Layout Explorer** – Test pairings in common design layouts
- **Accessibility Check** – Verify WCAG contrast compliance
- **Variable Fonts** – Filter and explore variable font options

## 📁 Project Structure

```
FontPairing/
├── index.html              # Main HTML template
├── app.js                  # App entry point
├── manifest.json           # PWA manifest
├── sw.js                   # Service worker for offline support
│
├── css/                    # Modular stylesheets
│   ├── tokens.css          # Design tokens & variables
│   ├── reset.css           # CSS reset
│   ├── header.css          # Header styling
│   ├── filters.css         # Filter UI
│   ├── cards.css           # Font pair cards
│   ├── components.css      # Reusable components
│   ├── modals.css          # Modal dialogs
│   ├── features.css        # Feature panels
│   ├── new-features.css    # New feature announcements
│   ├── animations.css      # Animations & transitions
│   ├── responsive.css      # Media queries
│   └── reset.css           # Reset stylesheet
│
└── js/                     # Modular JavaScript
    ├── state.js            # State management
    ├── fonts-db.js         # Font database
    ├── pairing-engine.js   # Pairing logic & algorithms
    ├── renderer.js         # DOM rendering
    ├── events.js           # Event handlers
    ├── filters.js          # Filtering logic
    ├── export.js           # CSS export functionality
    ├── persistence.js      # LocalStorage management
    ├── recently-viewed.js  # Recently viewed tracking
    ├── font-detect.js      # Font detection tool
    ├── custom-fonts.js     # Custom font handling
    ├── variable-fonts.js   # Variable font support
    ├── type-scale.js       # Type scale generator
    ├── layout-explorer.js  # Layout preview tool
    ├── similar.js          # Similar font finder
    ├── a11y-checker.js     # Accessibility checker
    └── utils.js            # Utility functions
```

## 🛠️ Technology Stack

- **Frontend:** Vanilla JavaScript (ES6+)
- **Styling:** CSS3 with CSS Custom Properties
- **Fonts:** Google Fonts API
- **Storage:** LocalStorage for persistence
- **PWA:** Service Worker for offline support
- **Accessibility:** WCAG 2.1 compliance

## 🎨 Design Features

- **Dark Theme (Default)** – Easy on the eyes with modern aesthetics
- **Light Theme** – Classic light interface option
- **Responsive Grid** – Adapts from mobile (1 column) to desktop (4+ columns)
- **Smooth Animations** – Polished interactions and transitions
- **Keyboard Navigation** – Full keyboard support (Ctrl+K for search)
- **High Contrast Mode** – Support for system contrast preferences

## ♿ Accessibility

- WCAG 2.1 AA compliant
- Semantic HTML structure
- ARIA labels and roles where appropriate
- Keyboard navigation throughout
- Focus indicators on all interactive elements
- Built-in contrast ratio checker
- Screen reader friendly

## 🔒 Data & Privacy

- All data stored locally in your browser (LocalStorage)
- No server tracking or analytics
- No user data collection
- Fully functional offline
- Your choices are yours – no cloud sync

## 🧪 Development

### Code Style
- Modular JavaScript with clear separation of concerns
- Consistent CSS naming conventions
- Self-documenting variable and function names
- Comments for complex logic

### Adding New Fonts

Edit `js/fonts-db.js` and add new pairings following the existing format.

### Customizing Filters

Modify `js/filters.js` to add new filter categories or update existing ones.

### Extending Features

New features should be added as separate modules in the `js/` directory and imported in `index.html`.

## 📱 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)


