import cardsRaw from "../gesprekskaarten/cards.json" with { type: "json" };
import { filterVisibleCards } from "../gesprekskaarten/visibility.js";
import { getComplexityKey } from "../gesprekskaarten/constants.js";
import { pickBilingual, truncateOpWoordgrens, assembleZoektekst } from "./zoekItemHulp.js";

const STAP_NAAR_FASE = {
  1: "zien",
  2: "voelen",
  3: "wegen",
  4: "handelen",
  5: "volhouden",
};

function kaartLink(card, titelNl, titelEn) {
  const qNl = encodeURIComponent(titelNl);
  const qEn = encodeURIComponent(titelEn);
  const setParam = card.set ? `set=${encodeURIComponent(card.set)}&` : "";
  return {
    nl: `/gesprekskaarten?${setParam}zoek=${qNl}`,
    en: `/conversation-cards?${setParam}zoek=${qEn}`,
  };
}

export function bouwZoekItems() {
  const cards = filterVisibleCards(cardsRaw);
  return cards.map((card) => {
    const titel = pickBilingual({ nl: card.nl?.titel, en: card.en?.titel });
    const verhaal = pickBilingual({ nl: card.nl?.verhaal, en: card.en?.verhaal });
    const tekst = {
      nl: truncateOpWoordgrens(verhaal.nl),
      en: truncateOpWoordgrens(verhaal.en),
    };
    const stap = card.stap;
    const fasen = stap && STAP_NAAR_FASE[stap] ? [STAP_NAAR_FASE[stap]] : [];
    const complexiteit =
      card.complexiteit ?? (card.moeilijkheid ? getComplexityKey(card.moeilijkheid) : null);
    const thema_ids = Array.isArray(card.thema_ids) ? [...card.thema_ids] : [];
    const zoektekst = assembleZoektekst([
      titel.nl,
      titel.en,
      tekst.nl,
      tekst.en,
      card.categorie,
      card.set,
    ]);

    return {
      id: `kaart:${card.id}`,
      type: "gesprekskaart",
      titel,
      tekst,
      thema_ids,
      fasen,
      complexiteit,
      niveaus: [],
      duur: null,
      groep: null,
      herkomst: null,
      doel: null,
      link: kaartLink(card, titel.nl, titel.en),
      licentie: card.licentie ?? null,
      zoektekst,
    };
  });
}