# Tillywood — dilemmacasus-app

Reflectieve serious-game-casus voor hoger onderwijs (async, single-user). Bronnen staan in `docs/`: PRD, speelversie, eindejaarslaag en `tillywood.eindejaar.json`.

## Starten

```bash
npm install
npm run dev
```

Open de URL die Vite toont (meestal `http://localhost:5173`). De **landingspagina** staat op `/`; teamnaam en privacy staan op `/start`.

**Look & feel:** walnoot- en crème-tokens (`src/styles/tokens.css`), koppen in **Fraunces**, lopende tekst in **Source Sans 3** (latin/latin-ext, lokaal via `@fontsource-variable`, geen CDN).

## Testen en bouwen

```bash
npm test
npm run build
npm run images:check
```

`npm test` omvat ook **axe**-controles (WCAG) op de belangrijkste schermen in standaard- en eindejaarsvariant.

## Content wijzigen

- **Casus:** `src/content/tillywood.casus.json` volgt het model in de PRD §7.
- **Eindejaar:** `docs/tillywood.eindejaar.json` (kopie in `src/content/`). Elke `sleutel` moet matchen met een deel in de casus.
- **Auteurskeuzes:** `REVIEW.md`. **Interfaceteksten** (niet uit casus): `docs/interfaceteksten.md`.

## Beelden toevoegen

Plaats webp-bestanden in `public/images/` (14 stuks: 7 standaard + 7 eindejaar):

- `tillywood-proloog.webp` … `tillywood-epiloog.webp`
- `tillywood-eindejaar-proloog.webp` … `tillywood-eindejaar-epiloog.webp`

Minimale bronbreedte: **1200 px** (controle via `npm run images:check`).

Pad-afleiding: `src/lib/images.ts`. Ontbrekende bestanden tonen een **neutrale beeldplek** (geen kapotte afbeelding, geen zichtbare placeholdertekst); Firefly-prompt staat in `data-firefly-prompt` op het figure-element.

## Opslag en privacy

Antwoorden gaan naar **localStorage** (`src/lib/storage.ts`); geen server, geen analytics. De variant (standaard/eindejaar) wordt bij start vastgelegd. Versie `1` in de opslag; beschadigde data wordt gewist met een melding.

## Deploy (Cloudflare)

Hosting: Cloudflare (Workers met statische assets), gekoppeld aan de GitHub-repo. Configuratie staat in `wrangler.jsonc` (map `dist`, single-page-app-fallback). Instellingen in Cloudflare:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Root directory: leeg laten
- Node-versie: 22 (staat in `.node-version`)

De beveiligingsheaders en cache-regels staan in `public/_headers` (komt mee in `dist`). Zet Web Analytics uit: de app gebruikt geen externe scripts en de CSP blokkeert ze.

Lokaal controleren: `npm run build && npm run preview`. Elke push naar `main` geeft een productie-deploy.

De oude Netlify-config staat ter referentie in `docs/archief/netlify.toml`.

## Bewust nog niet in deze sprint

Live-modus, docentendashboard, join-codes, koersbadge, analytics, backend, Supabase.