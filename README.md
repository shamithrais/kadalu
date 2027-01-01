# Kadalu — Mangalorean Seafood

> **The coast, cooked this morning.**  
> A warm, editorial static website for a Mangalorean seafood kitchen in Indiranagar, Bengaluru.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=222)
![Zero Build](https://img.shields.io/badge/Build-Zero%20Step-06606e?style=flat-square)

---

## Highlights

- **Editorial Coastal Visuals** — Rich WebP photography on dark wood and banana leaf (`assets/hero.webp`, `plate-fry.webp`, `plate-gassi.webp`, `plate-ghee.webp`, `plate-pulimunchi.webp`, `grind.webp`, `table.webp`).
- **Seamless Specialities Reel** — Smooth horizontal showcase featuring *Anjal tawa fry*, *Pomfret tawa fry*, *Bangude gassi*, *Kane ghee roast*, and *Prawns pulimunchi*.
- **Interactive Fish & Preparation Picker (`#catch-tool`)** — Pick your catch and Mangalorean style (tawa fry, gassi, ghee roast, pulimunchi) with live pricing updates.
- **Self-Hosted Display Typography** — Bundled **Rozha One** and **Karla** WOFF2 fonts (`assets/fonts/`) for instant, reliable rendering offline or online.
- **Accessible Reservation & Visit Section** — Clean semantic HTML, responsive layout, and high-contrast typography.

---

## Project Structure

```text
kadalu/
├── index.html              # Main layout, specialities reel & interactive picker
├── styles.css              # Palette, typography, responsive layout & reel motion
├── app.js                  # Fish/preparation selector & interactive UI logic
└── assets/
    ├── hero.webp
    ├── plate-fry.webp
    ├── plate-gassi.webp
    ├── plate-ghee.webp
    ├── plate-pulimunchi.webp
    ├── grind.webp
    ├── table.webp
    └── fonts/
        ├── rozha-one.woff2
        ├── karla-400.woff2
        └── karla-700.woff2
```

---

## Run Locally

```bash
# Node.js
npx serve .

# or Python 3
python -m http.server 8000
```

Then open `http://localhost:8000`.

---

## Deploy

100% static site — zero build step, zero backend, zero API keys. Ready for **GitHub Pages**, **Netlify**, **Vercel**, or **Cloudflare Pages**.
