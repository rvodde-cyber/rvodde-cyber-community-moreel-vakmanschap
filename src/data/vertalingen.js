import { getGesprekskaartStrings } from "./gesprekskaarten/i18n.js";
import { gesprekskaartUiLocales } from "./gesprekskaartUiLocales.js";
import { pageUiLocales } from "./pageUiLocales.js";
import { siteContentLocales } from "./siteContentLocales.js";

export const vertalingen = {
  nl: {
    meta: {
      title: 'Community Moreel Vakmanschap',
      description: 'Community Moreel Vakmanschap: een gemeenschap van practici in ethiekonderwijs.'
    },
    nav: {
      model: 'Het Model',
      bieden: 'Wat bieden we',
      gesprekskaarten: 'Gesprekskaarten',
      werkbladen: 'Werkbladen',
      verhalen: 'Verhalen',
      bibliotheek: 'Bibliotheek',
      zoeken: 'Zoeken',
      over: 'Over ons',
      aanmelden: 'Aanmelden'
    },
    hero: {
      label: 'Community',
      titel: 'Moreel Vakmanschap',
      subtitel: 'Een gemeenschap van practici in ethiekonderwijs',
      intro: 'Welkom op het platform van een groeiende gemeenschap van docenten en onderzoekers die geloven dat ethiekonderwijs meer is dan kennisoverdracht. Morele vorming vraagt om echte ontmoeting, echte dilemma\'s en echte gesprekken.',
      cta: 'Doe mee'
    },
    model: {
      titel: 'Het Model Moreel Vakmanschap',
      subtitel: 'Klik op een stap om meer te lezen',
      kern: 'KERN',
      kernSub: 'Gesprekskaarten',
      kernTekst: 'Morele situaties uit de praktijk',
      driedelingIntro:
        'Materialen in deze community — gesprekskaarten en werkbladen — ordenen dilemma\'s met de driedeling micro, meso en macro (★☆☆ tot ★★★).',
    },
    driedeling: {
      inspiratie:
        'De driedeling micro – meso – macro is een werkdefinitie van het Lectoraat Ethisch Werken (Fontys), geïnspireerd op het werk van Kim Meijer (2023).',
      apaLead: 'Meijer, K. (2023). ',
      apaTitle: 'Impossible and inevitable: Reconstructing the critique of business ethics',
      apaTail: ' [Proefschrift, Tilburg University]. Ridderprint BV.',
    },
    stappen: [
      { nummer: 1, naam: 'Zien', kernvraag: 'Wat gebeurt hier echt?', beschrijving: 'Je herkent dat er iets moreel speelt. Niet alles is een dilemma — maar sommige situaties vragen om aandacht. Zien is de eerste stap van moreel vakmanschap.', flowLabel: 'Bewustwording', tools: ['Gesprekskaarten', 'Moreel Woordenboek', 'Werkbladen'] },
      { nummer: 2, naam: 'Voelen', kernvraag: 'Waar krijg ik morele buikpijn van?', beschrijving: 'Voordat je gaat redeneren, voel je al iets. Een ongemak, een twijfel, een buikpijn. Dat gevoel is geen ruis — het is morele informatie.', flowLabel: 'Innerlijk kompas', tools: ['Rad van Moreel Fortuin'] },
      { nummer: 3, naam: 'Wegen', kernvraag: 'Wat botst hier allemaal?', beschrijving: 'Wat botst hier? Waarden, belangen, verantwoordelijkheden, context. Moreel wegen is geen berekening — het is een zorgvuldige afweging van wat er echt op het spel staat.', flowLabel: 'Morele afweging', tools: ['Moreel Beraad', 'Vertrouwenspiegel', 'Morele Lakmoesproef'] },
      { nummer: 4, naam: 'Handelen', kernvraag: 'Wat vraagt dit van mij?', beschrijving: 'Je doet iets met je morele oordeel. Dat vraagt moed — de bereidheid om te staan voor wat juist is, ook als het ongemakkelijk is.', flowLabel: 'Morele moed', tools: ['Morele Moed', 'MAPS Trilogie'] },
      { nummer: 5, naam: 'Volhouden', kernvraag: 'Welke koers wil ik blijven houden?', beschrijving: 'Moreel vakmanschap is geen eenmalige prestatie. Het vraagt volharding — koers houden in tijd en tegenslag, ook als de druk toeneemt.', flowLabel: 'Integriteit & volharding', tools: ['Morele Spiegel', 'Koers Houden', 'Leergang Moreel Leiderschap (binnenkort)'] }
    ],
    bieden: {
      titel: 'Wat de community biedt',
      items: [
        { icon: 'Upload', titel: 'Jouw materialen', tekst: 'Deel werkbladen, casuïstiek en tools. Getagd op modelstap. Drie niveaus: Concept, Getest, Aanbevolen.' },
        { icon: 'Users', titel: 'Online sessies', tekst: 'Elke zes weken een gezamenlijke sessie. Altijd opening met een gesprekskaart. Altijd een open vraag die je meeneemt.' },
        { icon: 'Compass', titel: 'MAPS Trilogie', tekst: 'Een interactieve morele reis in drie delen: ontdek je waarden, oefen morele dilemma\'s en formuleer een persoonlijk actieplan.', url: 'https://moral-maps.vercel.app', linkLabel: 'Open MAPS Trilogie →' }
      ]
    },
    fundament: {
      titel: 'Over het fundament',
      kernzin: 'Moreel vakmanschap betekent: blijven kijken, blijven voelen, blijven wegen, blijven handelen en koers houden — ook wanneer iets op het spel staat. Maar moreel vakmanschap betekent ook: durven terugkeren. Wie goed handelt, twijfelt onderweg. Heb ik het wel goed gezien? Klopt mijn gevoel, of is het iets anders? Heb ik te snel gewogen? Die terugkeer is geen falen — het is waar de praktijk zit.',
      linksTitel: 'Het model',
      linksTekst: 'Het Model Moreel Vakmanschap is ontwikkeld vanuit het Lectoraat Ethisch Werken van Fontys Hogescholen. Het is gebaseerd op het werk van Karssing, Rest, Biesta en Aristoteles\' concept van phronesis — praktische wijsheid die je ontwikkelt door te doen, te reflecteren en te volhouden.',
      rechtsTitel: 'Biesta\'s gedachtegoed',
      rechtsTekst: 'Gert Biesta waarschuwt voor learnification — het reduceren van onderwijs tot meetbare leeruitkomsten. Deze community gelooft dat morele vorming niet uit een handboek komt. Ze biedt geen oplossingen. Ze biedt ruimte — voor de vragen die blijven, voor de ontmoeting die vormt.'
    },
    aanmelden: {
      titel: 'Doe mee',
      subtitel: 'Word onderdeel van de community',
      hint: 'Iedereen die met ethiek en moreel vakmanschap bezig is, is welkom. Je hoeft geen les te geven om mee te doen. Meedoen kost niets.',
      voornaamLabel: 'Voornaam',
      achternaamLabel: 'Achternaam',
      emailLabel: 'E-mailadres',
      organisatieLabel: 'Organisatie (optioneel)',
      vraagLabel: 'Wat brengt je hier? (optioneel)',
      vraagHint: 'Bijvoorbeeld: je werk, een vraag waar je mee zit, of wat je hoopt te vinden.',
      nieuwsbriefLabel: 'Ja, stuur mij ook de nieuwsbrief. Afmelden kan altijd.',
      privacy: 'We gebruiken je gegevens alleen om contact met je te houden over de community.',
      verplicht: 'Velden met * zijn verplicht.',
      knop: 'Meld mij aan',
      bezig: 'Bezig met versturen…',
      geluktTitel: 'Je bent aangemeld',
      geluktTekst: 'Bedankt! Je aanmelding is binnen.',
      foutTekst: 'Het versturen is niet gelukt. Probeer het later nog eens, of meld je aan per e-mail.',
      mailKnop: 'Aanmelden per e-mail',
      emailSubject: 'Aanmelding Community Moreel Vakmanschap',
      emailTo: 'r.vodde@fontys.nl',
    },
    footer: {
      kernzin: 'Moreel vakmanschap betekent: blijven kijken, blijven voelen, blijven wegen, blijven handelen en koers houden — ook wanneer iets op het spel staat. Maar moreel vakmanschap betekent ook: durven terugkeren. Wie goed handelt, twijfelt onderweg. Heb ik het wel goed gezien? Klopt mijn gevoel, of is het iets anders? Heb ik te snel gewogen? Die terugkeer is geen falen — het is waar de praktijk zit.',
      lectoraat: 'Lectoraat Ethisch Werken — Fontys Hogescholen',
      contact: 'r.vodde@fontys.nl'
    },
    stapKaart: {
      tools: 'Tools'
    },
    worksheets_supertitle: 'STAP 1 — ZIEN',
    worksheets_title: 'Werkbladen — Gnōthi seauton · Ken uzelf',
    worksheets_subtitle: 'Elf werkbladen voor zelfonderzoek en professionele identiteit',
    worksheets_download: 'Download werkblad (.docx)',
    worksheets_download_nl: '🇳🇱 Download werkblad (.docx)',
    worksheets_download_en: '🇬🇧 Download worksheet (.docx)',
    worksheets_badge: 'Aanbevolen',
    worksheets_wegen_supertitle: 'STAP 3 — WEGEN',
    worksheets_wegen_title: 'Werkblad — Moreel Beraad',
    worksheets_wegen_subtitle: 'Samen wegen, redeneren en tot een verdedigbare conclusie komen',
    gesprekskaart: {
      bekijk: 'Bekijk kaart',
      downloadPdf: 'Download PDF',
      downloadTeaserSet: 'Download de volledige teaser-set (Word)',
      teaserBadge: 'Voorbeeld',
      reflectieLabel: 'Reflectie',
      moeilijkheidLabel: 'Complexiteit',
      complexiteitLabels: {
        micro: '★☆☆ Micro — persoonlijke keuze',
        meso: '★★☆ Meso — organisatorisch dilemma',
        macro: '★★★ Macro — systemisch dilemma',
      },
      complexiteitTooltips: {
        micro: 'Conflict tussen twee waarden op individueel niveau, gevolgen direct zichtbaar.',
        meso: 'Spanning tussen persoonlijke waarden en de regels, cultuur of belangen van een organisatie. Meerdere stakeholders.',
        macro: 'Wetgeving, politiek, cultuur en mensenrechten kruisen elkaar. Geen eenduidig antwoord, gevolgen onzeker of onomkeerbaar.',
      },
      complexiteitAttributie: 'Driedeling micro/meso/macro: werkdefinitie Lectoraat Ethisch Werken, geïnspireerd op Meijer (2023).',
      taalniveauLabel: 'Taalniveau',
      woordenLabel: '{count} woorden',
      filters: {
        reeks: 'Reeks',
        set: 'Reeks',
        categorie: 'Thema',
        moeilijkheid: 'Complexiteit',
        taalniveau: 'Taalniveau casus',
        zoek: 'Zoeken',
        zoekPlaceholder: 'Titel of trefwoord…',
        all: 'Alle',
        reset: 'Filters wissen',
        showing: '{count} van {total} kaarten',
        empty: 'Geen kaarten gevonden met deze filters.',
        setLabels: {
          'morele-moed-teaser': 'Morele Moed (teaser)',
          burgerschap: 'Burgerschap',
          bestuurskunde: 'Bestuurskunde',
          'dl-compleet-a5': 'Dagelijks leven (compleet)',
          'onderwijs-v3': 'Onderwijs',
          'hoger-onderwijs-v3': 'Hoger Onderwijs',
          'hbo-docenten-v3': 'Hoger Onderwijs',
          'werk-v3': 'Werk',
          'social-media-v3': 'Social media',
          'neurodivergentie-v3': 'Neurodivergentie',
          'mensen-met-een-beperking-v3': 'Mensen met een beperking',
          'toegepaste-psychologie-v3': 'Toegepaste psychologie',
          'management-v3': 'Management',
          'gender-en-seksualiteit-v3': 'Gender en seksualiteit',
          'afkomst-v3': 'Afkomst',
          'studentenleven-v3': 'Studentenleven',
          'diversiteit-in-de-zorg-v3': 'Diversiteit in de zorg',
          'learning-lab-v3': 'Learning Lab',
          'lobbyisten-en-deelstaten-v3': 'Lobbyisten en deelstaten',
          'leiderschapsstijlen-v3': 'Leiderschapsstijlen',
          'technologie-en-psychologie-v3': 'Technologie en psychologie',
          'passende-zorg': 'Passende zorg',
          'nucleaire-geneeskunde': 'Passende zorg (nucleaire geneeskunde)',
          onderzoeksintegriteit: 'Onderzoeksintegriteit',
          'praktijkschok-hrm': 'Praktijkschok HRM',
          'etz-passende-zorg': 'Passende zorg',
        },
        categorieLabels: {
          'dagelijks-leven': 'Dagelijks leven',
          werk: 'Werk',
          duurzaamheid: 'Duurzaamheid',
          'diversiteit-inclusie': 'Diversiteit & inclusie',
          'social-media': 'Social media',
          studentenleven: 'Studentenleven',
          zorg: 'Zorg',
          'passende-zorg': 'Passende zorg',
          'nucleaire-geneeskunde': 'Passende zorg',
          onderzoeksintegriteit: 'Onderzoeksintegriteit',
          onderwijs: 'Onderwijs',
          'hoger-onderwijs': 'Hoger Onderwijs',
          'hbo-docenten': 'Hoger Onderwijs',
          neurodivergentie: 'Neurodivergentie',
          'mensen-met-een-beperking': 'Mensen met een beperking',
          'toegepaste-psychologie': 'Toegepaste psychologie',
          management: 'Management',
          'gender-en-seksualiteit': 'Gender en seksualiteit',
          afkomst: 'Afkomst',
          'diversiteit-in-de-zorg': 'Diversiteit in de zorg',
          'learning-lab': 'Learning Lab',
          'lobbyisten-en-deelstaten': 'Lobbyisten en deelstaten',
          leiderschapsstijlen: 'Leiderschapsstijlen',
          'technologie-en-psychologie': 'Technologie en psychologie',
          overheid: 'Overheid',
          hrm: 'HRM',
          burgerschap: 'Burgerschap',
          bestuurskunde: 'Bestuurskunde',
          'etz-passende-zorg': 'Passende zorg',
        },
      },
      sluit: 'Sluit',
      stapLabel: 'Stap',
      instructie: 'Bespreek deze vraag met elkaar. Er is geen goed antwoord — alleen een echte ontmoeting.',
      stapVerbinding: 'Deze kaart hoort bij stap {nummer} — {naam}: {kernvraag}',
      pdfHeader: 'Community Moreel Vakmanschap',
      pdfFooter: '© Fontys Hogescholen — Lectoraat Ethisch Werken'
    },
    bibliotheek: {
      stap1: {
        gesprekskaarten_titel: 'Gesprekskaarten — Dagelijks Leven',
        kaarten: [
          { id: 'GK_01', categorie: 'Dagelijks Leven', vraag: 'Wat gebeurt hier echt — en wat zie ik nog niet?' },
          { id: 'GK_02', categorie: 'Dagelijks Leven', vraag: 'Welke details wijs ik over het hoofd — en waarom?' },
          { id: 'GK_03', categorie: 'Dagelijks Leven', vraag: 'Wie is hier het meest kwetsbaar — en zie ik dat?' }
        ]
      },
      stap2: {
        titel: 'Werkbladen & Tools',
        comingSoon: 'Hier komen binnenkort materialen voor stap 2 — Voelen. Wil je bijdragen? Meld je aan als lid.'
      },
      stap3: {
        gesprekskaarten_titel: "Gesprekskaarten — Morele Dilemma's",
        kaarten: [
          { id: 'GK_W01', categorie: 'Professionele praktijk', vraag: 'Wat botst hier — en wie draagt welke verantwoordelijkheid?' },
          { id: 'GK_W02', categorie: 'Professionele praktijk', vraag: 'Welke waarden staan op het spel — en voor wie?' },
          { id: 'GK_W03', categorie: 'Professionele praktijk', vraag: 'Wat is de meest verdedigbare koers — ook als die ongemakkelijk is?' }
        ]
      },
      stap4: {
        titel: 'Werkbladen & Tools',
        gesprekskaarten_titel: 'Gesprekskaarten — Morele Moed in de Praktijk',
        comingSoon: 'Meer kaartensets volgen. Wil je bijdragen? Meld je aan als lid.'
      },
      stap5: {
        titel: 'Werkbladen & Tools',
        gesprekskaarten_titel: 'Gesprekskaarten — Koers Houden',
        comingSoon: 'Hier komen binnenkort materialen voor stap 5 — Volhouden. Wil je bijdragen? Meld je aan als lid.'
      }
    },
    overPagina: {
      label: 'Over het project',
      titel: 'Community Moreel Vakmanschap',
      subtitel: 'Een co-creatieplatform voor ethiekonderwijs in het HBO en WO',
      secties: [
        {
          titel: 'Waarom dit nodig is',
          alineaas: [
            'Ethiek verdwijnt in het HBO onder druk van toetsing en leerstofoverdracht. Gert Biesta noemt dit learnification: onderwijs gereduceerd tot meetbare leeruitkomsten. Het gevolg is dat professionals de arbeidsmarkt betreden met kennis óver ethiek, maar zonder het vermogen moreel te handelen wanneer er echt iets op het spel staat.',
            'Docenten die hieraan willen werken, doen dat nu grotendeels alleen. Er is geen gedeelde taal, geen gedeelde gereedschapskist, geen gemeenschap.',
            'Dat willen wij veranderen.'
          ]
        },
        {
          titel: 'Het Model Moreel Vakmanschap',
          alineaas: [
            'Vanuit het Lectoraat Ethisch Werken van Fontys Hogescholen is het Model Moreel Vakmanschap ontwikkeld: een cyclisch model van vijf stappen dat beschrijft hoe professionals moreel handelen in de praktijk.'
          ],
          stappen: [
            { naam: 'Zien', vraag: 'Wat gebeurt hier echt?', beschrijving: 'Je herkent dat er iets moreel speelt. Zien is de eerste stap — en de meest onderschatte.', label: 'Bewustwording' },
            { naam: 'Voelen', vraag: 'Waar krijg ik morele buikpijn van?', beschrijving: 'Voordat je gaat redeneren, voel je al iets. Dat gevoel is geen ruis — het is morele informatie.', label: 'Innerlijk kompas' },
            { naam: 'Wegen', vraag: 'Wat botst hier allemaal?', beschrijving: 'Waarden, belangen, verantwoordelijkheden, context. Moreel wegen is geen berekening — het is een zorgvuldige afweging.', label: 'Morele afweging' },
            { naam: 'Handelen', vraag: 'Wat vraagt dit van mij?', beschrijving: 'Je doet iets met je morele oordeel. Dat vraagt moed — de bereidheid om te staan voor wat juist is.', label: 'Morele moed' },
            { naam: 'Volhouden', vraag: 'Welke koers wil ik blijven houden?', beschrijving: 'Moreel vakmanschap is geen eenmalige prestatie. Het vraagt volharding — koers houden in tijd en tegenslag.', label: 'Integriteit & volharding' }
          ],
          naStappen: 'In het centrum staat de gesprekskaart: een morele situatie uit de praktijk die alle vijf stappen tegelijk activeert. Het model is gebaseerd op het werk van James Rest, Edgar Karssing en Aristoteles\' concept van phronesis — praktische wijsheid die je ontwikkelt door te doen, te reflecteren en te volhouden.'
        },
        {
          titel: 'De community als co-creatieplatform',
          alineaas: [
            'De Community Moreel Vakmanschap brengt docenten en onderzoekers van HBO en WO samen — nationaal en internationaal. Geen conferentie, geen kennisoverdracht van experts naar ontvangers, maar co-creatie: samen tools en werkvormen ontwikkelen, getagd per modelstap, gedeeld via een open platform.',
            'Bijdragen hebben drie niveaus: 🌱 Concept — pas geprobeerd, ter inspiratie · ✅ Getest — minimaal één keer gebruikt in de onderwijspraktijk · ⭐ Aanbevolen — positief beoordeeld door meerdere leden.',
            'Elke zes weken komen we online samen — 90 minuten, altijd geopend met een gesprekskaart, altijd afgesloten met een open vraag die je meeneemt.'
          ]
        },
        {
          titel: 'Fundament: Biesta\'s zwakke pedagogiek',
          alineaas: [
            'Deze community is ontworpen tégen learnification. Geen scoreborden, geen gamification, geen kant-en-klare antwoorden.',
            'Gert Biesta pleit voor zwakke pedagogiek: ruimte laten voor het onverwachte, het moeilijke, het echte. Elke sessie eindigt niet met conclusies maar met een vraag. De gesprekskaart heeft geen goed antwoord — alleen een echte ontmoeting.',
            'Biesta noemt onderwijs een mooi risico: je weet niet wat er groeit als je mensen samenbrengt rond morele vorming. Dat is geen zwakte van deze community — dat is precies de bedoeling.'
          ]
        }
      ]
    },
    maker: {
      label: 'De maker',
      titel: 'Richard Voddé',
      alineas: [
        'Richard Voddé is docent en onderzoeker Ethisch Werken aan Fontys Hogescholen in Tilburg. Als Comenius Senior Fellow werkt hij aan de vraag hoe ethiekonderwijs in het hoger beroepsonderwijs werkelijk vormt — niet alleen informeert.',
        'Hij ontwikkelde het Model Moreel Vakmanschap en de bijbehorende gesprekskaartenmethodiek, en bouwt daaromheen een Community of Practice voor docenten en onderzoekers bij hogescholen en universiteiten in Nederland en daarbuiten. Zijn klankbordgroep bestaat uit collega\'s bij HAN, Avans en Hogeschool Utrecht. Internationaal werkt hij samen met universitaire partners via het HEROES-project.',
      ],
      contact: 'lectoraatethischwerken@fontys.nl',
      contactLabel: 'Neem contact op',
    },
    visie: {
      label: 'De drijfveer',
      titel: 'Waarom dit project bestaat',
      alineas: [
        'Ethiek verdwijnt in het hoger onderwijs onder druk van toetsing en leerstofoverdracht. Studenten leren wat goed is — maar worden onvoldoende voorbereid op de weerbarstige werkelijkheid waarbij echt iets op het spel staat.',
        'Mijn overtuiging is dat mensen effectiever worden aangesproken via een praktijkverhaal dan via theoretische principes. Morele oordeelsvorming ontstaat niet in een college — ze ontstaat in confrontatie met echte situaties, in gesprek met anderen die anders kiezen.',
        'Dit project is de concrete vertaling van die visie. Het gaat niet om kennis óver ethiek, maar om morele veerkracht: het vermogen om te blijven kijken, voelen, wegen en handelen — ook wanneer iets op het spel staat. En om de ruggengraat te ontwikkelen om daarnaar te handelen, als het erop aankomt.',
      ],
      citaat: 'Morele littekens — de langdurige impact van onvoldoende onderbouwde keuzes — zijn te voorkomen. Dat is wat mij drijft.',
    },
  },

  en: {
    meta: {
      title: 'Community Moral Craftsmanship',
      description: 'Community Moral Craftsmanship: a community of practitioners in ethics education.'
    },
    nav: {
      model: 'The Model',
      bieden: 'What we offer',
      gesprekskaarten: 'Conversation Cards',
      bibliotheek: 'Library',
      zoeken: 'Search',
      over: 'About',
      aanmelden: 'Join us'
    },
    hero: {
      label: 'Community',
      titel: 'Moral Craftsmanship',
      subtitel: 'A community of practitioners in ethics education',
      intro: 'Welcome to the platform of a growing community of educators and researchers who believe that ethics education is more than the transfer of knowledge. Moral formation requires real encounter, real dilemmas, and real conversation.',
      cta: 'Join us'
    },
    model: {
      titel: 'The Model of Moral Craftsmanship',
      subtitel: 'Click a step to read more',
      kern: 'CORE',
      kernSub: 'Conversation Cards',
      kernTekst: 'Moral situations from practice',
      driedelingIntro:
        'Materials in this community — conversation cards and worksheets — use the micro, meso and macro distinction (★☆☆ to ★★★) to order dilemmas.',
    },
    driedeling: {
      inspiratie:
        'The micro – meso – macro distinction is a working definition of the Lectoraat Ethisch Werken (Fontys), inspired by the work of Kim Meijer (2023).',
      apaLead: 'Meijer, K. (2023). ',
      apaTitle: 'Impossible and inevitable: Reconstructing the critique of business ethics',
      apaTail: ' [Doctoral dissertation, Tilburg University]. Ridderprint BV.',
    },
    stappen: [
      { nummer: 1, naam: 'Seeing', kernvraag: 'What is really happening?', beschrijving: 'You recognise that something moral is at play. Not every situation is a dilemma — but some demand attention. Seeing is the first step of moral craftsmanship.', flowLabel: 'Awareness', tools: ['Conversation Cards', 'Moral Dictionary', 'Worksheets'] },
      { nummer: 2, naam: 'Feeling', kernvraag: 'Where do I feel moral discomfort?', beschrijving: 'Before you start reasoning, you already feel something. Unease, doubt, a gut feeling. That feeling is not noise — it is moral information.', flowLabel: 'Inner compass', tools: ['Wheel of Moral Fortune'] },
      { nummer: 3, naam: 'Weighing', kernvraag: 'What is in conflict here?', beschrijving: 'What is at odds here? Values, interests, responsibilities, context. Moral weighing is not a calculation — it is a careful consideration of what is truly at stake.', flowLabel: 'Moral deliberation', tools: ['Moral Deliberation', 'Mirror of Trust', 'Moral Litmus Test'] },
      { nummer: 4, naam: 'Acting', kernvraag: 'What does this ask of me?', beschrijving: 'You act on your moral judgement. That requires courage — the willingness to stand for what is right, even when it is uncomfortable.', flowLabel: 'Moral courage', tools: ['Moral Courage', 'MAPS Trilogy'] },
      { nummer: 5, naam: 'Persisting', kernvraag: 'Which course do I want to hold?', beschrijving: 'Moral craftsmanship is not a one-time achievement. It requires perseverance — holding the course in time and adversity, even when pressure increases.', flowLabel: 'Integrity & perseverance', tools: ['Moral Mirror', 'Holding Course', 'Leadership in Moral Quality (coming soon)'] }
    ],
    bieden: {
      titel: 'What the community offers',
      items: [
        { icon: 'Upload', titel: 'Your materials', tekst: 'Share worksheets, case studies and tools. Tagged by model step. Three levels: Concept, Tested, Recommended.' },
        { icon: 'Users', titel: 'Online sessions', tekst: 'Every six weeks a joint session. Always opened with a conversation card. Always a closing question to take with you.' },
        { icon: 'Compass', titel: 'MAPS Trilogy', tekst: 'An interactive moral journey in three parts: discover your values, practice moral dilemmas and formulate a personal action plan. (Currently available in Dutch only — English version in development.)' }
      ]
    },
    fundament: {
      titel: 'About the foundation',
      kernzin: 'Moral craftsmanship means: continuing to see, to feel, to weigh, to act, and to hold course — even when something is at stake. But moral craftsmanship also means: daring to go back. Those who act well doubt along the way. Did I really see this clearly? Is this feeling accurate, or something else? Did I weigh too quickly? That return is not failure — it is where the practice lives.',
      linksTitel: 'The model',
      linksTekst: 'The Model of Moral Craftsmanship was developed by the Research Group on Ethical Practice at Fontys University of Applied Sciences. It is grounded in the work of Karssing, Rest, Biesta and Aristotle\'s concept of phronesis — practical wisdom developed through action, reflection and perseverance.',
      rechtsTitel: 'Biesta\'s thinking',
      rechtsTekst: 'Gert Biesta warns against learnification — the reduction of education to measurable learning outcomes. This community believes that moral formation does not come from a textbook. It offers no solutions. It offers space — for the questions that remain, for the encounter that forms.'
    },
    aanmelden: {
      titel: 'Join us',
      subtitel: 'Become part of the community',
      hint: 'Everyone engaged with ethics and moral craftsmanship is welcome. You do not need to be a teacher to join. Taking part is free.',
      voornaamLabel: 'First name',
      achternaamLabel: 'Last name',
      emailLabel: 'Email address',
      organisatieLabel: 'Organisation (optional)',
      vraagLabel: 'What brings you here? (optional)',
      vraagHint: 'For example: your work, a question on your mind, or what you hope to find.',
      nieuwsbriefLabel: 'Yes, send me the newsletter as well. You can unsubscribe at any time.',
      privacy: 'We only use your details to keep in touch with you about the community.',
      verplicht: 'Fields marked * are required.',
      knop: 'Sign me up',
      bezig: 'Sending…',
      geluktTitel: 'You are signed up',
      geluktTekst: 'Thank you! We have received your registration.',
      foutTekst: 'Sending did not work. Please try again later, or sign up by email.',
      mailKnop: 'Sign up by email',
      emailSubject: 'Registration Community Moral Craftsmanship',
      emailTo: 'r.vodde@fontys.nl',
    },
    footer: {
      kernzin: 'Moral craftsmanship means: continuing to see, to feel, to weigh, to act, and to hold course — even when something is at stake. But moral craftsmanship also means: daring to go back. Those who act well doubt along the way. Did I really see this clearly? Is this feeling accurate, or something else? Did I weigh too quickly? That return is not failure — it is where the practice lives.',
      lectoraat: 'Research Group on Ethical Practice — Fontys University of Applied Sciences',
      contact: 'r.vodde@fontys.nl'
    },
    stapKaart: {
      tools: 'Tools'
    },
    worksheets_supertitle: 'STEP 1 — SEEING',
    worksheets_title: 'Worksheets — Gnōthi seauton · Know Yourself',
    worksheets_subtitle: 'Eleven worksheets for self-inquiry and professional identity',
    worksheets_download: 'Download worksheet (.docx)',
    worksheets_download_nl: '🇳🇱 Download werkblad (.docx)',
    worksheets_download_en: '🇬🇧 Download worksheet (.docx)',
    worksheets_badge: 'Recommended',
    worksheets_wegen_supertitle: 'STEP 3 — WEIGHING',
    worksheets_wegen_title: 'Worksheet — Moral Deliberation',
    worksheets_wegen_subtitle: 'Weighing together, reasoning and reaching a defensible conclusion',
    gesprekskaart: {
      bekijk: 'View card',
      downloadPdf: 'Download PDF',
      downloadTeaserSet: 'Download the full teaser set (PDF)',
      teaserBadge: 'Sample',
      reflectieLabel: 'Reflection',
      moeilijkheidLabel: 'Complexity',
      complexiteitLabels: {
        micro: '★☆☆ Micro — direct, personal choice',
        meso: '★★☆ Meso — organisational dilemma',
        macro: '★★★ Macro — systemic dilemma',
      },
      complexiteitTooltips: {
        micro: 'Conflict between two values at individual level, consequences immediately visible.',
        meso: 'Tension between personal values and the rules, culture or interests of an organisation. Multiple stakeholders.',
        macro: 'Legislation, politics, culture and human rights intersect. No clear answer, consequences uncertain or irreversible.',
      },
      complexiteitAttributie: 'Micro/meso/macro distinction: working definition Lectoraat Ethisch Werken, inspired by Meijer (2023).',
      taalniveauLabel: 'Language level',
      woordenLabel: '{count} words',
      filters: {
        reeks: 'Set',
        set: 'Set',
        categorie: 'Theme',
        moeilijkheid: 'Complexity',
        taalniveau: 'Case language level',
        zoek: 'Search',
        zoekPlaceholder: 'Title or keyword…',
        all: 'All',
        reset: 'Clear filters',
        showing: '{count} of {total} cards',
        empty: 'No cards match these filters.',
        setLabels: {
          'morele-moed-teaser': 'Moral Courage (teaser)',
          burgerschap: 'Citizenship',
          bestuurskunde: 'Public administration',
          'dl-compleet-a5': 'Daily life (full set)',
          'onderwijs-v3': 'Education',
          'hoger-onderwijs-v3': 'Higher Education',
          'hbo-docenten-v3': 'Higher Education',
          'werk-v3': 'Work',
          'social-media-v3': 'Social media',
          'neurodivergentie-v3': 'Neurodivergence',
          'mensen-met-een-beperking-v3': 'People with disabilities',
          'toegepaste-psychologie-v3': 'Applied psychology',
          'management-v3': 'Management',
          'gender-en-seksualiteit-v3': 'Gender and sexuality',
          'afkomst-v3': 'Origin',
          'studentenleven-v3': 'Student life',
          'diversiteit-in-de-zorg-v3': 'Diversity in healthcare',
          'learning-lab-v3': 'Learning Lab',
          'lobbyisten-en-deelstaten-v3': 'Lobbyists and member states',
          'leiderschapsstijlen-v3': 'Leadership styles',
          'technologie-en-psychologie-v3': 'Technology and psychology',
          'passende-zorg': 'Appropriate care',
          'nucleaire-geneeskunde': 'Appropriate care (nuclear medicine)',
          onderzoeksintegriteit: 'Research integrity',
          'praktijkschok-hrm': 'Praktijkschok HR',
          'etz-passende-zorg': 'Appropriate care',
        },
        categorieLabels: {
          'dagelijks-leven': 'Daily life',
          werk: 'Work',
          duurzaamheid: 'Sustainability',
          'diversiteit-inclusie': 'Diversity & inclusion',
          'social-media': 'Social media',
          studentenleven: 'Student life',
          zorg: 'Healthcare',
          'passende-zorg': 'Appropriate care',
          'nucleaire-geneeskunde': 'Appropriate care',
          onderzoeksintegriteit: 'Research integrity',
          onderwijs: 'Education',
          'hoger-onderwijs': 'Higher Education',
          'hbo-docenten': 'Higher Education',
          neurodivergentie: 'Neurodivergence',
          'mensen-met-een-beperking': 'People with disabilities',
          'toegepaste-psychologie': 'Applied psychology',
          management: 'Management',
          'gender-en-seksualiteit': 'Gender and sexuality',
          afkomst: 'Origin',
          'diversiteit-in-de-zorg': 'Diversity in healthcare',
          'learning-lab': 'Learning Lab',
          'lobbyisten-en-deelstaten': 'Lobbyists and member states',
          leiderschapsstijlen: 'Leadership styles',
          'technologie-en-psychologie': 'Technology and psychology',
          overheid: 'Public sector',
          hrm: 'HR',
          burgerschap: 'Citizenship',
          bestuurskunde: 'Public administration',
          'etz-passende-zorg': 'Appropriate care',
        },
      },
      sluit: 'Close',
      stapLabel: 'Step',
      instructie: 'Discuss this question together. There is no right answer — only a real encounter.',
      stapVerbinding: 'This card belongs to step {nummer} — {naam}: {kernvraag}',
      pdfHeader: 'Community Moreel Vakmanschap',
      pdfFooter: '© Fontys Hogescholen — Lectoraat Ethisch Werken'
    },
    bibliotheek: {
      stap1: {
        gesprekskaarten_titel: 'Conversation Cards — Daily Life',
        kaarten: [
          { id: 'GK_01', categorie: 'Daily Life', vraag: 'What is really happening here — and what am I not seeing yet?' },
          { id: 'GK_02', categorie: 'Daily Life', vraag: 'Which details am I overlooking — and why?' },
          { id: 'GK_03', categorie: 'Daily Life', vraag: 'Who is most vulnerable here — and do I see that?' }
        ]
      },
      stap2: {
        titel: 'Worksheets & Tools',
        comingSoon: 'Materials for Step 2 — Feeling are coming soon. Want to contribute? Join the community.'
      },
      stap3: {
        gesprekskaarten_titel: 'Conversation Cards — Moral Dilemmas',
        kaarten: [
          { id: 'GK_W01', categorie: 'Professional Practice', vraag: 'What is in conflict here — and who bears which responsibility?' },
          { id: 'GK_W02', categorie: 'Professional Practice', vraag: 'Which values are at stake — and for whom?' },
          { id: 'GK_W03', categorie: 'Professional Practice', vraag: 'What is the most defensible course — even when it is uncomfortable?' }
        ]
      },
      stap4: {
        titel: 'Worksheets & Tools',
        gesprekskaarten_titel: 'Conversation Cards — Moral Courage in Practice',
        comingSoon: 'More card sets are coming. Want to contribute? Join the community.'
      },
      stap5: {
        titel: 'Worksheets & Tools',
        gesprekskaarten_titel: 'Conversation Cards — Holding Course',
        comingSoon: 'Materials for Step 5 — Persisting are coming soon. Want to contribute? Join the community.'
      }
    },
    overPagina: {
      label: 'About the project',
      titel: 'Community Moral Craftsmanship',
      subtitel: 'A co-creation platform for ethics education in higher education',
      secties: [
        {
          titel: 'Why this matters',
          alineaas: [
            'Ethics is disappearing in higher education under the pressure of assessment and content delivery. Gert Biesta calls this learnification: education reduced to measurable learning outcomes. The result is that professionals enter the labour market with knowledge about ethics, but without the ability to act morally when something is truly at stake.',
            'Teachers who want to work on this are currently doing so largely alone. There is no shared language, no shared toolkit, no community.',
            'We want to change that.'
          ]
        },
        {
          titel: 'The Model of Moral Craftsmanship',
          alineaas: [
            'The Research Group on Ethical Practice at Fontys University of Applied Sciences developed the Model of Moral Craftsmanship: a cyclical model of five steps that describes how professionals act morally in practice.'
          ],
          stappen: [
            { naam: 'Seeing', vraag: 'What is really happening?', beschrijving: 'You recognise that something moral is at play. Seeing is the first step — and the most underestimated.', label: 'Awareness' },
            { naam: 'Feeling', vraag: 'Where do I feel moral discomfort?', beschrijving: 'Before you start reasoning, you already feel something. That feeling is not noise — it is moral information.', label: 'Inner compass' },
            { naam: 'Weighing', vraag: 'What is in conflict here?', beschrijving: 'Values, interests, responsibilities, context. Moral weighing is not a calculation — it is a careful consideration.', label: 'Moral deliberation' },
            { naam: 'Acting', vraag: 'What does this ask of me?', beschrijving: 'You act on your moral judgement. That requires courage — the willingness to stand for what is right.', label: 'Moral courage' },
            { naam: 'Persisting', vraag: 'Which course do I want to hold?', beschrijving: 'Moral craftsmanship is not a one-time achievement. It requires perseverance — holding the course in adversity.', label: 'Integrity & perseverance' }
          ],
          naStappen: 'At the centre is the conversation card: a moral situation from practice that activates all five steps at once. The model is based on the work of James Rest, Edgar Karssing and Aristotle\'s concept of phronesis — practical wisdom that develops through doing, reflecting and persisting.'
        },
        {
          titel: 'The community as a co-creation platform',
          alineaas: [
            'The Community of Moral Craftsmanship brings together teachers and researchers from universities of applied sciences and research universities — nationally and internationally. Not a conference, not knowledge transfer from experts to recipients, but co-creation: developing tools and educational formats together, tagged by model step, and shared through an open platform.',
            'Contributions have three levels: 🌱 Concept — newly tried, for inspiration · ✅ Tested — used at least once in educational practice · ⭐ Recommended — positively reviewed by several members.',
            'Every six weeks we meet online — 90 minutes, always opened with a conversation card, always closed with an open question to take with you.'
          ]
        },
        {
          titel: 'Foundation: Biesta\'s weak pedagogy',
          alineaas: [
            'This community is designed against learnification. No scoreboards, no gamification, no ready-made answers.',
            'Gert Biesta argues for weak pedagogy: leaving room for the unexpected, the difficult, the real. Each session ends not with conclusions but with a question. The conversation card has no right answer — only a genuine encounter.',
            'Biesta calls education a beautiful risk: you do not know what will grow when you bring people together around moral formation. That is not a weakness of this community — it is exactly the point.'
          ]
        }
      ]
    },
    maker: {
      label: 'The author',
      titel: 'Richard Voddé',
      alineas: [
        'Richard Voddé is a lecturer and researcher in Ethical Practice at Fontys University of Applied Sciences in Tilburg, the Netherlands. As a Comenius Senior Fellow, he works on the question of how ethics education in higher professional education can genuinely shape people — not merely inform them.',
        'He developed the Model of Moral Craftsmanship and the conversation card methodology, and is building a Community of Practice for ethics educators at universities of applied sciences and research universities in the Netherlands and internationally. His advisory group includes colleagues at HAN, Avans, and Hogeschool Utrecht. He collaborates with international university partners through the HEROES project.',
      ],
      contact: 'lectoraatethischwerken@fontys.nl',
      contactLabel: 'Get in touch',
    },
    visie: {
      label: 'The conviction',
      titel: 'Why this project exists',
      alineas: [
        'In higher professional education, ethics is increasingly reduced to content delivery and assessment. Students learn what is right — but are rarely prepared for the messy reality of situations where something is genuinely at stake.',
        'My conviction is that people engage more deeply with a concrete story from practice than with theoretical principles. Moral judgement does not develop in a lecture — it develops through confrontation with real situations, in conversation with others who see things differently.',
        'This project is the concrete expression of that conviction. It is not about knowledge of ethics, but about moral resilience: the capacity to keep looking, feeling, weighing and acting — even when things are difficult. And to develop the backbone to act on that, when it counts.',
      ],
      citaat: 'Moral scars — the lasting impact of choices made without adequate grounding — are preventable. That is what drives this work.',
    },
  }
};

