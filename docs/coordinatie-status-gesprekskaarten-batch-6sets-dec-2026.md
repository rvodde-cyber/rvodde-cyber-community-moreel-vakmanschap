# Statusregel — Coördinatie moreelvakmanschap.nl

**Onderdeel:** Gesprekskaarten — batch zes v3-sets (dec 2026)  
**Datum:** 11-12-2026 (bijgewerkt na PR-aanpassingen)  
**Status:** Zes PR's open op `main` (283 kaarten); geen merges uitgevoerd.

## Set-slugs (definitief, OPDRACHT_CURSOR.md)

| Set | Set-slug |
|-----|----------|
| Lobbyisten | `lobbyisten-en-deelstaten-v3` |
| Technologie en psychologie | `technologie-en-psychologie-v3` |

Categorie-slugs ongewijzigd (`lobbyisten-en-deelstaten`, `technologie-en-psychologie`).

## Zoekindex (na batch-merge)

`public/data/zoekindex.json` wordt **niet** per set-PR bijgewerkt. Na merge van **alle zes** PR's op `main`:

```bash
node scripts/build-zoekindex.mjs
git add public/data/zoekindex.json
git commit -m "chore: zoekindex na batch gesprekskaarten v3"
```

## Validatie

`npm run cards:validate-v3` valideert alleen v3-kaarten (`tekstVersie` 3.0 + `afbeeldingStatus` v3). Legacy-teaser/ETZ-kaarten worden overgeslagen; exit code 0 als alle v3-kaarten OK.

**Statusregel (plakken in Coördinatie moreelvakmanschap.nl):**

> **Gesprekskaarten batch (6 sets, 97 kaarten):** PR #82–#87 open. Set-slugs lb/tn volgens OPDRACHT (`lobbyisten-en-deelstaten-v3`, `technologie-en-psychologie-v3`). Na alle merges: 380 kaarten (of 377 bij verwijderen 3 teasers — keuze Richard). Zoekindex één keer na laatste merge. EN-teksten en titel-dubbelen sl-07/bg-04, ll-07/nd-01 nog beslissen. Detail: `docs/coordinatie-status-gesprekskaarten-batch-6sets-dec-2026.md`.