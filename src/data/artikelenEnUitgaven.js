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
    stap: "wegen", // voorstel; Richard bevestigt de modelstap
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
    en: {
      titel: "Handreiking ethiek [A guide to ethics: Tips for integrating ethics into higher professional education]",
      bespreking:
        "A Dutch-language guide for lecturers in higher professional education who have no background in philosophy but want to make room for moral reflection in their own teaching. Torringa argues that ethics should not be confined to separate modules but woven into the whole curriculum, combining implicit and explicit ethics teaching. She covers ethics as argumentation (the good-reasons approach), basic concepts such as dilemma and value conflict, three classical ethical theories, moral imagination, and a three-phase model of moral judgement: forming a picture, forming a judgement and taking a position. Each chapter ends with teaching tips. The book fits Weighing best: it helps students put into words what is in conflict and support their judgement with good reasons. It is free to read via Avans (CC BY-NC-SA).",
    },
  },
];
