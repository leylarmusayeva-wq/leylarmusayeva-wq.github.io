# Personal Portfolio Website — Leyla Musayeva

- **Live Website (GitHub Pages):** https://leylarmusayeva-wq.github.io
- **GitHub Repository:** https://github.com/leylarmusayeva-wq/leylarmusayeva-wq.github.io

## Overview

A responsive, static personal portfolio website built from scratch to present my academic background, milestones, skills, creative interests, and coursework projects. The site is organized into three pages sharing a consistent header, navigation bar, and footer:

- **`index.html` (Home):** Introduces my background as a Bachelor of Science in Mathematics student at ADA University alongside an unframed portrait and direct navigation buttons to explore my background and projects.
- **`about.html` (About):** Divided into two distinct sections:
  - *About Me & Academic Background:* Covers my school and university path, technical and interpersonal skills (`Python`, `SQL`, `Teamwork`, `Responsibility`, `Adaptability`), and an interactive **Milestones** accordion (with `<noscript>` fallback content).
  - *Beyond Academics:* Highlights my hobbies—crocheting, knitting, macramé, Sudoku, puzzles, and language learning—paired with an interactive 5-photo overlapping instant-print stack.
- **`projects.html` (Projects):** Showcases my academic projects—including **Logic Gates**—in structured cards with detailed descriptions and full-size image inspection.

## Design & Interactive Features

- **Butter Yellow Color Palette & Minimalist Aesthetic:** Styled around warm, low-glare tones (`#EFE3AF` background with a subtle ambient radial drift, `#2C261B` primary typography, `#534937` secondary text, `#E2D28E` navigation highlights, and translucent `#FFFDF4` card surfaces) paired with a borderless, edge-masked homepage portrait.
- **Accessible Motion & Scroll Reveals:** Uses a once-only `IntersectionObserver` reveal system (`js/main.js`) with staggered entrance delays across headings, cards, skill badges, and sections, while honoring `@media (prefers-reduced-motion: reduce)` across all CSS and JavaScript animations.
- **Interactive Expandable Milestones (`about.html`):** Dynamically builds three expandable milestone cards with dynamic `max-height` transitions. The first milestone (657 state exam score) is text-only, while the second (state-funded admission to ADA University) and third (Spring 2026 4.0 GPA & Lotfi Zadeh List of Honor) reveal their respective photographs only when expanded.
- **Interactive 5-Photo Instant/Polaroid Stack (`about.html`):** Displays five craft photographs arranged at fanned resting angles (`-10deg`, `-5deg`, `0deg`, `5deg`, `10deg`) with calibrated mobile sizing (`<= 640px` and `<= 400px`) to prevent horizontal overflow. Hovering lifts background prints, clicking/tapping a background print brings it to the front (`is-active`), and clicking/tapping the active front print opens it in the lightbox modal.
- **Project Cards & Accessible Lightbox Modal (`projects.html` & `about.html`):** Project cards feature smooth hover elevation and subtle image zoom. Clicking or pressing `Enter`/`Space` on any project image, revealed milestone photo, or active Polaroid card opens a keyboard-accessible lightbox dialog (`object-fit: contain`) with `Escape` key and backdrop click dismissal.
- **Responsive Layout & Mobile Navigation:** Adapts cleanly from desktop multi-column layouts to single-column mobile views (`<= 720px`) with an animated dropdown menu (`aria-expanded` state management and `Escape` key support), a keyboard skip-to-content link, and clear `:focus-visible` outlines.

## Technologies Used

- **HTML5** — Semantic landmarks, accessible ARIA attributes, and `<noscript>` fallbacks
- **CSS3** — Custom properties, CSS Grid, Flexbox, keyframe animations, gradient masks, and responsive media queries
- **Vanilla JavaScript (ES6)** — DOM rendering, `IntersectionObserver` scroll reveals, dynamic accordion height calculation, interactive photo stack state, and lightbox modal controls
- **Git & GitHub Pages** — Version control and static site hosting

## Repository Structure

```text
leylarmusayeva-wq.github.io/
├── index.html        # Home page with hero introduction and borderless portrait
├── about.html        # Academic background, skills, milestones, and Beyond Academics photo stack
├── projects.html     # Projects showcase with interactive lightbox previews
├── css/
│   └── style.css     # Shared palette, layout, animations, responsive rules, and component styles
├── js/
│   └── main.js       # Mobile menu, milestones, scroll reveals, lightbox modal, and Polaroid stack
├── images/           # Portrait, milestone certificates/confirmations, project visuals, and craft photos
└── README.md         # Repository documentation
```

## Viewing Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/leylarmusayeva-wq/leylarmusayeva-wq.github.io.git
   ```
2. Navigate into the project folder:
   ```bash
   cd leylarmusayeva-wq.github.io
   ```
3. Open `index.html` directly in any modern web browser.