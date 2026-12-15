import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTaal } from "../context/TaalContext";
import { getBibliotheekDataLang, usesEnglishRoutes } from "../data/vertalingen.js";

const WerkbladenKiezerContent = lazy(() => import("./werkbladen/WerkbladenKiezerContent.jsx"));

const uiTekst = {
  nl: {
    label: "Materialen",
    secundair: "Bibliotheek",
    titel: "Werkbladen",
    subtitel:
      "Alle morele werkbladen op deze site — zoek wereldwijd, filter op fase, tijd, groep, niveau, regio en status.",
    werkbladSectie: "Gepubliceerde werkbladen op deze site",
    laden: "Werkbladen laden…",
  },
  en: {
    label: "Materials",
    secundair: "Library",
    titel: "Worksheets",
    subtitel:
      "All moral worksheets on this site — search worldwide, filter by phase, duration, group, level, region and status.",
    werkbladSectie: "Published worksheets on this site",
    laden: "Loading worksheets…",
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.05, ease: "easeOut" },
  }),
};

export default function WerkbladenOverzicht() {
  const { taal } = useTaal();
  const dataLang = getBibliotheekDataLang(taal);
  const ui = uiTekst[dataLang] ?? uiTekst.nl;
  const enRoutes = usesEnglishRoutes(taal);
  const bibRoute = enRoutes ? "/library" : "/bibliotheek";

  return (
    <main
      style={{
        backgroundColor: "var(--achtergrond, #fafaf8)",
        minHeight: "100vh",
        paddingTop: "80px",
      }}
    >
      <section style={{ padding: "2rem 1.5rem 1rem", maxWidth: "1100px", margin: "0 auto" }}>
        <p
          style={{
            fontSize: "0.75rem",
            fontFamily: "Instrument Sans, sans-serif",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#534ab7",
            marginBottom: "0.5rem",
          }}
        >
          {ui.label}
        </p>
        <Link
          to={bibRoute}
          style={{
            fontFamily: "Instrument Sans, sans-serif",
            fontSize: "0.85rem",
            color: "#5f5e5a",
            textDecoration: "none",
          }}
        >
          ← {ui.secundair}
        </Link>
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          style={{
            fontFamily: "Fraunces, serif",
            fontSize: "clamp(1.9rem, 3.4vw, 2.6rem)",
            fontWeight: 600,
            margin: "1rem 0 0.5rem",
            color: "var(--tekst-primair)",
          }}
        >
          {ui.titel}
        </motion.h1>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          style={{
            fontFamily: "Instrument Sans, sans-serif",
            fontSize: "1rem",
            color: "var(--tekst-secundair)",
            maxWidth: "720px",
          }}
        >
          {ui.subtitel}
        </motion.p>
      </section>

      <Suspense
        fallback={
          <p className="px-6 py-8 text-sm text-secundair" role="status">{ui.laden}</p>
        }
      >
        <WerkbladenKiezerContent ui={ui} />
      </Suspense>

      <style>{`
        @media (min-width: 640px) {
          .werkbladen-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (min-width: 1024px) {
          .werkbladen-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
      `}</style>
    </main>
  );
}