/** Ondersteunde sitetalen (HEROES: SV, CS, DA + NL/EN) */
export const SITE_TALEN = [
  { code: "nl", label: "NL" },
  { code: "en", label: "EN" },
  { code: "sv", label: "SV", beta: true },
  { code: "cs", label: "CS", beta: true },
  { code: "da", label: "DA", beta: true },
];

export const SITE_TAAL_CODES = SITE_TALEN.map((t) => t.code);

function mergeGesprekskaartUi(taal, baseGk) {
  const ui = gesprekskaartUiLocales[taal];
  const gk = getGesprekskaartStrings(taal);
  if (!ui) return baseGk;
  return {
    ...baseGk,
    ...ui,
    moeilijkheidLabel: gk.moeilijkheidLabel,
    complexiteitLabels: gk.complexiteitLabels,
    complexiteitTooltips: gk.complexiteitTooltips,
    complexiteitAttributie: gk.complexiteitAttributie,
  };
}

function mergeSiteOverlay(taal, base) {
  const overlay = siteContentLocales[taal];
  if (!overlay) return base;
  return {
    ...base,
    meta: { ...base.meta, ...overlay.meta },
    hero: { ...base.hero, ...overlay.hero },
    model: { ...base.model, ...overlay.model },
    stappen: overlay.stappen ?? base.stappen,
    fundament: overlay.fundament ?? base.fundament,
    overPagina: overlay.overPagina ?? base.overPagina,
    maker: overlay.maker ?? base.maker,
    visie: overlay.visie ?? base.visie,
    aanmelden: overlay.aanmelden ?? base.aanmelden,
    footer: overlay.footer ?? base.footer,
    stapKaart: overlay.stapKaart ?? base.stapKaart,
  };
}

