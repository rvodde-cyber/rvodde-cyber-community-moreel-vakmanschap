import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import { useTaal } from "../context/TaalContext";
import { bibliotheekData, statusLabels } from "../data/bibliotheekData";
import { getBibliotheekDataLang, getLocalizedPageContent, usesEnglishRoutes } from "../data/vertalingen";
import { verhalenBibliotheekPath } from "../lib/materialRoutes";

const uiTekst = {
  nl: {
    label: "Bibliotheek",
    titel: "Verhalen",
    subtitel:
      "Verhalen en langere teksten die morele dilemma's tot leven brengen — om te lezen, bespreken en te verbinden met je eigen praktijk.",
    materialenKop: "Beschikbare verhalen",
    leeg: "Er staan nog geen verhalen klaar. De eerste titels verschijnen hier en in de bibliotheek.",
    bibliotheekKnop: "Open in bibliotheek →",
    binnenkort: "Binnenkort beschikbaar",
    concept: "In ontwikkeling",
  },
  en: {
    label: "Library",
    titel: "Stories",
    subtitel:
      "Stories and longer texts that bring moral dilemmas to life — to read, discuss and connect with your own practice.",
    materialenKop: "Available stories",
    leeg: "No stories are ready yet. First titles will appear here and in the library.",
    bibliotheekKnop: "Open in library →",
    binnenkort: "Coming soon",
    concept: "In development",
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.08, ease: "easeOut" },
  }),
};

function getVerhalenStap(dataLang) {
  return bibliotheekData[dataLang].find((item) => item.stap === "verhaal");
}

export default function VerhalenPagina() {
  const { taal } = useTaal();
  const dataLang = getBibliotheekDataLang(taal);
  const ui = getLocalizedPageContent(uiTekst, taal, "verhalenPagina");
  const stap = getVerhalenStap(dataLang);
  const materialen = stap?.materialen ?? [];
  const kleur = stap?.kleur ?? "#534ab7";
  const status = statusLabels[dataLang];
  const bibHref = verhalenBibliotheekPath(taal);

  return (
    <main
      style={{
        backgroundColor: "var(--achtergrond, #fafaf8)",
        minHeight: "100vh",
        paddingTop: "80px",
      }}
    >
      <section style={{ padding: "3rem 1.5rem 2rem", maxWidth: "760px", margin: "0 auto" }}>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          style={{
            fontSize: "0.75rem",
            fontFamily: "DM Sans, sans-serif",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#534ab7",
            marginBottom: "0.75rem",
          }}
        >
          {ui.label}
        </motion.p>
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
            fontWeight: 600,
            marginBottom: "1rem",
            color: "var(--tekst-primair, #1a2744)",
          }}
        >
          {ui.titel}
        </motion.h1>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
          style={{
            fontFamily: "DM Sans, sans-serif",
            fontSize: "1.05rem",
            lineHeight: 1.75,
            color: "var(--tekst-secundair, #5f5e5a)",
            marginBottom: "1.5rem",
          }}
        >
          {stap?.intro ?? ui.subtitel}
        </motion.p>
        <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={3}>
          <Link
            to={bibHref}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.35rem",
              fontFamily: "DM Sans, sans-serif",
              fontSize: "0.9rem",
              fontWeight: 500,
              color: kleur,
              textDecoration: "none",
            }}
          >
            {ui.bibliotheekKnop}
          </Link>
        </motion.div>
      </section>

      <section style={{ padding: "1rem 1.5rem 5rem", maxWidth: "900px", margin: "0 auto" }}>
        <h2
          style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "1.5rem",
            marginBottom: "1.25rem",
            color: "var(--tekst-primair)",
          }}
        >
          {ui.materialenKop}
        </h2>

        {materialen.length === 0 ? (
          <p style={{ fontFamily: "DM Sans, sans-serif", color: "var(--tekst-secundair)" }}>{ui.leeg}</p>
        ) : (
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "1rem" }}>
            {materialen.map((mat, i) => {
              const badge = mat.binnenkort
                ? { text: ui.binnenkort, bg: "#f0eeea", color: "#5f5e5a" }
                : mat.status === "concept"
                  ? { text: status.concept.label, bg: status.concept.background, color: status.concept.color }
                  : null;

              return (
                <motion.li
                  key={mat.id}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i}
                  style={{
                    backgroundColor: "#ffffff",
                    borderRadius: "14px",
                    border: "1px solid var(--rand, #d3d1c7)",
                    borderLeft: `4px solid ${kleur}`,
                    padding: "1.25rem 1.35rem",
                  }}
                >
                  <div style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
                    <BookOpen size={22} strokeWidth={1.6} style={{ flexShrink: 0, color: kleur, marginTop: "0.15rem" }} aria-hidden />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.5rem", marginBottom: "0.35rem" }}>
                        <span
                          style={{
                            fontFamily: "Cormorant Garamond, serif",
                            fontSize: "1.2rem",
                            fontWeight: 600,
                            color: "var(--tekst-primair)",
                          }}
                        >
                          {mat.titel}
                        </span>
                        {badge && (
                          <span
                            style={{
                              fontSize: "0.7rem",
                              fontFamily: "DM Sans, sans-serif",
                              padding: "0.15rem 0.55rem",
                              borderRadius: "99px",
                              backgroundColor: badge.bg,
                              color: badge.color,
                            }}
                          >
                            {badge.text}
                          </span>
                        )}
                      </div>
                      {mat.omschrijving && (
                        <p
                          style={{
                            fontFamily: "DM Sans, sans-serif",
                            fontSize: "0.9rem",
                            lineHeight: 1.65,
                            color: "var(--tekst-secundair)",
                            margin: "0 0 0.5rem",
                          }}
                        >
                          {mat.omschrijving}
                        </p>
                      )}
                      <Link
                        to={`${bibHref}#${mat.id}`}
                        style={{
                          fontFamily: "DM Sans, sans-serif",
                          fontSize: "0.85rem",
                          fontWeight: 500,
                          color: kleur,
                          textDecoration: "none",
                        }}
                      >
                        {usesEnglishRoutes(taal) ? "View in library" : "Bekijk in bibliotheek"}
                      </Link>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        )}
      </section>
    </main>
  );
}