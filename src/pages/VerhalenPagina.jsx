import IngangKop from "../components/IngangKop";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import { useTaal } from "../context/TaalContext";
import { bibliotheekData, statusLabels } from "../data/bibliotheekData";
import InlineCursief from "../components/InlineCursief";
import { REEKS, verhalenMetEenMoraal } from "../data/verhalen/verhalenMetEenMoraal";
import { getBibliotheekDataLang, getLocalizedPageContent, usesEnglishRoutes } from "../data/vertalingen";
import { getLicentie } from "../data/licentie";
import { verhaalPath, verhalenBibliotheekPath } from "../lib/materialRoutes";

const uiTekst = {
  nl: {
    label: "Bibliotheek",
    titel: "Verhalen",
    subtitel:
      "Verhalen en langere teksten die morele dilemma's tot leven brengen — om te lezen, bespreken en te verbinden met je eigen praktijk.",
    reeksIntro: "Eenentwintig oude verhalen uit alle windstreken, opnieuw verteld.",
    lees: "Lees het verhaal",
    overigKop: "Ook in de bibliotheek",
    bibliotheekKnop: "Open in bibliotheek →",
    binnenkort: "Binnenkort beschikbaar",
    licentie: "Licentie",
    naamsvermelding: "Richard Voddé, Lectoraat Ethisch Werken, Fontys Hogescholen",
  },
  en: {
    label: "Library",
    titel: "Stories",
    subtitel:
      "Stories and longer texts that bring moral dilemmas to life — to read, discuss and connect with your own practice.",
    reeksIntro: "Twenty-one old stories from around the world, told anew.",
    lees: "Read the story",
    overigKop: "Also in the library",
    bibliotheekKnop: "Open in library →",
    binnenkort: "Coming soon",
    licentie: "Licence",
    naamsvermelding: "Richard Voddé, Lectoraat Ethisch Werken, Fontys Hogescholen",
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: Math.min(i, 6) * 0.06, ease: "easeOut" },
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
  const overige = stap?.materialen ?? [];
  const kleur = stap?.kleur ?? "#534ab7";
  const status = statusLabels[dataLang];
  const bibHref = verhalenBibliotheekPath(taal);
  const licentie = getLicentie(REEKS.licentie);
  return (
    <main style={{ backgroundColor: "var(--achtergrond, #fafaf8)", minHeight: "100vh", paddingTop: "80px" }}>
      <IngangKop label={ui.label} titel={ui.titel} intro={ui.subtitel} />

      <section className="section-shell pb-12 pt-2">
        <div style={{ maxWidth: "760px", marginBottom: "1.75rem" }}>
          <h2
            style={{
              fontFamily: "Fraunces, serif",
              fontSize: "1.9rem",
              fontWeight: 600,
              marginBottom: "0.5rem",
              color: "var(--tekst-primair, #1a2744)",
            }}
          >
            {REEKS.titel[dataLang]}
          </h2>
          <p
            style={{
              fontFamily: "Instrument Sans, sans-serif",
              fontSize: "0.98rem",
              lineHeight: 1.7,
              color: "var(--tekst-secundair, #5f5e5a)",
              marginBottom: "0",
            }}
          >
            {ui.reeksIntro}
          </p>
        </div>

        <ul
          style={{
            listStyle: "none",
            margin: 0,
            padding: 0,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {verhalenMetEenMoraal.map((v, i) => {
            return (
              <motion.li
                key={v.nr}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                style={{
                  backgroundColor: "#ffffff",
                  borderRadius: "14px",
                  border: "1px solid var(--rand, #d3d1c7)",
                  overflow: "hidden",
                  display: "flex",
                }}
              >
                <Link
                  to={verhaalPath(taal, v)}
                  style={{ display: "flex", flexDirection: "column", width: "100%", textDecoration: "none", color: "inherit" }}
                >
                  <img
                    src={v.beeld}
                    alt=""
                    loading="lazy"
                    width="1400"
                    height="800"
                    style={{ width: "100%", height: "auto", aspectRatio: "7 / 4", objectFit: "cover", display: "block" }}
                  />
                  <div style={{ padding: "1rem 1.15rem 1.2rem", display: "flex", flexDirection: "column", gap: "0.4rem", flex: 1 }}>
                    <span
                      style={{
                        fontFamily: "Fraunces, serif",
                        fontSize: "1.3rem",
                        fontWeight: 600,
                        lineHeight: 1.25,
                        color: "var(--tekst-primair, #1a2744)",
                      }}
                    >
                      {v.titel[dataLang]}
                    </span>
                    <span style={{ fontFamily: "Instrument Sans, sans-serif", fontSize: "0.8rem", color: "var(--tekst-secundair)", flex: 1 }}>
                      <InlineCursief tekst={v.regio[dataLang]} />
                    </span>
                    <span style={{ fontFamily: "Instrument Sans, sans-serif", fontSize: "0.85rem", fontWeight: 500, color: kleur, marginTop: "0.3rem" }}>
                      {ui.lees} →
                    </span>
                  </div>
                </Link>
              </motion.li>
            );
          })}
        </ul>

        <p
          style={{
            fontFamily: "Instrument Sans, sans-serif",
            fontSize: "0.8rem",
            lineHeight: 1.6,
            color: "var(--tekst-secundair)",
            maxWidth: "760px",
            margin: "1.75rem auto 0",
          }}
        >
          {ui.licentie}{" "}
          <a href={licentie.url[dataLang]} target="_blank" rel="noopener noreferrer" style={{ color: kleur }}>
            {REEKS.licentie}
          </a>
          , {ui.naamsvermelding}.
        </p>
      </section>

      {overige.length > 0 && (
        <section className="section-shell pb-20 pt-4"><div className="max-w-4xl">
          <h2
            style={{
              fontFamily: "Fraunces, serif",
              fontSize: "1.5rem",
              marginBottom: "1.25rem",
              color: "var(--tekst-primair)",
            }}
          >
            {ui.overigKop}
          </h2>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "1rem" }}>
            {overige.map((mat) => {
              const badge = mat.binnenkort
                ? { text: ui.binnenkort, bg: "#f0eeea", color: "#5f5e5a" }
                : mat.status === "concept"
                  ? { text: status.concept.label, bg: status.concept.background, color: status.concept.color }
                  : null;

              return (
                <li
                  key={mat.id}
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
                            fontFamily: "Fraunces, serif",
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
                              fontFamily: "Instrument Sans, sans-serif",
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
                            fontFamily: "Instrument Sans, sans-serif",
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
                          fontFamily: "Instrument Sans, sans-serif",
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
                </li>
              );
            })}
          </ul>
        </div></section>
      )}
    </main>
  );
}