/** Volledige siteteksten; SV/CS/DA krijgen vertaalde pagina-UI + EN-fallback voor rest */
export function getVertalingenForLocale(taal) {
  if (taal === "nl" || taal === "en") return vertalingen[taal];
  if (pageUiLocales[taal] || gesprekskaartUiLocales[taal]) {
    const base = mergeSiteOverlay(taal, vertalingen.en);
    return {
      ...base,
      gesprekskaart: mergeGesprekskaartUi(taal, vertalingen.en.gesprekskaart),
    };
  }
  return vertalingen.en;
}

/** UI-taal voor paginateksten (welkom, bibliotheek, …) */
export function getPageUiLang(taal) {
  if (taal === "nl" || taal === "en") return taal;
  if (pageUiLocales[taal]) return taal;
  return "en";
}

/** Bibliotheekmateriaal: alleen NL/EN beschikbaar */
export function getBibliotheekDataLang(taal) {
  return taal === "nl" ? "nl" : "en";
}

/** Haal gelokaliseerde pagina-inhoud op (NL/EN-map + SV/CS/DA in pageUiLocales) */
export function getLocalizedPageContent(nlEnMap, taal, localeKey) {
  if (nlEnMap[taal]) return nlEnMap[taal];
  const localized = pageUiLocales[taal]?.[localeKey];
  if (localized) return vulAanMetEngels(localized, nlEnMap.en);
  return nlEnMap.en;
}

