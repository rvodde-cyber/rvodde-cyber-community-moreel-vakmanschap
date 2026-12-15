import { useCallback, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Shuffle } from "lucide-react";
import ConversationCardModal from "./ConversationCard";
import { useTaal } from "../context/TaalContext";
import { getAllCards, localizeCards } from "../data/gesprekskaarten";
import { getBibliotheekDataLang, usesEnglishRoutes } from "../data/vertalingen";

/**
 * [community] Landingspagina: één gekantelde, verkleinde gesprekskaart naast de hero.
 * Leest de kaartencatalogus alleen (beheer: [gesprekskaarten]); geen tracking, geen score.
 */

const ui = {
  nl: {
    kop: "Eén kaart, één echte vraag.",
    tekst: "Geen goed antwoord, wel een echt gesprek.",
    knop: "Probeer er nu een",
    ander: "Andere kaart",
    alle: "Alle gesprekskaarten",
    kaartLabel: (titel) => `Gesprekskaart: ${titel}. Open de kaart.`,
  },
  en: {
    kop: "One card, one real question.",
    tekst: "No right answer, but a real conversation.",
    knop: "Try one now",
    ander: "Another card",
    alle: "All conversation cards",
    kaartLabel: (titel) => `Conversation card: ${titel}. Open the card.`,
  },
};

/** Alleen kaarten met foto in de standaard v3-fotozone en met verhaal: die ogen het best verkleind. */
function geschikteKaarten(taal) {
  return localizeCards(taal, getAllCards()).filter(
    (card) => card.afbeelding && card.imageLayout === "default" && card.verhaal && card.titel,
  );
}

function kiesWillekeurig(lijst, vorigeId = null) {
  if (!lijst.length) return null;
  if (lijst.length === 1) return lijst[0];
  let kaart = lijst[Math.floor(Math.random() * lijst.length)];
  while (kaart.id === vorigeId) {
    kaart = lijst[Math.floor(Math.random() * lijst.length)];
  }
  return kaart;
}

export default function LandingGesprekskaart() {
  const { taal, t } = useTaal();
  const tekst = ui[getBibliotheekDataLang(taal)];
  const reduceMotion = useReducedMotion();
  const kaarten = useMemo(() => geschikteKaarten(taal), [taal]);
  const [kaartId, setKaartId] = useState(() => kiesWillekeurig(kaarten)?.id ?? null);
  const [open, setOpen] = useState(false);

  const basis = kaarten.find((k) => k.id === kaartId) ?? kaarten[0] ?? null;

  const kaart = useMemo(() => {
    if (!basis) return null;
    const stapNummer = basis.stap ?? 1;
    return {
      ...basis,
      categorie: t.gesprekskaart?.filters?.categorieLabels?.[basis.categorieSlug] ?? basis.categorieSlug,
      stapNummer,
      stapNaam: t.stappen?.[stapNummer - 1]?.naam ?? "",
    };
  }, [basis, t]);

  const andereKaart = useCallback(() => {
    setKaartId((vorige) => kiesWillekeurig(kaarten, vorige)?.id ?? vorige);
  }, [kaarten]);

  if (!kaart) return null;

  const sectorLabel = kaart.afdeling ?? kaart.categorie;
  const alleHref = usesEnglishRoutes(taal) ? "/conversation-cards" : "/gesprekskaarten";

  return (
    <div className="flex flex-col items-center">
      <motion.button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={tekst.kaartLabel(kaart.titel)}
        initial={reduceMotion ? false : { opacity: 0, y: 24, rotate: 0 }}
        animate={{ opacity: 1, y: 0, rotate: 4 }}
        whileHover={reduceMotion ? undefined : { rotate: 1.5, y: -6 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="group block w-[min(78vw,290px)] overflow-hidden rounded-2xl border border-rand bg-white text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-[#534ab7]/30"
        style={{
          borderTop: `5px solid ${kaart.kleur}`,
          boxShadow: "0 24px 50px rgba(26, 39, 68, 0.16), 0 6px 14px rgba(26, 39, 68, 0.08)",
        }}
      >
        <div className="p-4 pb-3">
          {sectorLabel && (
            <span
              className="inline-flex max-w-full rounded-full border bg-white px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase leading-snug tracking-wide"
              style={{ color: kaart.kleur, borderColor: kaart.kleur }}
            >
              {sectorLabel}
            </span>
          )}
          <p className="mt-2 font-display text-xl font-semibold leading-snug text-primair">{kaart.titel}</p>
          <p className="mt-2 line-clamp-3 text-[0.8rem] leading-5 text-secundair">{kaart.verhaal}</p>
        </div>
        <div className="relative aspect-[87/50] w-full overflow-hidden" style={{ backgroundColor: kaart.kleurLicht }}>
          <img
            src={kaart.afbeelding}
            alt={kaart.afbeeldingAlt ?? ""}
            className="absolute inset-0 h-full w-full object-cover object-[center_32%]"
            loading="eager"
            decoding="async"
          />
        </div>
        <div className="px-4 py-2 text-[0.7rem] font-semibold leading-4 text-white" style={{ backgroundColor: kaart.kleur }}>
          {kaart.vraag1 && kaart.vraag2 ? `${kaart.vraag1} ${kaart.vraag2}` : tekst.kop}
        </div>
      </motion.button>

      <div className="mt-8 max-w-xs text-center">
        <p className="font-display text-2xl font-semibold leading-tight text-primair">{tekst.kop}</p>
        <p className="mt-2 text-sm leading-6 text-secundair">{tekst.tekst}</p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#534ab7]/30"
            style={{ backgroundColor: "#534ab7" }}
          >
            {tekst.knop}
          </button>
          <button
            type="button"
            onClick={andereKaart}
            className="inline-flex items-center gap-1.5 text-sm font-semibold transition hover:underline focus:outline-none focus-visible:underline"
            style={{ color: "#534ab7" }}
          >
            <Shuffle size={15} aria-hidden="true" />
            {tekst.ander}
          </button>
        </div>
        <a href={alleHref} className="mt-3 inline-block text-xs font-medium text-secundair underline-offset-2 hover:underline">
          {tekst.alle} →
        </a>
      </div>

      <ConversationCardModal card={kaart} isOpen={open} onClose={() => setOpen(false)} />
    </div>
  );
}
