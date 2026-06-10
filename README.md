# Elementum — React Website

A pixel-faithful React implementation of the Elementum agency design, built with:
- React 18 (Create React App)
- CSS Modules (scoped styles per component)
- Intersection Observer for scroll animations
- No third-party UI libraries — pure React + CSS

## Project structure

```
src/
  components/
    Navbar.jsx / .module.css       — Sticky nav, hamburger, mobile overlay
    Hero.jsx / .module.css         — Big headline, floating team avatars
    About.jsx / .module.css        — Two-column with circular images
    Testimonials.jsx / .module.css — Dark section with quotes + dot nav
    Services.jsx / .module.css     — Sticky title + animated service rows
    Footer.jsx / .module.css       — Mint newsletter + 4-column links
  hooks/
    useScrollReveal.js             — Intersection Observer scroll animation hook
  App.js                           — Root: wires all sections
  index.css                        — Global reset, CSS variables, keyframes
  index.js                         — React entry point
public/
  index.html                       — Google Fonts loaded here
```

## Getting started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it.

## Build for production

```bash
npm run build
```

## Deploy to Vercel

1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Framework preset: **Create React App**
4. Click Deploy — done!

## Features implemented

- ✅ Navbar with scroll-aware blur + hamburger animation
- ✅ Hero with floating animated avatars + decorative elements
- ✅ About section with circular images + triangle decorations
- ✅ Testimonials carousel (dark background) with dot navigation
- ✅ Services list with hover slide effect + arrow animation
- ✅ Footer with newsletter, mint background, 4-column links
- ✅ Scroll-triggered reveal animations (Intersection Observer)
- ✅ Fully responsive: mobile, tablet, desktop
- ✅ CSS custom properties for all design tokens
- ✅ Reduced-motion respected