function isGewoonObject(waarde) {
  return waarde !== null && typeof waarde === "object" && !Array.isArray(waarde);
}

/**
 * Vertaling (SV/CS/DA) aanvullen met de Engelse tekst waar een sleutel ontbreekt,
 * zodat een onvolledige vertaling nooit een lege pagina oplevert.
 */
function vulAanMetEngels(vertaald, engels) {
  if (!isGewoonObject(vertaald) || !isGewoonObject(engels)) return vertaald ?? engels;
  const resultaat = { ...engels };
  for (const [sleutel, waarde] of Object.entries(vertaald)) {
    resultaat[sleutel] = isGewoonObject(waarde) && isGewoonObject(engels[sleutel])
      ? vulAanMetEngels(waarde, engels[sleutel])
      : waarde;
  }
  return resultaat;
}

/** Kaartverhalen: alleen NL/EN beschikbaar — overige talen → EN */
export function getCardContentLang(taal) {
  return getBibliotheekDataLang(taal);
}

/** @deprecated Gebruik getPageUiLang voor UI of getBibliotheekDataLang voor materiaal */
export function getPageContentLang(taal) {
  return getPageUiLang(taal);
}

/** Routetaal: NL-routes vs EN-routes */
export function usesEnglishRoutes(taal) {
  return taal !== "nl";
}

