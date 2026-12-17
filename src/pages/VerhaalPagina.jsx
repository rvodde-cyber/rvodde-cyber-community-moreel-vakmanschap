import { useEffect } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Download } from "lucide-react";
import { useTaal } from "../context/TaalContext";
import InlineCursief from "../components/InlineCursief";
import { REEKS, verhalenMetEenMoraal, vindVerhaal } from "../data/verhalen/verhalenMetEenMoraal";
import { getBibliotheekDataLang, getLocalizedPageContent } from "../data/vertalingen";
import { getLicentie } from "../data/licentie";
import { verhaalPath, verhalenBasePath } from "../lib/materialRoutes";

const KERN = "#534ab7";

const uiTekst = {
  nl: {
    terug: "Alle verhalen",
    bron: "Bronvermelding",
    pdf: "Download als PDF (A4)",
    pdfAlleenNl: null,
    conceptVertaling: null,
    licentie: "Licentie",
    naamsvermelding: "Richard Voddé, Lectoraat Ethisch Werken, Fontys Hogescholen",
    vorige: "Vorig verhaal",
    volgende: "Volgend verhaal",
    nietGevonden: "Dit verhaal bestaat niet (meer).",
  },
  en: {
    terug: "All stories",
    bron: "Source note",
    pdf: "Download as PDF (A4, Dutch)",
    pdfAlleenNl: "The printable PDF is currently available in Dutch only.",
    conceptVertaling:
      "Draft translation. This English version was translated from the Dutch retelling and has not yet been reviewed by a native speaker.",
    licentie: "Licence",
    naamsvermelding: "Richard Voddé, Lectoraat Ethisch Werken, Fontys Hogescholen",
    vorige: "Previous story",
    volgende: "Next story",
    nietGevonden: "This story could not be found.",
  },
};

