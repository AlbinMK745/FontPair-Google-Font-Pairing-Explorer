# FontPairing

A web application for discovering, previewing, and exporting Google Font pairings with 1,000+ curated combinations, advanced filtering, and accessibility features.

## Features

- 1,000+ font pairings
- Live preview & CSS export
- Font detection & analysis
- Type scale generator
- Accessibility checker
- Variable fonts support
- Dark/light themes
- Offline support (PWA)

## Quick Start

1. Clone the repository
2. Start a local server: `python -m http.server 8000`
3. Open `http://localhost:8000`

## Usage

Search or browse font pairs, customize styling, and export ready-to-use CSS. Use Ctrl+K to search.

## Tech

Vanilla JavaScript (ES6+), CSS3, Google Fonts API, LocalStorage, Service Worker

## Accessibility

WCAG 2.1 AA compliant with keyboard navigation and screen reader support

##  Data & Privacy

- All data stored locally in your browser (LocalStorage)
- No server tracking or analytics
- No user data collection
- Fully functional offline
- Your choices are yours – no cloud sync

##  Development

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

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)