const navItems = {
  nl: [
    { label: "Welkom", href: "/welkom" },
    { label: "Het Model", href: "/model" },
    { label: "Over ons", href: "/over" },
    { label: "Wat bieden we", href: "/aanbod" },
    { label: "Gesprekskaarten", href: "/gesprekskaarten" },
    { label: "Werkbladen", href: "/werkbladen" },
    { label: "Verhalen", href: "/verhalen" },
    { label: "Artikelen", href: "/artikelen" },
    { label: "Het veld", href: "/veld" },
    { label: "Apps", href: "/apps" },
    { label: "Woordenboek", href: "/woordenboek" },
    { label: "Bibliotheek", href: "/bibliotheek" },
    { label: "Zoeken", href: "/zoeken" },
    { label: "Aanmelden", href: "/aanmelden", knop: true },
  ],
  en: [
    { label: "Welcome", href: "/welcome" },
    { label: "The Model", href: "/model" },
    { label: "About", href: "/about" },
    { label: "What we offer", href: "/what-we-offer" },
    { label: "Conversation Cards", href: "/conversation-cards" },
    { label: "Worksheets", href: "/worksheets" },
    { label: "Stories", href: "/stories" },
    { label: "Articles", href: "/articles" },
    { label: "The field", href: "/field" },
    { label: "Apps", href: "/apps" },
    { label: "Dictionary", href: "/dictionary" },
    { label: "Library", href: "/library" },
    { label: "Search", href: "/search" },
    { label: "Join us", href: "/join", knop: true },
  ],
};

export function getNavItems(taal) {
  if (navItems[taal]) return navItems[taal];
  if (pageUiLocales[taal]?.navItems) return pageUiLocales[taal].navItems;
  return navItems.en;
}

const kernLines = {
  nl: { line1: "Morele situaties", line2: "uit de praktijk" },
  en: { line1: "Moral situations", line2: "from practice" },
};

export function getKernLines(taal) {
  if (kernLines[taal]) return kernLines[taal];
  return siteContentLocales[taal]?.kernLines ?? kernLines.en;
}