export default function VerhaalPagina() {
  const { slug } = useParams();
  const { taal } = useTaal();
  const location = useLocation();
  const navigate = useNavigate();
  const dataLang = getBibliotheekDataLang(taal);
  const ui = getLocalizedPageContent(uiTekst, taal, "verhaalPagina");
  const verhaal = vindVerhaal(slug);

  // Houd URL en taal gelijk: /verhalen/<nl-slug> ↔ /stories/<en-slug>
  useEffect(() => {
    if (!verhaal) return;
    const gewenst = verhaalPath(taal, verhaal);
    if (location.pathname !== gewenst) navigate(gewenst, { replace: true });
  }, [taal, verhaal, location.pathname, navigate]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const terugHref = verhalenBasePath(taal);

  if (!verhaal) {
    return (
      <main style={{ backgroundColor: "var(--achtergrond, #fafaf8)", minHeight: "100vh", paddingTop: "120px" }}>
        <div style={{ maxWidth: "680px", margin: "0 auto", padding: "0 1.5rem", fontFamily: "Instrument Sans, sans-serif" }}>
          <p style={{ color: "var(--tekst-secundair)" }}>{ui.nietGevonden}</p>
          <Link to={terugHref} style={{ color: KERN }}>
            ← {ui.terug}
          </Link>
        </div>
      </main>
    );
  }

  const isConcept = verhaal.vertalingStatus[dataLang] === "concept";
  const licentie = getLicentie(REEKS.licentie);
  const index = verhalenMetEenMoraal.findIndex((v) => v.nr === verhaal.nr);
  const vorige = index > 0 ? verhalenMetEenMoraal[index - 1] : null;
  const volgende = index < verhalenMetEenMoraal.length - 1 ? verhalenMetEenMoraal[index + 1] : null;

  const tekstStijl = {
    fontFamily: "Instrument Sans, sans-serif",
    fontSize: "1.08rem",
    lineHeight: 1.85,
    color: "var(--tekst-primair, #1a2744)",
    margin: "0 0 1.15rem",
  };

  return (
    <main style={{ backgroundColor: "var(--achtergrond, #fafaf8)", minHeight: "100vh", paddingTop: "80px" }}>
      <article style={{ maxWidth: "720px", margin: "0 auto", padding: "2rem 1.5rem 5rem" }}>
        <Link
          to={terugHref}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.35rem",
            fontFamily: "Instrument Sans, sans-serif",
            fontSize: "0.88rem",
            color: KERN,
            textDecoration: "none",
            marginBottom: "1.5rem",
          }}
        >
          <ArrowLeft size={16} aria-hidden /> {ui.terug}
        </Link>

        <motion.img
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          src={verhaal.beeld}
          alt=""
          width="1400"
          height="800"
          style={{ width: "100%", height: "auto", aspectRatio: "7 / 4", objectFit: "cover", borderRadius: "14px", display: "block" }}
        />

        <p
          style={{
            fontSize: "0.75rem",
            fontFamily: "Instrument Sans, sans-serif",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: KERN,
            margin: "1.75rem 0 0.5rem",
          }}
        >
          {REEKS.titel[dataLang]} · {verhaal.nr}
        </p>
        <h1
          style={{
            fontFamily: "Fraunces, serif",
            fontSize: "clamp(1.9rem, 3.4vw, 2.6rem)",
            fontWeight: 600,
            lineHeight: 1.15,
            margin: "0 0 0.75rem",
            color: "var(--tekst-primair, #1a2744)",
          }}
        >
          {verhaal.titel[dataLang]}
        </h1>
        <p style={{ fontFamily: "Instrument Sans, sans-serif", fontSize: "0.9rem", color: "var(--tekst-secundair)", margin: "0 0 2rem" }}>
          <InlineCursief tekst={verhaal.regio[dataLang]} />
        </p>
        {isConcept && ui.conceptVertaling && (
          <p
            role="note"
            style={{
              fontFamily: "Instrument Sans, sans-serif",
              fontSize: "0.85rem",
              lineHeight: 1.6,
              color: "#5f5e5a",
              backgroundColor: "#f0eeea",
              borderRadius: "10px",
              padding: "0.75rem 1rem",
              marginBottom: "1.75rem",
            }}
          >
            {ui.conceptVertaling}
          </p>
        )}

        <div lang={dataLang}>
          {verhaal.alineas[dataLang].map((alinea, i) => (
            <p key={i} style={tekstStijl}>
              {alinea}
            </p>
          ))}
        </div>

        <a
          href={verhaal.pdfNl}
          download
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            fontFamily: "Instrument Sans, sans-serif",
            fontSize: "0.9rem",
            fontWeight: 500,
            color: "#ffffff",
            backgroundColor: KERN,
            padding: "0.6rem 1.1rem",
            borderRadius: "10px",
            textDecoration: "none",
          }}
        >
          <Download size={16} aria-hidden /> {ui.pdf}
        </a>
        {ui.pdfAlleenNl && (
          <p style={{ fontFamily: "Instrument Sans, sans-serif", fontSize: "0.8rem", color: "var(--tekst-secundair)", marginTop: "0.5rem" }}>
            {ui.pdfAlleenNl}
          </p>
        )}

        <footer
          style={{
            marginTop: "2.25rem",
            paddingTop: "1.25rem",
            borderTop: "1px solid var(--rand, #d3d1c7)",
            fontFamily: "Instrument Sans, sans-serif",
            fontSize: "0.82rem",
            lineHeight: 1.65,
            color: "#5f5e5a",
          }}
        >
          <p style={{ margin: "0 0 0.5rem", fontStyle: "italic" }}>
            <strong style={{ fontStyle: "normal" }}>{ui.bron}:</strong> <InlineCursief tekst={verhaal.bron[dataLang]} />
          </p>
          <p style={{ margin: 0 }}>
            {ui.licentie}:{" "}
            <a href={licentie.url[dataLang]} target="_blank" rel="noopener noreferrer" style={{ color: KERN }}>
              {REEKS.licentie}
            </a>
            , {ui.naamsvermelding}.
          </p>
        </footer>

        <nav
          aria-label={REEKS.titel[dataLang]}
          style={{ display: "flex", justifyContent: "space-between", gap: "1rem", marginTop: "2.5rem", fontFamily: "Instrument Sans, sans-serif" }}
        >
          {vorige ? (
            <Link to={verhaalPath(taal, vorige)} style={{ color: KERN, textDecoration: "none", fontSize: "0.88rem", maxWidth: "48%" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                <ArrowLeft size={14} aria-hidden /> {ui.vorige}
              </span>
              <br />
              <span style={{ color: "var(--tekst-secundair)" }}>{vorige.titel[dataLang]}</span>
            </Link>
          ) : (
            <span />
          )}
          {volgende && (
            <Link
              to={verhaalPath(taal, volgende)}
              style={{ color: KERN, textDecoration: "none", fontSize: "0.88rem", textAlign: "right", maxWidth: "48%" }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                {ui.volgende} <ArrowRight size={14} aria-hidden />
              </span>
              <br />
              <span style={{ color: "var(--tekst-secundair)" }}>{volgende.titel[dataLang]}</span>
            </Link>
          )}
        </nav>
      </article>
    </main>
  );
}
