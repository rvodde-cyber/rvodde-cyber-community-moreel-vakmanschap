import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import ConversationCardSection from '../components/ConversationCardSection'
import GesprekskaartenFilters, { EMPTY_FILTERS } from '../components/GesprekskaartenFilters'
import { stappen as basisStappen } from '../data/stappen'
import {
  TEASER_DOWNLOADS,
  filterCards,
  getAllCards,
  getFilterOptions,
  localizeCards,
} from '../data/gesprekskaarten'
import { WORK_FORMS_DOWNLOADS } from '../data/gesprekskaarten/constants'
import { getCardContentLang, getLocalizedPageContent, usesEnglishRoutes } from '../data/vertalingen'
import { useTaal } from '../context/TaalContext'
import { resolveDownloadHref } from '../lib/resolveDownloadHref'
import DriedelingBronvermelding from '../components/DriedelingBronvermelding'
import Zoekvenster from '../components/Zoekvenster'
import praktijkschokHrmMeta from '../data/gesprekskaarten/praktijkschok-hrm-meta.json'
import burgerschapMeta from '../data/gesprekskaarten/burgerschap-meta.json'
import bestuurskundeMeta from '../data/gesprekskaarten/bestuurskunde-meta.json'
import onderwijsMeta from '../data/gesprekskaarten/onderwijs-meta.json'
import hboDocentenMeta from '../data/gesprekskaarten/hbo-docenten-meta.json'
import werkMeta from '../data/gesprekskaarten/werk-meta.json'
import socialMediaMeta from '../data/gesprekskaarten/social-media-meta.json'
import neurodivergentieMeta from '../data/gesprekskaarten/neurodivergentie-meta.json'
import mensenMetEenBeperkingMeta from '../data/gesprekskaarten/mensen-met-een-beperking-meta.json'
import toegepastePsychologieMeta from '../data/gesprekskaarten/toegepaste-psychologie-meta.json'
import managementMeta from '../data/gesprekskaarten/management-meta.json'
import genderEnSeksualiteitMeta from '../data/gesprekskaarten/gender-en-seksualiteit-meta.json'
import afkomstMeta from '../data/gesprekskaarten/afkomst-meta.json'
import studentenlevenMeta from '../data/gesprekskaarten/studentenleven-meta.json'
import diversiteitInDeZorgMeta from '../data/gesprekskaarten/diversiteit-in-de-zorg-meta.json'
import learningLabMeta from '../data/gesprekskaarten/learning-lab-meta.json'
import lobbyistenEnDeelstatenMeta from '../data/gesprekskaarten/lobbyisten-en-deelstaten-meta.json'
import leiderschapsstijlenMeta from '../data/gesprekskaarten/leiderschapsstijlen-meta.json'
import technologieEnPsychologieMeta from '../data/gesprekskaarten/technologie-en-psychologie-meta.json'
import etzPassendeZorgMeta from '../data/gesprekskaarten/etz-passende-zorg-meta.json'
import { ATTRIBUTION_COLOR, resolveCardSetId, resolveCategorieSlug } from '../data/gesprekskaarten/constants'

// ── CONTENT DATA ────────────────────────────────────────────────

