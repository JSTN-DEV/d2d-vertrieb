# D2D Vertrieb

Moderne, mehrseitige Website für ein Door2Door-Vertriebsunternehmen – clean, hell, premium (2026 Startup-/Agency-Look) mit blauem Akzent, schwarzen Buttons, abgerundeten Karten und sanften Scroll-Animationen.

**🌐 Live:** https://jstn-dev.github.io/d2d-vertrieb/

## Deployment (GitHub Pages)

```bash
npm run deploy   # baut /dist und veröffentlicht es auf dem gh-pages-Branch
```

Das Repo ist für GitHub Pages konfiguriert (`base: "/d2d-vertrieb/"` in `vite.config.js`
plus SPA-404-Redirect, damit Deep-Links wie `/bewerben` funktionieren).

## Tech-Stack

- **Vite** + **React 18**
- **React Router** (echtes Multi-Page-Routing)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (Scroll-Reveal & Hover-Animationen)
- **lucide-react** (Icons)
- Fonts: **Manrope** (Headlines) + **Inter** (Fließtext)

## Seiten

| Route | Seite |
| --- | --- |
| `/` | Home |
| `/partner` | Partner |
| `/ueber-uns` | Über uns |
| `/bewerben` | Bewerben (inkl. Bewerbungsformular mit Success-State) |
| `/impressum`, `/datenschutz` | Rechtliche Platzhalterseiten |

## Entwicklung

```bash
npm install
npm run dev      # Dev-Server (http://localhost:5173)
npm run build    # Production-Build nach /dist
npm run preview  # Build lokal testen
```

## Struktur

```
src/
  components/
    ui.jsx          # Design-System (Button, Card, Badge, Reveal, …)
    Navbar.jsx      # Sticky Header mit Mobile-Menü
    Footer.jsx      # Premium Footer
    sections.jsx    # Wiederverwendbare CTA- & Page-Hero-Sektionen
    Doodles.jsx     # Dekorative blaue SVG-Akzente
  pages/
    Home.jsx
    Partner.jsx
    About.jsx
    Bewerben.jsx
    Legal.jsx
  index.css         # Theme-Tokens, Farben, Animationen
  App.jsx           # Routing + ScrollToTop
```

## Design-Tokens

Farben, Radien und Schatten sind zentral in `src/index.css` über `@theme` definiert
(Canvas `#f4f5f7`, Surface `#ffffff`, Akzentblau, Ink/Charcoal-Text).

> Bilder werden als Platzhalter von Unsplash geladen und können jederzeit durch
> eigene, professionelle Aufnahmen ersetzt werden.
