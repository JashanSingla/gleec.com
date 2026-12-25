# Gleec.com clone (local snapshot)

This is a static, byte-faithful snapshot of https://gleec.com/ captured on 2026-12-25.

## What's included

- **Routes (SSR HTML snapshots):** `/` (home), `/about/`, `/contact/`, `/card/`, `/coin/`, `/pay/`, `/exchange/`, `/dex/`, `/error/`, `/debug/`, `/not-supported/`
- **Original JS bundles:** all Nuxt/Webpack chunks served by the site (`/notnux/*.js`, including both build manifests discovered on the live site)
- **Fonts (original):** Roobert woff2/woff/ttf + the `.eot`/`.svg` endpoints as served by origin (origin currently returns its 404 HTML for those)
- **WebGL assets:** GLB models, `.bin` position/velocity buffers, `.fnt` + atlas PNGs, textures (`env-map.png`, `noise-map.png`, `triangle-pattern.png`), `graph.png`, `phone.obj`
- **Audio:** `background-loop-1/2/3.mp3`, `menu-loop.mp3`
- **Other:** `favicon-black.png`, `favicon-white.png`, `privacy-policy/Privacy.pdf` (+ redirect page), Contentful snapshot (`contentful_snapshot.json`), request/asset manifests

## Run locally

From this folder:

```bash
python3 -m http.server 8765
# open http://localhost:8765/
```

Any static file server works. The site is a Nuxt SPA with WebGL; serve over HTTP (not `file://`).

## Notes / fidelity

- Google Analytics was removed from the local HTML copies only; all site assets/bundles remain the original files.
- The live site calls external services at runtime:
  - **Contentful CDN** (`cdn.contentful.com`) for CMS content (the clone includes the SSR'd content in HTML and a `contentful_snapshot.json` for reference).
  - **CoinGecko** (`api.coingecko.com/api/v3/coins/gleec-coin`) for the GLEEC price — this endpoint returns 404 on the live site as of capture too, so the price widget shows `$0` / errors in console on both live and local.
- `/privacy-policy/` redirects to `Privacy.pdf` (matches live redirect target).
- The 3D experience is rendered with Three.js (r137) via canvas/WebGL and includes the original animations, models, textures, and audio.

## Source

Captured directly from `https://gleec.com/` using direct downloads + Playwright network capture.
