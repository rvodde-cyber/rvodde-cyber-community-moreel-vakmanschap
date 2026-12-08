export const zoekvensterUi = {
  nl: {
    paginaTitel: "Zoeken",
    paginaSubtitel:
      "Eén zoekvraag voor werkbladen, gesprekskaarten en andere onderdelen van moreelvakmanschap.nl.",
    zoekLabel: "Waar ben je naar op zoek?",
    zoekPlaceholder: "Titel, thema, situatie of trefwoord…",
    compactLabel: "Zoek op de hele site",
    compactPlaceholder: "Zoek werkbladen, gesprekskaarten, apps…",
    filtersWissen: "Filters wissen",
    resultaten: "{n} resultaten",
  typeLabel: "Type",
    typeWerkblad: "Werkbladen",
    typeGesprekskaart: "Gesprekskaarten",
    typeApp: "Apps",
    typeOverig: "Overig",
    faseLabel: "Fase",
    complexiteitLabel: "Complexiteit",
    niveauLabel: "Opleidingsniveau",
    complexiteit: {
      micro: "Micro",
      meso: "Meso",
      macro: "Macro",
    },
    laden: "Zoekindex laden…",
    foutTitel: "Zoeken lukt nu even niet",
    foutTekst:
      "De zoekindex kon niet worden geladen. Controleer je verbinding of probeer het later opnieuw.",
    opnieuw: "Opnieuw proberen",
    leegTitel: "Geen resultaten",
    leegTips:
      "Probeer minder woorden, andere spelling of wis een filter. Er worden geen ranglijsten getoond — verfijn je zoekvraag stap voor stap.",
    toonMeer: "Toon meer",
    herkomstPrefix: "Herkomst",
    linkLabel: "Bekijk",
  },
  en: {
    paginaTitel: "Search",
    paginaSubtitel:
      "One search across worksheets, conversation cards and other parts of moreelvakmanschap.nl.",
    zoekLabel: "What are you looking for?",
    zoekPlaceholder: "Title, theme, situation or keyword…",
    compactLabel: "Search the whole site",
    compactPlaceholder: "Search worksheets, cards, apps…",
    filtersWissen: "Clear filters",
    resultaten: "{n} results",
    typeLabel: "Type",
    typeWerkblad: "Worksheets",
    typeGesprekskaart: "Conversation cards",
    typeApp: "Apps",
    typeOverig: "Other",
    faseLabel: "Phase",
    complexiteitLabel: "Complexity",
    niveauLabel: "Education level",
    complexiteit: {
      micro: "Micro",
      meso: "Meso",
      macro: "Macro",
    },
    laden: "Loading search index…",
    foutTitel: "Search is unavailable right now",
    foutTekst:
      "The search index could not be loaded. Check your connection or try again later.",
    opnieuw: "Try again",
    leegTitel: "No results",
    leegTips:
      "Try fewer words, different spelling or clear a filter. Results are grouped by type, not ranked — refine your query step by step.",
    toonMeer: "Show more",
    herkomstPrefix: "Origin",
    linkLabel: "View",
  },
};

export function getZoekvensterUi(dataLang) {
  return dataLang === "en" ? zoekvensterUi.en : zoekvensterUi.nl;
}