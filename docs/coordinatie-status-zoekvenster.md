# Statusregel — Coördinatie moreelvakmanschap.nl

**Onderdeel:** Gedeeld zoekvenster v1 (eigenaar [werkvormen])  
**Datum:** 08-12-2026  
**Status:** **Klaar voor review** — branch `feat/zoekvenster-v1`, PR naar `main`

**Statusregel (plakken in Coördinatie moreelvakmanschap.nl):**

> **Zoekvenster v1:** Sitebrede zoekindex (build-time, geen tracking) op `/zoeken` en `/search`; resultaten gegroepeerd per type (werkbladen, gesprekskaarten, apps). Compacte balk op bibliotheek- en gesprekskaartenpagina. Adapters: werkbladen + kaarten + `apps.json` voor [community]. Niet in v1: zoeken op ingevuld veld `doel`, synoniemen buiten `themas.json`, fuzzy matching. Zie `docs/zoekindex-adapters.md`.