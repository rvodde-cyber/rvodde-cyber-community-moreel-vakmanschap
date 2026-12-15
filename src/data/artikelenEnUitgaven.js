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
    id: "torringa-nieuw-boek",
    type: "boek",
    stap: null, // PLACEHOLDER: Richard kiest de modelstap na het lezen
    auteurs: "Heleen Torringa",
    jaar: null, // PLACEHOLDER
    status: "in-voorbereiding",
    apa: null, // PLACEHOLDER: APA 7-verwijzing volgt
    url: null, // PLACEHOLDER: link naar uitgever
    nl: {
      titel: "Het nieuwe boek van Heleen Torringa", // PLACEHOLDER: echte titel
      bespreking: null,
    },
    en: {
      titel: "The new book by Heleen Torringa", // PLACEHOLDER: real title
      bespreking: null,
    },
  },
];
