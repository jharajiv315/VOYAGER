# Voyager — Custom Software Studio

Landing page for **Voyager**, a custom software studio in Mumbai building CRMs, HRMS platforms, mobile apps, AI-integrated workflows, and websites.

Built with **React 19**, **Vite 8**, and **Tailwind CSS v4**.

---

## Features

- **Light & Dark Theme** — Persisted theme toggle (`#eaeae7` / `#0b0b0b` in light mode, `#04050b` / `#eceae3` in dark mode) with `#1d3ee6` / `#4a6cff` signal-blue accents.
- **Responsive Navigation** — Sticky frosted-glass header, scroll-progress hairline, and slide-over mobile drawer.
- **Interactive Sections** — Staggered hero entrance, stack strip, spotlight-border service cards, selected work showcase, 4-step studio process, project inquiry form with selectable service chips, and footer with a live Mumbai (`IST`) clock.
- **Accessible Motion** — Scroll-triggered `IntersectionObserver` reveals and micro-interactions with `prefers-reduced-motion` support.

---

## Project Structure

```text
src/
├── assets/          # Studio logos, icons, and showcase images
├── components/      # Modular UI sections (Navbar, Hero, Services, OurWork, ContactUs, Footer)
├── data/            # Centralized studio content (voyagerData.js)
├── hooks/           # Scroll reveal hook (useReveal.js)
├── App.jsx          # Root layout, theme persistence, and toast notifications
└── index.css        # Tailwind v4 theme tokens and animation keyframes
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Lint codebase
npm run lint

# Build for production
npm run build
```

---

## Contact

- **Email:** [voyagertalk@gmail.com](mailto:voyagertalk@gmail.com)
- **Location:** Mumbai, India
