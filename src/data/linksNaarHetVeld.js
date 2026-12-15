/**
 * [community] Ingang "Links naar het veld" / "Links to the field".
 *
 * Organisaties en initiatieven buiten Fontys die relevant zijn voor
 * ethiekonderwijs en morele vorming. Geen reclame, geen gesponsorde plaatsing,
 * geen tracking-parameters in de URL's (geen utm_ e.d.).
 *
 * Velden per item:
 *   id    vaste sleutel (kebab-case)
 *   naam  officiële naam van de organisatie
 *   url   homepage, https, zonder tracking-parameters
 *   land  ISO-landcode of "int" voor internationaal
 *   nl / en  { omschrijving } — één of twee zinnen, feitelijk, in eigen woorden
 *
 * Nieuwe links: alleen na akkoord van Richard.
 */
export const linksNaarHetVeld = [
  {
    id: "isvw",
    naam: "ISVW – Internationale School voor Wijsbegeerte",
    url: "https://www.isvw.nl",
    land: "nl",
    nl: {
      omschrijving:
        "Filosofisch centrum in Leusden met cursussen, lezingen en zomerscholen, ook over ethiek en praktische filosofie.",
    },
    en: {
      omschrijving:
        "Philosophy centre in Leusden (NL) offering courses, lectures and summer schools, including on ethics and practical philosophy.",
    },
  },
  {
    id: "maand-van-de-filosofie",
    naam: "Maand van de Filosofie",
    url: "https://www.maandvandefilosofie.nl",
    land: "nl",
    nl: {
      omschrijving:
        "Jaarlijkse filosofiemaand in Nederland, rond één thema, met activiteiten in het hele land. Een mooie aanleiding voor een gesprek in de les.",
    },
    en: {
      omschrijving:
        "Annual philosophy month in the Netherlands, built around one theme, with events across the country. A good occasion for a classroom conversation.",
    },
  },
];