const pageContent = {
  nl: {
    hero: {
      label: 'De methode',
      titel: 'Gesprekskaarten',
      subtitel: 'Geen goed antwoord. Wel een echt gesprek.',
      intro: 'Een gesprekskaart beschrijft een herkenbare situatie uit de beroepspraktijk — met namen, een setting, spanning — die uitmondt in een moreel dilemma zonder eenvoudig antwoord. De kaart nodigt uit, stuurt niet.',
    },
    waarom: {
      titel: 'Waarom werken ze?',
      pijlers: [
        {
          titel: 'Geen goed antwoord',
          tekst: 'Studenten en professionals zijn gewend te zoeken naar wat verwacht wordt. De gesprekskaart ontneemt die vluchtroute. Je moet een keuze verdedigen, luisteren naar anderen die anders kiezen, en je eigen redenering aanscherpen.',
        },
        {
          titel: 'Praktijkgericht materiaal',
          tekst: 'De situaties komen uit de praktijk — aangeleverd door alumni en professionals. Dat maakt het verschil tussen een oefening en een echte voorbereiding op het werkzame leven.',
        },
        {
          titel: 'Gesprek als methode',
          tekst: 'Morele oordeelsvorming ontstaat in dialoog. De kaart dwingt dat gesprek af — op een laagdrempelige, niet-bedreigende manier.',
        },
      ],
    },
    hoe: {
      titel: 'Hoe worden ze gebruikt?',
      intro: 'De basisvorm is eenvoudig: lees de kaart, bekijk het beeld, en ga in gesprek aan de hand van de twee vragen. Geen model dat gevolgd moet worden.',
      vormen: [
        'Opener van een les of bijeenkomst',
        'Discussievorm in kleine groepen',
        'Reflectie-instrument na een stage-ervaring',
        'Basis voor een gestructureerd moreel beraad',
      ],
      niveaus: 'De kaarten zijn geordend in complexiteitsniveaus — van toegankelijke alledaagse dilemma\'s tot systemische situaties waarbij hiërarchie, wetgeving en ethiek tegelijk in het geding zijn.',
      werkbladTitel: 'Vier werkvormen met gesprekskaarten',
      werkbladTekst: 'Begeleidingswerkblad met vier werkvormen — één per fase (Zien, Voelen, Wegen, Handelen) — voor groepen van 4–8 deelnemers.',
      werkbladDownload: 'Download werkblad (.docx)',
    },
    preview: {
      titel: 'Beschikbare kaarten',
      subtitel:
        'De meeste kaarten sluiten af met dezelfde twee vragen. Bij de Passende zorg-kaarten staan vier vragen op de kaart zelf.',
      vraag1: 'Wat zou jij doen en waarom?',
      vraag2: 'Welke waarden zijn hier in het spel?',
    },
    printTip: {
      titel: 'Tip: print ze op A5',
      lead:
        'De kaarten komen het best tot hun recht op A5, op wat dikker papier. Print je liever op een ander formaat, dan lukt dat eenvoudiger als je de kaarten eerst als pdf downloadt. Op deze site vind je ook voorbeelden van ',
      linkLabel: 'werkvormen',
      trail: ' waarmee je de kaarten kunt inzetten. Veel leerplezier!',
    },
    introToggle: 'Over de methode — waarom en hoe?',
    cta: {
      titel: 'Wat is er beschikbaar?',
      tekst: 'Binnen de Community Moreel Vakmanschap zijn sets beschikbaar voor verschillende domeinen en contexten. Leden kunnen materiaal downloaden, gebruiken, en — als het werkt — terugdelen met de community. De ambitie: 250+ kaarten, ontwikkeld samen met studenten, alumni en professionals uit het veld.',
      knop: 'Doe mee aan de community',
    },
  },

  en: {
    hero: {
      label: 'The method',
      titel: 'Conversation Cards',
      subtitel: 'No right answer. Just a real conversation.',
      intro: 'A conversation card describes a recognisable situation from professional practice — with names, a setting, and tension — that leads to a moral dilemma with no easy answer. The card invites reflection; it does not steer.',
    },
    waarom: {
      titel: 'Why do they work?',
      pijlers: [
        {
          titel: 'No right answer',
          tekst: 'Students and professionals are used to looking for the expected response. The conversation card removes that escape route. You have to defend a choice, listen to others who choose differently, and sharpen your own reasoning.',
        },
        {
          titel: 'Practice-based material',
          tekst: 'The situations come from real life — contributed by alumni and professionals. That is the difference between an exercise and genuine preparation for working life.',
        },
        {
          titel: 'Dialogue as method',
          tekst: 'Moral judgement develops in conversation. The card creates that dialogue — in a low-threshold, non-threatening way.',
        },
      ],
    },
    hoe: {
      titel: 'How are they used?',
      intro: 'The basic form is simple: read the card, look at the image, and start a conversation using the two questions. No model required.',
      vormen: [
        'An opener for a class or meeting',
        'A discussion format in small groups',
        'A reflection tool after a work placement',
        'The basis for a structured moral deliberation',
      ],
      niveaus: 'The cards are organised by complexity — from accessible, everyday dilemmas to systemic situations where hierarchy, regulation, and ethics are all in tension at once.',
      werkbladTitel: 'Four work forms with conversation cards',
      werkbladTekst: 'Facilitation worksheet with four work forms — one per phase (Seeing, Feeling, Weighing, Acting) — for groups of 4–8 participants.',
      werkbladDownload: 'Download worksheet (.docx)',
    },
    preview: {
      titel: 'Available cards',
      subtitel:
        'Most cards close with the same two questions. On the Appropriate care cards, four questions are printed on the card itself.',
      vraag1: 'What would you do, and why?',
      vraag2: 'What values are at stake here?',
    },
    printTip: {
      titel: 'Tip: print them on A5',
      lead:
        'The cards look best printed on A5, on slightly thicker paper. If you prefer another size, it is easier to download the cards as a PDF first. You will also find examples of ',
      linkLabel: 'activities',
      trail: ' elsewhere on this site that show how to use the cards. Enjoy learning!',
    },
    introToggle: 'About the method — why and how?',
    cta: {
      titel: 'What is available?',
      tekst: 'Within the Community of Moral Craftsmanship, sets are available for different domains and contexts. Members can download materials, use them in practice, and — when they work — share them back with the community. The ambition: 250+ cards, developed together with students, alumni and professionals from the field.',
      knop: 'Join the community',
    },
  },
}

