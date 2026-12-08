# Zoekindex-adapters

Build-time index voor het gedeelde zoekvenster op moreelvakmanschap.nl (`npm run zoekindex` → `public/data/zoekindex.json`).

## Itemformaat

Elk item in `items[]` heeft vaste velden (zie ook `_voorbeeld` in `src/data/zoekAdapters/apps.json`):

- `id` — uniek, bijv. `werkblad:MV_12`, `kaart:GK_MM_07`, `app:mijn-tool`
- `type` — `werkblad` | `gesprekskaart` | `app` | `overig`
- `titel`, `tekst`, `doel` — `{ nl, en }` (geen lege titels; tekst max. ~300 tekens in de index)
- `thema_ids` — ids uit `src/data/themas.json`
- `fasen` — `zien|voelen|wegen|handelen|volhouden`
- `complexiteit` — `micro`|`meso`|`macro`|null
- `niveaus` — `MBO`, `HBO`, `WO`
- `duur`, `groep` — `{ min, max }` of null
- `herkomst` — `{ regio, land, bron }` of null
- `link` — `{ nl, en }` relatieve paden (beginnen met `/`)
- `licentie` — string of null (ongewijzigd uit bron)
- `zoektekst` — één genormaliseerde string (`normalizeZoek`) voor tekstzoeken

## Validatie (build faalt anders)

- Unieke `id` over alle adapters
- Geldig `type`
- Elke `thema_id` bestaat in `themas.json`
- `link.nl` / `link.en` beginnen met `/`
- `titel.nl` en `titel.en` niet leeg
- `zoektekst` niet leeg

Implementatie: `scripts/lib/zoekindexValidatie.mjs`, aangeroepen vanuit `scripts/build-zoekindex.mjs`.

## Eigenaarschap

| Onderdeel | Adapter / bron |
|-----------|----------------|
| Zoeklogica + werkblad-adapter | **[werkvormen]** — `src/lib/zoekvenster.js`, `src/data/zoekAdapters/werkbladen.js` |
| Gesprekskaarten | **[gesprekskaarten]** — `src/data/zoekAdapters/gesprekskaarten.js` |
| Apps (Kaartenatelier, Wisselwerking, De Frisse Organisatie, …) | **[community]** — items in `src/data/zoekAdapters/apps.json` of eigen adapter |

Nieuwe apps: voeg een item toe aan `apps.json` (zonder `_voorbeeld`), draai `npm run zoekindex` of `npm run build`. Geen wijziging in `src/lib` of `src/components` nodig.

## Aansluiten (community / gesprekskaarten)

1. **JSON-items** — uitbreiden van `apps.json` met het vaste veldformaat (`type`: `app` of `overig`).
2. **Eigen adapter** — nieuw bestand in `src/data/zoekAdapters/` met `export function bouwZoekItems()`, registreren in `scripts/build-zoekindex.mjs`. Fout in een adapter stopt de hele build.

Geen runtime-API: alles wordt bij build samengevoegd; de site laadt alleen `/data/zoekindex.json` in de browser.