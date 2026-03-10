# Web Business Card (card_v2)

A modern, interactive web-based digital business card for **김태헌 (Kim Tae-heon)**, CEO of SideOnAI. Features a premium dark theme with animated SVG character illustration, 3D card effects, and contact integration.

![Preview](./preview.png)

## ✨ Features

- **Custom SVG Character** - Hand-crafted vector illustration with gradients and AI-themed accents
- **3D Tilt Effect** - Mouse-tracking perspective animation on the card
- **vCard Download** - One-click contact save functionality
- **Social Links** - LinkedIn and YouTube integration
- **Responsive Design** - Mobile-optimized layout
- **Premium Dark Theme** - Cyan/purple accent colors with glassmorphism effects
- **Smooth Animations** - Floating character, staggered reveals, hover effects

## 🚀 Quick Start

### Open in Browser

Simply open `index.html` in any modern browser:

```bash
# macOS
open index.html

# Linux
xdg-open index.html

# Windows
start index.html
```

### Local Development Server (Optional)

For proper module loading and to avoid CORS issues:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000`

## 📁 Project Structure

```
card_v2/
├── index.html      # Main HTML with embedded SVG character
├── styles.css      # All styling with CSS variables
├── script.js       # Interactive functionality
├── README.md       # This file
└── QWEN.md         # Detailed project documentation
```

## 🎨 Customization

### Update Contact Information

Edit in two places:

1. **HTML** (`index.html`):
   - Name, job, tagline in `.card-body`
   - Email, phone, social links in `.contact-section`

2. **vCard** (`script.js`):
   ```javascript
   const contactInfo = `BEGIN:VCARD
   VERSION:3.0
   FN:김태헌
   N:김;태헌;;;
   TITLE:SideOnAI 대표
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

## 🛠️ Tech Stack

- **HTML5** - Semantic markup with inline SVG
- **CSS3** - Custom properties, backdrop-filter, animations, gradients
- **Vanilla JavaScript** - No frameworks or dependencies
- **Google Fonts** - Space Grotesk (display), Noto Sans KR (body)

## 🌐 Browser Support

| Browser | Version |
|---------|---------|
| Chrome  | 80+     |
| Firefox | 75+     |
| Safari  | 13+     |
| Edge    | 80+     |

**Note:** `backdrop-filter` requires modern browsers. Fallback: solid background color.

## ♿ Accessibility

- `prefers-reduced-motion` media query disables animations
- Semantic HTML (`<article>`, `<header>`, `<main>`, `<footer>`)
- Keyboard navigable links
- Sufficient color contrast (WCAG AA)

## 📱 Contact Information

| Field | Value |
|-------|-------|
| **Name** | 김태헌 (Kim Tae-heon) |
| **Title** | SideOnAI 대표 (CEO) |
| **Email** | th@sideonai.com |
| **Phone** | 010-1111-1111 |
| **LinkedIn** | [Profile](https://www.linkedin.com/) |
| **YouTube** | [Channel](https://www.youtube.com/@ai-study) |

## 📄 License

This project is for personal/business use. Please do not copy the design for commercial purposes without permission.

---

**Built with ❤️ using vanilla HTML/CSS/JS**