// ── ANIMATIE ─────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: 'easeOut' },
  }),
}

// ── COMPONENT ────────────────────────────────────────────────────

export default function GespreksKaartenPagina() {
  const { taal, t } = useTaal()
  const copy = getLocalizedPageContent(pageContent, taal, 'gesprekskaarten')
  const stap4 = basisStappen[3]
  const [searchParams] = useSearchParams()
  const [filters, setFilters] = useState(() => {
    const setFromUrl = searchParams.get('set')
    if (setFromUrl) {
      return { ...EMPTY_FILTERS, set: resolveCardSetId(setFromUrl) }
    }
    const categorieFromUrl = searchParams.get('categorie')
    if (categorieFromUrl) {
      return { ...EMPTY_FILTERS, categorie: resolveCategorieSlug(categorieFromUrl) }
    }
    return EMPTY_FILTERS
  })

  useEffect(() => {
    const setFromUrl = searchParams.get('set')
    const resolvedSet = setFromUrl ? resolveCardSetId(setFromUrl) : ''
    if (resolvedSet && resolvedSet !== filters.set) {
      setFilters((prev) => ({ ...prev, set: resolvedSet }))
    }
    const categorieFromUrl = searchParams.get('categorie')
    const resolvedCategorie = categorieFromUrl ? resolveCategorieSlug(categorieFromUrl) : ''
    if (resolvedCategorie && resolvedCategorie !== filters.categorie) {
      setFilters((prev) => ({ ...prev, categorie: resolvedCategorie }))
    }
  }, [searchParams, filters.set, filters.categorie])
  const allCards = getAllCards()
  const filterOptions = useMemo(() => getFilterOptions(allCards), [allCards])
  const filteredCards = useMemo(
    () => filterCards(allCards, { ...filters, taal }),
    [allCards, filters, taal]
  )
  const displayCards = useMemo(() => {
    const labels = t.gesprekskaart.filters.categorieLabels ?? {}
    return localizeCards(taal, filteredCards).map((card) => ({
      ...card,
      categorie: labels[card.categorieSlug] ?? card.categorieSlug,
    }))
  }, [filteredCards, taal, t.gesprekskaart.filters.categorieLabels])
  const aanmeldenHref = usesEnglishRoutes(taal) ? '/join' : '/aanmelden'
  const werkvormenHref = usesEnglishRoutes(taal) ? '/library/acting' : '/bibliotheek/handelen'
  const teaserDownload = {
    href: resolveDownloadHref(TEASER_DOWNLOADS[getCardContentLang(taal)].href),
    filename: TEASER_DOWNLOADS[getCardContentLang(taal)].filename,
    label: t.gesprekskaart.downloadTeaserSet,
  }
  const werkbladDownload = WORK_FORMS_DOWNLOADS[getCardContentLang(taal)]
  const contentLang = getCardContentLang(taal)
  const seriesMetaBlocks = [
    { set: 'praktijkschok-hrm', meta: praktijkschokHrmMeta },
    { set: 'burgerschap', meta: burgerschapMeta },
    { set: 'bestuurskunde', meta: bestuurskundeMeta },
    { set: 'onderwijs-v3', meta: onderwijsMeta },
    { set: 'hoger-onderwijs-v3', meta: hboDocentenMeta },
    { set: 'werk-v3', meta: werkMeta },
    { set: 'social-media-v3', meta: socialMediaMeta },
    { set: 'neurodivergentie-v3', meta: neurodivergentieMeta },
    { set: 'mensen-met-een-beperking-v3', meta: mensenMetEenBeperkingMeta },
    { set: 'toegepaste-psychologie-v3', meta: toegepastePsychologieMeta },
    { set: 'management-v3', meta: managementMeta },
    { set: 'gender-en-seksualiteit-v3', meta: genderEnSeksualiteitMeta },
    { set: 'afkomst-v3', meta: afkomstMeta },
    { set: 'studentenleven-v3', meta: studentenlevenMeta },
    { set: 'diversiteit-in-de-zorg-v3', meta: diversiteitInDeZorgMeta },
    { set: 'learning-lab-v3', meta: learningLabMeta },
    { set: 'lobbyisten-en-deelstaten-v3', meta: lobbyistenEnDeelstatenMeta },
    { set: 'leiderschapsstijlen-v3', meta: leiderschapsstijlenMeta },
    { set: 'technologie-en-psychologie-v3', meta: technologieEnPsychologieMeta },
  ].filter((block) => displayCards.some((card) => card.set === block.set))
  const passendeZorgLabel =
    t.gesprekskaart.filters?.categorieLabels?.['passende-zorg'] ?? 'Passende zorg'
  const isPassendeZorgView =
    filters.categorie === 'passende-zorg' ||
    filters.set === 'passende-zorg' ||
    filters.set === 'nucleaire-geneeskunde' ||
    (displayCards.length > 0 &&
      displayCards.every((card) => card.categorieSlug === 'passende-zorg'))
  const showPassendeZorgColofon = isPassendeZorgView
  const passendeZorgColofon = etzPassendeZorgMeta.colofon?.[contentLang]

  return (
    <main style={{ backgroundColor: 'var(--achtergrond, #fafaf8)', color: 'var(--tekst-primair, #1a2744)', paddingTop: '80px' }}>

      <Zoekvenster compact />

      {/* ── HERO ── */}
      <section style={{ padding: '3.5rem 1.5rem 2.5rem', maxWidth: '760px', margin: '0 auto', textAlign: 'center' }}>
        <motion.p
          variants={fadeUp} initial="hidden" animate="visible" custom={0}
          style={{
            fontSize: '0.75rem',
            fontFamily: 'Instrument Sans, sans-serif',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#534ab7',
            marginBottom: '1rem',
          }}
        >
          {copy.hero.label}
        </motion.p>

        <motion.h1
          variants={fadeUp} initial="hidden" animate="visible" custom={1}
          style={{
            fontFamily: 'Fraunces, serif',
            fontSize: 'clamp(1.9rem, 3.4vw, 2.6rem)',
            fontWeight: 600,
            lineHeight: 1.1,
            color: '#534ab7',
            marginBottom: '1.25rem',
          }}
        >
          {copy.hero.titel}
        </motion.h1>

        <motion.p
          variants={fadeUp} initial="hidden" animate="visible" custom={2}
          style={{
            fontFamily: 'Fraunces, serif',
            fontSize: 'clamp(1.2rem, 2.5vw, 1.5rem)',
            fontStyle: 'italic',
            color: 'var(--tekst-secundair, #5f5e5a)',
            marginBottom: '1.75rem',
          }}
        >
          {copy.hero.subtitel}
        </motion.p>

        <motion.p
          variants={fadeUp} initial="hidden" animate="visible" custom={3}
          style={{
            fontFamily: 'Instrument Sans, sans-serif',
            fontSize: '1.05rem',
            lineHeight: 1.75,
            color: 'var(--tekst-secundair, #5f5e5a)',
            maxWidth: '600px',
            margin: '0 auto',
          }}
        >
          {copy.hero.intro}
        </motion.p>
      </section>

      {/* ── SCHEIDINGSLIJN ── */}
      <div style={{ maxWidth: '760px', margin: '0 auto 0', padding: '0 1.5rem' }}>
        <div style={{ height: '1px', backgroundColor: 'var(--rand, #d3d1c7)' }} />
      </div>

      {/* ── INLEIDING (inklapbaar) ── */}
      <details
        style={{
          maxWidth: '900px',
          margin: '0 auto 1rem',
          padding: '0 1.5rem',
        }}
      >
        <summary
          style={{
            cursor: 'pointer',
            listStyle: 'none',
            fontFamily: 'Instrument Sans, sans-serif',
            fontSize: '0.95rem',
            fontWeight: 500,
            color: '#534ab7',
            padding: '0.75rem 1rem',
            borderRadius: '10px',
            border: '1px solid var(--rand, #d8d3c9)',
            backgroundColor: 'var(--surface-muted, #f0ebe3)',
          }}
        >
          {copy.introToggle}
        </summary>

      {/* ── WAAROM WERKEN ZE ── */}
      <section style={{ padding: '2rem 0 1rem', maxWidth: '900px', margin: '0 auto' }}>
        <motion.h2
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          style={{
            fontFamily: 'Fraunces, serif',
            fontSize: 'clamp(1.5rem, 2.6vw, 1.9rem)',
            fontWeight: 600,
            marginBottom: '2rem',
            textAlign: 'center',
          }}
        >
          {copy.waarom.titel}
        </motion.h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
          {copy.waarom.pijlers.map((pijler, i) => (
            <motion.div
              key={i}
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i}
              style={{
                padding: '1.5rem',
                backgroundColor: 'var(--surface, #fdfcfa)',
                borderRadius: '12px',
                border: '1px solid var(--rand, #d8d3c9)',
                borderTop: '3px solid #534ab7',
              }}
            >
              <h3 style={{
                fontFamily: 'Fraunces, serif',
                fontSize: '1.25rem',
                fontWeight: 600,
                marginBottom: '0.75rem',
                color: '#534ab7',
              }}>
                {pijler.titel}
              </h3>
              <p style={{
                fontFamily: 'Instrument Sans, sans-serif',
                fontSize: '0.95rem',
                lineHeight: 1.7,
                color: 'var(--tekst-secundair, #5f5e5a)',
              }}>
                {pijler.tekst}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── HOE WORDEN ZE GEBRUIKT ── */}
      <section style={{
        padding: '2rem 0 2.5rem',
        backgroundColor: 'var(--surface-muted, #f0ebe3)',
        borderTop: '1px solid var(--rand, #d8d3c9)',
        borderBottom: '1px solid var(--rand, #d8d3c9)',
        borderRadius: '12px',
      }}>
        <div style={{ maxWidth: '760px', margin: '0 auto', padding: '0 0.5rem' }}>
          <motion.h2
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            style={{
              fontFamily: 'Fraunces, serif',
              fontSize: 'clamp(1.5rem, 2.6vw, 1.9rem)',
              fontWeight: 600,
              marginBottom: '1.25rem',
            }}
          >
            {copy.hoe.titel}
          </motion.h2>

          <motion.p
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}
            style={{ fontFamily: 'Instrument Sans, sans-serif', fontSize: '1rem', lineHeight: 1.75, marginBottom: '1.5rem', color: 'var(--tekst-secundair, #5f5e5a)' }}
          >
            {copy.hoe.intro}
          </motion.p>

          <motion.ul
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}
            style={{ listStyle: 'none', padding: 0, marginBottom: '1.75rem' }}
          >
            {copy.hoe.vormen.map((vorm, i) => (
              <li key={i} style={{
                fontFamily: 'Instrument Sans, sans-serif',
                fontSize: '0.95rem',
                lineHeight: 1.7,
                padding: '0.5rem 0 0.5rem 1.5rem',
                borderBottom: i < copy.hoe.vormen.length - 1 ? '1px solid var(--rand, #d3d1c7)' : 'none',
                color: 'var(--tekst-primair, #1a2744)',
                position: 'relative',
              }}>
                <span style={{ position: 'absolute', left: 0, color: '#534ab7' }}>→</span>
                {vorm}
              </li>
            ))}
          </motion.ul>

          <motion.p
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={3}
            style={{ fontFamily: 'Instrument Sans, sans-serif', fontSize: '0.95rem', lineHeight: 1.75, color: 'var(--tekst-secundair, #5f5e5a)', fontStyle: 'italic', marginBottom: '0.75rem' }}
          >
            {copy.hoe.niveaus}
          </motion.p>

          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={3.5}
            style={{ marginBottom: '1.75rem' }}
          >
            <DriedelingBronvermelding
              className="!border-l-[#534ab7] !text-[0.9rem] font-[DM_Sans,sans-serif]"
            />
          </motion.div>

          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={4}
            style={{
              padding: '1.25rem 1.5rem',
              borderRadius: '12px',
              border: '1px solid var(--rand, #d8d3c9)',
              backgroundColor: 'var(--surface, #fdfcfa)',
            }}
          >
            <h3 style={{
              fontFamily: 'Fraunces, serif',
              fontSize: '1.25rem',
              fontWeight: 600,
              marginBottom: '0.5rem',
              color: '#534ab7',
            }}>
              {copy.hoe.werkbladTitel}
            </h3>
            <p style={{
              fontFamily: 'Instrument Sans, sans-serif',
              fontSize: '0.95rem',
              lineHeight: 1.7,
              color: 'var(--tekst-secundair, #5f5e5a)',
              marginBottom: '1rem',
            }}>
              {copy.hoe.werkbladTekst}
            </p>
            <a
              href={resolveDownloadHref(werkbladDownload.href)}
              download={werkbladDownload.filename}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontFamily: 'Instrument Sans, sans-serif',
                fontSize: '0.9rem',
                fontWeight: 500,
                color: '#0f6e56',
                textDecoration: 'none',
              }}
            >
              {copy.hoe.werkbladDownload}
            </a>
          </motion.div>
        </div>
      </section>
      </details>

      {/* ── BESCHIKBARE KAARTEN ── */}
      <section style={{ padding: '3rem 1.5rem 4rem', maxWidth: '1100px', margin: '0 auto' }}>
        <motion.h2
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          style={{
            fontFamily: 'Fraunces, serif',
            fontSize: 'clamp(1.5rem, 2.6vw, 1.9rem)',
            fontWeight: 600,
            textAlign: 'center',
            marginBottom: '0.5rem',
          }}
        >
          {copy.preview.titel}
        </motion.h2>

        <motion.p
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}
          style={{
            fontFamily: 'Instrument Sans, sans-serif',
            fontSize: '0.9rem',
            textAlign: 'center',
            color: 'var(--tekst-secundair, #5f5e5a)',
            marginBottom: '1.5rem',
          }}
        >
          {copy.preview.subtitel}{' '}
          <em style={{ color: '#534ab7' }}>{copy.preview.vraag1}</em>{' '}
          {taal === 'nl' ? 'en' : 'and'}{' '}
          <em style={{ color: '#534ab7' }}>{copy.preview.vraag2}</em>
        </motion.p>

        <motion.aside
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={2}
          aria-labelledby="gesprekskaarten-print-tip-titel"
          style={{
            marginBottom: '1.75rem',
            padding: '1.25rem 1.35rem',
            borderRadius: '12px',
            border: '1px solid var(--rand, #d8d3c9)',
            backgroundColor: 'var(--surface-muted, #f0ebe3)',
          }}
        >
          <h3
            id="gesprekskaarten-print-tip-titel"
            style={{
              fontFamily: 'Instrument Sans, sans-serif',
              fontSize: '0.95rem',
              fontWeight: 600,
              color: 'var(--tekst-primair, #1a2744)',
              marginBottom: '0.5rem',
            }}
          >
            {copy.printTip.titel}
          </h3>
          <p
            style={{
              fontFamily: 'Instrument Sans, sans-serif',
              fontSize: '0.9rem',
              lineHeight: 1.7,
              color: 'var(--tekst-secundair, #5f5e5a)',
              margin: 0,
            }}
          >
            {copy.printTip.lead}
            <Link
              to={werkvormenHref}
              style={{
                color: '#0f6e56',
                fontWeight: 500,
                textDecoration: 'underline',
                textUnderlineOffset: '3px',
              }}
            >
              {copy.printTip.linkLabel}
            </Link>
            {copy.printTip.trail}
          </p>
        </motion.aside>

        <GesprekskaartenFilters
          filters={filters}
          onChange={setFilters}
          options={filterOptions}
          resultCount={displayCards.length}
          totalCount={allCards.length}
        />

        {seriesMetaBlocks.map(({ set, meta }) => (
          <div key={set} className="mb-4">
            {meta.setDescription?.[contentLang] && (
              <p className="mb-2 text-sm leading-relaxed" style={{ color: ATTRIBUTION_COLOR }}>
                {meta.setDescription[contentLang]}
              </p>
            )}
            {meta.complexityNote?.[contentLang] && (
              <p
                className="mb-4 text-xs italic leading-relaxed"
                style={{ color: ATTRIBUTION_COLOR }}
              >
                {meta.complexityNote[contentLang]}
              </p>
            )}
          </div>
        ))}

        {showPassendeZorgColofon && passendeZorgColofon && (
          <p
            className="mb-6 text-sm leading-relaxed"
            style={{ color: ATTRIBUTION_COLOR }}
          >
            {passendeZorgColofon}
          </p>
        )}

        <ConversationCardSection
          stapNummer={4}
          kleur={stap4.kleur}
          kleurLicht={stap4.kleurLicht}
          titelKey="gesprekskaarten_titel"
          sectionTitle={isPassendeZorgView ? passendeZorgLabel : null}
          kaarten={displayCards}
          downloadLinks={isPassendeZorgView ? null : teaserDownload}
        />
      </section>

      {/* ── CTA ── */}
      <section style={{
        padding: '3.5rem 1.5rem',
        backgroundColor: '#1a2744',
        textAlign: 'center',
      }}>
        <motion.h2
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          style={{
            fontFamily: 'Fraunces, serif',
            fontSize: 'clamp(1.5rem, 2.6vw, 1.9rem)',
            fontWeight: 600,
            color: '#ffffff',
            marginBottom: '1.25rem',
          }}
        >
          {copy.cta.titel}
        </motion.h2>

        <motion.p
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}
          style={{
            fontFamily: 'Instrument Sans, sans-serif',
            fontSize: '1rem',
            lineHeight: 1.8,
            color: 'rgba(255,255,255,0.75)',
            maxWidth: '600px',
            margin: '0 auto 2.5rem',
          }}
        >
          {copy.cta.tekst}
        </motion.p>

        <motion.a
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}
          href={aanmeldenHref}
          style={{
            display: 'inline-block',
            padding: '0.875rem 2.5rem',
            backgroundColor: '#534ab7',
            color: '#ffffff',
            fontFamily: 'Instrument Sans, sans-serif',
            fontSize: '1rem',
            fontWeight: 500,
            borderRadius: '8px',
            textDecoration: 'none',
            letterSpacing: '0.02em',
            transition: 'background-color 0.2s ease',
          }}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = '#3f38a0'}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = '#534ab7'}
        >
          {copy.cta.knop}
        </motion.a>
      </section>

    </main>
  )
}
