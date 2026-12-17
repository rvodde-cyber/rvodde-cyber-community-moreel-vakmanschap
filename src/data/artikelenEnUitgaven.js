/**
 * [community] Ingang "Artikelen & uitgaven" / "Articles & publications".
 *
 * Een bespreking, geen promotie: per uitgave een korte inhoudelijke bespreking,
 * gekoppeld aan een stap van het Model Moreel Vakmanschap. Geen kooplinks of
 * affiliate-links; link alleen naar de uitgever of een open-access-versie.
 *
 * Velden per item:
 *   id          vaste sleutel (kebab-case), wordt anker op de pagina
 *   type        "boek" | "artikel" | "rapport"
 *   stap        "zien" | "voelen" | "wegen" | "handelen" | "volhouden" | null
 *   auteurs     string, zoals op de titelpagina
 *   jaar        number | null
 *   status      "gepubliceerd" | "in-voorbereiding"
 *   apa         volledige APA 7-verwijzing (string) of null zolang gegevens ontbreken
 *   url         link naar uitgever of open access, of null
 *   nl / en     { titel, bespreking }
 *
 * Items met status "in-voorbereiding" tonen een badge en geen bespreking.
 * Vul alleen gegevens in die door Richard zijn bevestigd.
 */
export const artikelenEnUitgaven = [
  {
    id: "torringa-handreiking-ethiek",
    type: "boek",
    stap: "wegen", // bevestigd door Richard, 17-12-2026
    auteurs: "Heleen Torringa",
    jaar: 2023,
    status: "gepubliceerd",
    apa: "Torringa, H. (2023). Handreiking ethiek: Wenken voor het integreren van ethiek in het hoger beroepsonderwijs. Avans Hogeschool. https://www.avans.nl/binaries/content/assets/nextweb/over-avans/organisatie/handreiking-ethiek-avans-2023.pdf",
    url: "https://www.avans.nl/binaries/content/assets/nextweb/over-avans/organisatie/handreiking-ethiek-avans-2023.pdf",
    nl: {
      titel: "Handreiking ethiek: Wenken voor het integreren van ethiek in het hoger beroepsonderwijs",
      bespreking:
        "Een handreiking voor hbo-docenten zonder filosofische achtergrond die morele reflectie een plek willen geven in hun eigen onderwijs. Torringa pleit ervoor ethiek niet alleen in losse modules te stoppen, maar te verweven met het hele curriculum, met een mix van impliciet en expliciet ethiekonderwijs. Ze behandelt achtereenvolgens ethiek als argumentatie (de goede-redenenbenadering), elementaire begrippen als dilemma en waardeconflict, drie klassieke ethische theorieën, morele verbeelding en een driefasenmodel voor morele oordeelsvorming: beeldvorming, oordeelsvorming en standpuntbepaling. Elk hoofdstuk eindigt met didactische wenken. Het boek sluit vooral aan bij Wegen: het helpt studenten onder woorden brengen wat er botst en hun afweging met goede redenen te onderbouwen. Het is gratis te lezen via Avans (CC BY-NC-SA).",
    },
    // Geen Engelse vertaling van titel of bespreking: de auteur geeft daar
    // (nog) geen toestemming voor (Richard, 17-12-2026). EN toont de
    // oorspronkelijke titel en alleen een feitelijke taalvermelding.
    en: {
      titel: "Handreiking ethiek: Wenken voor het integreren van ethiek in het hoger beroepsonderwijs",
      bespreking: "Dutch-language publication. No English translation is available.",
    },
  },
];
