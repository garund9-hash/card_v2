# Web Business Card (card_v2)

## Project Overview

A modern, interactive web-based digital business card for **김태헌 (Kim Tae-heon)**, CEO of SideOnAI. The project features a premium dark theme with animated SVG character illustration, 3D card effects, and contact integration.

### Key Features

- **Custom SVG Character** - Hand-crafted vector illustration with gradients and AI-themed accents
- **3D Tilt Effect** - Mouse-tracking perspective animation on the card
- **vCard Download** - One-click contact save functionality
- **Social Links** - LinkedIn and YouTube integration
- **Responsive Design** - Mobile-optimized layout
- **Dark Theme** - Premium aesthetic with cyan/purple accent colors
- **Smooth Animations** - Floating character, staggered reveals, hover effects

## Tech Stack

- **HTML5** - Semantic markup with inline SVG
- **CSS3** - Custom properties, backdrop-filter, animations, gradients
- **Vanilla JavaScript** - No frameworks, pure DOM manipulation
- **Google Fonts** - Space Grotesk (display), Noto Sans KR (body)

## Project Structure

```
card_v2/
├── index.html      # Main HTML with embedded SVG character
├── styles.css      # All styling with CSS variables
├── script.js       # Interactive functionality
└── QWEN.md         # Project documentation
```

## Building and Running

This is a static website - no build process required.

### Development

1. **Open in browser**: Simply open `index.html` in any modern browser
2. **Local server** (optional, for proper module loading):
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

3. **View**: Navigate to `http://localhost:8000`

### No Build Tools

This project intentionally uses vanilla HTML/CSS/JS with no bundlers, transpilers, or package managers for simplicity and instant deployment.

## Development Conventions

### CSS Architecture

- **CSS Custom Properties** - All colors, fonts, and transitions defined in `:root`
- **Naming** - BEM-inspired class names (e.g., `.card-header`, `.contact-item`)
- **Organization** - Styles ordered: layout → typography → components → animations → responsive

### JavaScript Patterns

- **Vanilla JS** - No dependencies
- **Event Listeners** - Attached via `addEventListener`, not inline
- **DOM Selection** - Cached queries for performance
- **Animation** - CSS transitions preferred, JS for dynamic effects

### Code Style

- **Indentation** - 2 spaces
- **Quotes** - Single quotes in JS, double quotes in HTML
- **Semicolons** - Required in JS
- **Comments** - Section headers in CSS, functional comments in JS

## Customization Guide

### Update Contact Information

Edit in two places:

1. **HTML** (`index.html`):
   - Name, job, tagline in `.card-body`
   - Email, phone, social links in `.contact-section`

2. **vCard** (`script.js`):
   ```js
   const contactInfo = `BEGIN:VCARD
   FN:김태헌
   EMAIL:th@sideonai.com
   TEL;TYPE=CELL:010-1111-1111
   END:VCARD`;
   ```

### Change Color Theme

Modify CSS variables in `styles.css`:

```css
:root {
  --color-accent-cyan: #63b3ed;      /* Primary accent */
  --color-accent-purple: #9370db;    /* Secondary accent */
  --color-bg-primary: #0a0a0f;       /* Background */
}
```

### Adjust Card Size

```css
.card-container {
  max-width: 360px;  /* Increase/decrease for larger/smaller card */
}

.character {
  width: 120px;
  height: 120px;     /* Adjust character size proportionally */
}
```

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

**Note**: `backdrop-filter` requires modern browsers. Fallback: solid background color.

## Accessibility

- `prefers-reduced-motion` media query disables animations
- Semantic HTML (`<article>`, `<header>`, `<main>`, `<footer>`)
- Keyboard navigable links
- Sufficient color contrast (WCAG AA)

## Future Enhancements

Potential additions:
- [ ] QR code generation for easy sharing
- [ ] Theme toggle (light/dark mode)
- [ ] Multi-language support (KO/EN)
- [ ] Analytics integration
- [ ] Print stylesheet for physical card export
