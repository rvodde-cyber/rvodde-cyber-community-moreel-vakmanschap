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
 *   groep "nederland" | "internationaal" (bepaalt het kopje op de pagina)
 *   land  ISO-landcode (nl, us) of "eu" voor een Europees netwerk
 *   nl / en  { omschrijving } — één of twee zinnen, feitelijk, in eigen woorden
 *
 * Criteria voor internationale links: gevestigde universitaire centra of
 * beroeps- en wetenschappelijke verenigingen, non-profit, met openbaar
 * materiaal dat bruikbaar is voor ethiekonderwijs. Nieuwe links: alleen na akkoord van Richard.
 */
export const linksNaarHetVeld = [
  {
    id: "isvw",
    naam: "ISVW – Internationale School voor Wijsbegeerte",
    url: "https://www.isvw.nl",
    groep: "nederland",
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
    groep: "nederland",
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
  {
    id: "het-neon",
    naam: "Het Neon – Netwerk Ethiek Ondersteuning Nederland",
    url: "https://www.hetneon.nl/",
    groep: "nederland",
    land: "nl",
    nl: {
      omschrijving:
        "Landelijk netwerk voor ethiekondersteuning in de zorg, zoals moreel beraad en ethische commissies. Deelt kennis over de kwaliteit en competenties van ethiekondersteuning.",
    },
    en: {
      omschrijving:
        "Dutch national network for ethics support in health care, such as moral case deliberation and ethics committees. Shares knowledge on the quality of and competences for ethics support.",
    },
  },
  {
    id: "markkula-center",
    naam: "Markkula Center for Applied Ethics (Santa Clara University)",
    url: "https://www.scu.edu/ethics/",
    groep: "internationaal",
    land: "us",
    nl: {
      omschrijving:
        "Universitair centrum voor toegepaste ethiek met een grote, vrij toegankelijke verzameling casussen en denkkaders voor onderwijs en beroepspraktijk.",
    },
    en: {
      omschrijving:
        "University centre for applied ethics with a large, freely available collection of cases and frameworks for teaching and professional practice.",
    },
  },
  {
    id: "appe",
    naam: "Association for Practical and Professional Ethics (APPE)",
    url: "https://www.appe-ethics.org/",
    groep: "internationaal",
    land: "us",
    nl: {
      omschrijving:
        "Vereniging van docenten en onderzoekers in praktische en beroepsethiek; organiseert onder meer de Ethics Bowl, een gespreksvorm waarin studenten samen dilemma's onderzoeken.",
    },
    en: {
      omschrijving:
        "Association of teachers and researchers in practical and professional ethics; among other things it runs the Ethics Bowl, a format in which students explore dilemmas together.",
    },
  },
  {
    id: "societas-ethica",
    naam: "Societas Ethica – European Society for Research in Ethics",
    url: "https://www.societasethica.info/",
    groep: "internationaal",
    land: "eu",
    nl: {
      omschrijving:
        "Europese wetenschappelijke vereniging voor ethiek, met een jaarlijkse conferentie en een open-access tijdschrift.",
    },
    en: {
      omschrijving:
        "European scholarly society for ethics, with an annual conference and an open-access journal.",
    },
  },
  {
    id: "hastings-center",
    naam: "The Hastings Center",
    url: "https://www.thehastingscenter.org/",
    groep: "internationaal",
    land: "us",
    nl: {
      omschrijving:
        "Onafhankelijk onderzoeksinstituut voor bio-ethiek, met toegankelijke achtergrondstukken over ethiek in zorg, wetenschap en technologie.",
    },
    en: {
      omschrijving:
        "Independent bioethics research institute, with accessible briefings on ethics in health care, science and technology.",
    },
  },
];
