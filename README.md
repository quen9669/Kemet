# KEMET 3D — Guide du Routard Futuriste de l'Égypte

Guide de voyage interactif 3D dédié à l'Égypte : carte en relief du Nil, de Gizeh à Abou Simbel et de Siwa à la Mer Rouge, itinéraires animés par des totems 3D (Le Sphinx, Le Pharaon, Râ, Anubis), carte interactive 2D avec export Google Maps (`.KML` / `.CSV`), logistique à l'arrivée, manuel anti-arnaques & survie, et culture égyptienne.

---

## Lancer en local

```bash
npm install
npm run dev
```

Application disponible sur `http://localhost:5173/`.

Build de production :

```bash
npm run build
```

---

## Hébergement gratuit en ligne

Le projet utilise `base: './'` dans `vite.config.ts` et des chemins d'assets relatifs (`images/...`), ce qui le rend compatible sans modification avec un sous-dossier (`/Kemet/`) comme avec une racine (`/`).

### 1. GitHub Pages (automatique à chaque `git push`)
- Le workflow `.github/workflows/deploy-pages.yml` compile `dist/` via Node 20 et déploie automatiquement sur GitHub Pages.
- URL en ligne : **https://quen9669.github.io/Kemet/**

### 2. Vercel (domaine gratuit `*.vercel.app` ou domaine personnalisé)
1. Connectez votre compte GitHub sur [vercel.com/new](https://vercel.com/new).
2. Importez le dépôt **`quen9669/Kemet`** (Framework Preset : **Vite**, Build Command : `npm run build`, Output Directory : `dist`).
3. Déployez : chaque push sur `main` met automatiquement le site à jour en HTTPS.

### 3. DuckDNS (`*.duckdns.org`)
- DuckDNS fournit un sous-domaine DNS dynamique gratuit (`votre-nom.duckdns.org`), utile si vous auto-hébergez sur votre propre PC/Raspberry Pi/VPS.
- Il ne fournit pas d'hébergement web seul : pour un site statique comme KEMET 3D, **GitHub Pages** ou **Vercel** sont beaucoup plus simples (0 serveur à maintenir et HTTPS automatique).
