# Portfolio V3 — Cyprien Cavoli

Application web **multi-pages** (SPA hash-routed zéro-build) dédiée à mon parcours, ma formation à l'**EPSI Grenoble**, mon alternance **IT Network à l'ESRF**, mes projets techniques et ma veille technologique.  
En ligne sur GitHub Pages : **https://cypriencav.github.io/portfolio/**

## Nouveautés V3

- **Living UI & Mode Éco/Perf** : Fond vivant en 3 couches (Aurora Mesh Gradient, Canvas faisceau synchrotron avec impulsions optiques & ondes au clic, grille architecturale réactive au curseur), textes en dégradé animé, bordures coniques rotatives, shimmer discret, nuance d'accent dynamique par page et bouton **Mode Éco / Perf** persistant en pied de page.
- **Lecteur PDF 100 % Custom (PDF.js)** : Vraies miniatures HiDPI page 1 + nombre de pages détecté sur les Boîtes à PDF, et visionneuse modale complète (navigation page/page, bandeau vignettes, zoom, ajuster, rotation 90°, plein écran, raccourcis clavier, fallback hors-ligne) compatible ordinateur & mobile.
- **Schéma interactif ESRF façon `draw.io`** (`#/esrf`) : Diagramme réseau générique en SVG pur (Zoom +/-, Centrer, Plein écran, glisser-déposer Pan, flux lumineux et panneau d'inspection synchronisé avec les 8 missions IT Network).
- **Crédibilité SysOps & Automatisation** :
  - Workflow GitHub Actions quotidien (`.github/workflows/sync-feeds.yml` + `scripts/sync-feeds.mjs`) synchronisant les 6 derniers bulletins **CERT-FR** (`data/cert-fr.json`) et les statistiques publiques **GitHub** (`data/github-stats.json`).
  - Terminal SysOps enrichi (`nmap cyprien`, `traceroute master`, `ping esrf`, vrai calculateur IPv4/CIDR `subnet <IP/CIDR>`), également accessible en modale via `Ctrl + K`.
  - Compétences filtrables par niveau réel (`En production — ESRF`, `Pratique projets`, `Cap Master EPSI`) sans barres de pourcentage arbitraires.
- **Mode Recruteur, Partage, PWA & Cybersécurité** :
  - Modale **« Synthèse 30s »** imprimable en A4 (`css/print.css`).
  - **QR Code SVG local** + export **vCard (`.vcf`)** sur `#/contact`.
  - Carte OpenGraph `assets/og-card.png` (1200×630), PWA installable (`manifest.webmanifest`, icônes PNG, Service Worker Network-First `sw.js`).
  - Page 404 diagnostic réseau (`404.html` + routes inconnues `#/...`) avec Easter Egg caché (*Synchrotron / Konami*), `.well-known/security.txt` (RFC 9116) et bannière console DevTools (`F12`).

## Routes disponibles (7 pages + 404)

- `#/accueil` — Hero Living UI, terminal SysOps interactif, chiffres clés et accès directs
- `#/parcours` — Expériences filtrables, compétences par niveau réel & 3 certificats Cisco PDF.js
- `#/epsi` — EPSI Grenoble, LP ASRBD SysOps (RNCP 41996) et feuille de route vers le Master Bac+5
- `#/esrf` — Synchrotron Européen, schéma interactif draw.io et 8 missions IT Network filtrables
- `#/projets` — 5 projets techniques, activité GitHub live, rapports PDF.js et 3 projets à venir
- `#/veille` — Flux CERT-FR auto-synchronisé, axes de veille et méthodologie
- `#/contact` — Lecteur CV PDF.js, QR Code local, vCard `.vcf`, accès directs et formulaire Web3Forms

## Configuration rapide

1. **CV PDF** : remplacer [`assets/cv/cv-cyprien-cavoli.pdf`](assets/cv/cv-cyprien-cavoli.pdf).
2. **Formulaire de contact Web3Forms / Formspree** : coller votre clé API dans [`js/config.js`](js/config.js) (`accessKey: 'YOUR_ACCESS_KEY'`).
3. **Synchronisation CERT-FR & GitHub** : s'exécute automatiquement chaque matin via GitHub Actions ou manuellement depuis l'onglet *Actions → Sync CERT-FR & GitHub Feeds*.