# Portfolio V2 — Cyprien Cavoli

Application web **multi-pages** (SPA hash-routed zéro-build) dédiée à mon parcours, ma formation à l'**EPSI Grenoble**, mon alternance **IT Network à l'ESRF**, mes projets techniques et ma veille technologique.  
En ligne sur GitHub Pages : **https://cypriencav.github.io/portfolio/**

## Routes disponibles (7 pages distinctes)

- `#/accueil` — Hero, terminal SysOps interactif, chiffres clés et accès directs
- `#/parcours` — Expériences filtrables (`Tout` / `IT & Réseau`), formations, Bento compétences & 3 certificats Cisco PDF
- `#/epsi` — Présentation de l'EPSI Grenoble, Licence Pro ASRBD SysOps (RNCP 41996) et feuille de route vers le Master Bac+5
- `#/esrf` — Présentation du Synchrotron Européen et mise en scène interactive des 8 missions IT Network
- `#/projets` — 5 projets techniques (documentation à onglets EPSI Bot & SpaceFarm + Boîtes à PDF GSB/Python/Excel) et 3 projets à venir
- `#/veille` — Tableau de bord de veille technologique (CERT-FR/ANSSI, Réseaux HA/Fibre, Virtualisation/SysOps)
- `#/contact` — Boîte à PDF du CV, accès directs avec copie d'e-mail et formulaire Web3Forms (fallback `mailto:`)

## Architecture technique

- **Zéro-build natif GitHub Pages** (HTML5 + CSS modulaire + JS ES Modules, chemins relatifs `./`, `.nojekyll`, `404.html`).
- **Direction artistique** : Noir profond Carbone (`#09090b`) & Ambre / Cuivre lumineux (`#f59e0b`, `#fb923c`) par défaut + Mode Clair soigné.
- **Navigation & Ergonomie** : Floating Glass Navbar, Palette de commandes rapide **`Ctrl + K` / `⌘ + K`**, navigation guidée *« Page suivante → »*, bilingue **FR / EN** instantané.
- **Animations** : Canvas signature *« Faisceau Ambre & Cuivre »*, Spotlight curseur sur les cartes Bento, micro-interactions Tilt 3D, transitions de pages et cascade *stagger* (avec support `prefers-reduced-motion`).

## Configuration rapide

1. **CV PDF** : remplacer [`assets/cv/cv-cyprien-cavoli.pdf`](assets/cv/cv-cyprien-cavoli.pdf).
2. **Formulaire de contact Web3Forms / Formspree** : coller votre clé API dans [`js/config.js`](js/config.js) (`accessKey: 'YOUR_ACCESS_KEY'`).