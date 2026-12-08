import werkbladenRaw from "../werkbladen.json" with { type: "json" };
import werkvormenData from "../werkvormen.json" with { type: "json" };
import { extractMwFromWerkbladCode, normalizeMwId } from "../../lib/werkvormenKiezer.js";
import {
  bouwWerkvormLookup,
  herkomstVoorWerkblad,
  parseDuurMinuten,
  parseGroepRange,
  parseNiveaus,
  pickBilingual,
  truncateOpWoordgrens,
  zoektekstMetThemas,
} from "./zoekItemHulp.js";

export function bouwZoekItems() {
  const werkvormById = bouwWerkvormLookup(werkvormenData);
  const items = [];

  for (const wb of werkbladenRaw) {
    const titel = pickBilingual(wb.titel);
    const omschrijving = pickBilingual(wb.omschrijving ?? wb.omschrijving_lang);
    const tekst = {
      nl: truncateOpWoordgrens(omschrijving.nl),
      en: truncateOpWoordgrens(omschrijving.en),
    };
    const thema_ids = Array.isArray(wb.thema_ids) ? [...wb.thema_ids] : [];
    const mwRaw = extractMwFromWerkbladCode(wb.werkblad_code);
    const wv = mwRaw ? werkvormById.get(normalizeMwId(mwRaw)) : null;
    const herkomstResolved = herkomstVoorWerkblad(wb, werkvormById);
    const duur = parseDuurMinuten(wb.duur, wv?.duur);
    const groep = parseGroepRange(wb.groep, wv?.groep);
    const niveaus = parseNiveaus(wb.opleidingsniveau);
    const doelField = wb.doel;
    const doel =
      doelField && (doelField.nl || doelField.en) ? pickBilingual(doelField) : null;

    const herkomstTekst = herkomstResolved
      ? [herkomstResolved.regio, herkomstResolved.land, herkomstResolved.bron].filter(Boolean).join(" ")
      : "";

    const zoektekst = zoektekstMetThemas(
      [titel.nl, titel.en, tekst.nl, tekst.en, herkomstTekst, doel?.nl, doel?.en],
      thema_ids,
    );

    items.push({
      id: `werkblad:${wb.id}`,
      type: "werkblad",
      titel,
      tekst,
      thema_ids,
      fasen: wb.fasen ?? [],
      complexiteit: wb.complexiteit ?? null,
      niveaus,
      duur,
      groep,
      herkomst: herkomstResolved,
      doel,
      link: {
        nl: `/bibliotheek/werkbladen#${wb.id}`,
        en: `/library/worksheets#${wb.id}`,
      },
      licentie: wb.licentie ?? null,
      zoektekst,
    });
  }

  return items;
}