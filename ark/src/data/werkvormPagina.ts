import { SYSTEEM_NAAM, WERKVORM_NAAM, WERKVORM_VOLUIT } from '../config'
import { content } from '../lib/content'

const pitch =
  'Een superintelligent systeem beslist wie de laatste schuilplaats in mag, en jullie stellen het in. Vier fasen over kiezen, waarden en volhouden.'

export const werkvormPagina = {
  titel: `${WERKVORM_NAAM} – ${WERKVORM_VOLUIT}`,
  pitch,
  fiche: {
    doel: 'Studenten maken hun eigen waarden expliciet, toetsen die onder druk en leren de argumenten van anderen begrijpen.',
    doelgroep:
      'HBO-studenten (18+) in elke opleiding, en professionals in na- en bijscholing. Geen voorkennis van ethiek nodig.',
    groep: 'Teams van 4 tot 6. Een klas van ongeveer 30 werkt met 5 of 6 teams tegelijk.',
    duur: 'Middag: ca. 3 uur met pauze (alle vier de fasen). Twee lessen: 2 × 90 minuten. Compact: 2 uur (fase 1, 2 en 4).',
    benodigdheden:
      'Geprinte werkbladen (A4, dubbelzijdig), escalatiekaarten, digibord met de sessie-app of een gewone timer.',
    voorbereiding: '15 minuten: handleiding en veiligheidsparagraaf lezen, observatorrol voorbereiden.',
    model: 'Zien, Voelen en Wegen, Handelen, Volhouden.',
  },
  leerdoelen: [
    'eigen waarden formuleren, rangschikken en per waarde in één zin onderbouwen;',
    'onder tijdsdruk herkennen of hij of zij aan die waarden vasthoudt of herweegt;',
    'een keuze beargumenteren vanuit minstens twee ethische denkbrillen;',
    'een besluit nemen dat een eerdere eigen keuze terugdraait, en uitleggen hoe je dat vertelt;',
    'het argument van iemand die anders koos zo samenvatten dat die persoon zich erin herkent;',
    'terugkijken op vier fasen en benoemen welke waarde leidend bleef en welke verschoof.',
  ],
  verloop: [
    {
      fase: '1 De Laatste Poort',
      model: 'Zien',
      zin: `Oefenen met tien profielen en drie waarden vastleggen: de ${SYSTEEM_NAAM}-configuratie.`,
      beeld: 'fase-1.webp',
    },
    {
      fase: '2 Drukverlies',
      model: 'Voelen en Wegen',
      zin: `${SYSTEEM_NAAM} leest de configuratie terug, de klok loopt, en de groep kiest 10 uit 25.`,
      beeld: 'fase-2.webp',
    },
    {
      fase: '3 Het Gewicht van Namen',
      model: 'Handelen',
      zin: 'Commandant Reyes staat voor de deur; iemand moet plaatsmaken.',
      beeld: 'fase-3.webp',
    },
    {
      fase: '4 De Founders-selectie',
      model: 'Volhouden',
      zin: 'Tien pakken voor twaalf mensen: van overleven naar samenleven.',
      beeld: 'fase-4.webp',
    },
  ],
  gespreksleider: `Elke fase volgt vier stappen: eerst individueel, dan beargumenteren, dan begrip tonen, dan bespreken waar waarden botsen. De gespreksleider bewaakt die volgorde, leest de ${SYSTEEM_NAAM}-teksten vlak voor en bedient de app. De leerwinst zit in het gesprek, niet in een goede uitkomst.`,
  veiligheidIntro: `${WERKVORM_NAAM} gaat over keuzes op leven en dood. Lees vooraf de inhoudswaarschuwing voor. Wie niet wil kiezen, doet mee als observator. De nabespreking duurt minstens 15 minuten en wordt nooit overgeslagen. Bij de start spreek je twee signalen af: het stoplicht en de look-down.`,
  inhoudswaarschuwing: content.inhoudswaarschuwing,
  veiligheidsafspraken: content.veiligheidsafspraken,
  downloadsIntro: [
    'Werkbladen 1 tot en met 4, studentenversie (PDF en Word)',
    'Alle werkbladen in één document, studentenversie (PDF en Word)',
    'Docentenversie met docentnotities (PDF en Word)',
    'Docentenhandleiding met observatorformulier (PDF en Word)',
  ],
  sessieApp:
    'Start de sessie-app op het digibord. De app toont het verhaal per fase, bewaart de configuratie per team, heeft een timer en de vijf denkbrillen, en sluit af met de nabespreking. De app slaat niets op buiten je eigen browser.',
  verantwoording: {
    tekst: `${WERKVORM_NAAM} – ${WERKVORM_VOLUIT}, versie 5.4 (december 2026). Moreel Vakmanschap, moreelvakmanschap.nl. Licentie: CC BY-SA 4.0. Naamsvermelding: Richard Voddé, Moreel Vakmanschap. Tekst ontwikkeld met Claude, beelden met Adobe Firefly; inhoudelijk beoordeeld door de auteur.`,
    licentieUrl: 'https://creativecommons.org/licenses/by-sa/4.0/deed.nl',
    browserNote: 'De sessie-app slaat niets op buiten je eigen browser.',
  },
  terugkoppeling: `Heb je ${WERKVORM_NAAM} gegeven? Laat weten wat werkte en wat niet via e-mail.`,
  varianten: content.varianten,
}