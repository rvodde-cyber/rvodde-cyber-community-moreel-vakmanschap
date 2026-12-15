import { motion } from "framer-motion";
import { BookMarked, FileText } from "lucide-react";
import IngangKop, { fadeUp } from "../components/IngangKop";
import { useTaal } from "../context/TaalContext";
import { artikelenEnUitgaven } from "../data/artikelenEnUitgaven";
import { stappen } from "../data/stappen";
import { getBibliotheekDataLang, getLocalizedPageContent } from "../data/vertalingen";

const uiTekst = {
  nl: {
    label: "Verder lezen",
    titel: "Artikelen & uitgaven",
    intro:
      "Boeken, artikelen en rapporten die het gesprek over moreel vakmanschap verdiepen. Steeds met een korte, inhoudelijke bespreking en de stap uit het model waar ze bij helpen. Dit is een leesplank, geen etalage: we bespreken, we verkopen niet.",
    kop: "Besproken",
    leeg: "De eerste besprekingen verschijnen hier binnenkort.",
    inVoorbereiding: "Bespreking in voorbereiding",
    naarUitgave: "Naar de uitgave →",
    bronnen: "Bronnen",
    types: { boek: "Boek", artikel: "Artikel", rapport: "Rapport" },
    stapLabel: "Stap",
  },
  en: {
    label: "Further reading",
    titel: "Articles & publications",
    intro:
      "Books, articles and reports that deepen the conversation about moral craftsmanship. Each comes with a short review and the step of the model it supports. This is a reading shelf, not a shop window: we review, we do not sell.",
    kop: "Reviewed",
    leeg: "The first reviews will appear here soon.",
    inVoorbereiding: "Review in preparation",
    naarUitgave: "Go to the publication →",
    bronnen: "References",
    types: { boek: "Book", artikel: "Article", rapport: "Report" },
    stapLabel: "Step",
  },
};

function stapInfo(slug, dataLang) {
  const index = ["zien", "voelen", "wegen", "handelen", "volhouden"].indexOf(slug);
  if (index < 0) return null;
  const stap = stappen[index];
  return { kleur: stap.kleur, naam: dataLang === "nl" ? stap.naam : stap.engelsNaam };
}

export default function ArtikelenPagina() {
  const { taal } = useTaal();
  const dataLang = getBibliotheekDataLang(taal);
  const ui = getLocalizedPageContent(uiTekst, taal, "artikelenPagina");
  const items = artikelenEnUitgaven;
  const apaLijst = items.map((item) => item.apa).filter(Boolean).sort((a, b) => a.localeCompare(b));

  return (
    <main style={{ backgroundColor: "var(--achtergrond, #fafaf8)", minHeight: "100vh", paddingTop: "80px" }}>
      <IngangKop label={ui.label} titel={ui.titel} intro={ui.intro} />

      <section style={{ padding: "1rem 1.5rem 5rem", maxWidth: "900px", margin: "0 auto" }}>
        <h2 className="mb-5 font-display text-2xl text-primair">{ui.kop}</h2>

        {items.length === 0 ? (
          <p className="text-secundair">{ui.leeg}</p>
        ) : (
          <ul className="m-0 flex list-none flex-col gap-4 p-0">
            {items.map((item, i) => {
              const tekst = item[dataLang] ?? item.nl;
              const stap = stapInfo(item.stap, dataLang);
              const kleur = stap?.kleur ?? "#534ab7";
              const Icoon = item.type === "boek" ? BookMarked : FileText;
              const klaar = item.status === "gepubliceerd" && tekst.bespreking;

              return (
                <motion.li
                  key={item.id}
                  id={item.id}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i}
                  className="scroll-mt-28 rounded-2xl border border-rand bg-white p-5"
                  style={{ borderLeft: `4px solid ${kleur}` }}
                >
                  <div className="flex items-start gap-3">
                    <Icoon size={22} strokeWidth={1.6} className="mt-0.5 shrink-0" style={{ color: kleur }} aria-hidden />
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-semibold uppercase tracking-wide text-secundair">
                          {ui.types[item.type] ?? item.type}
                        </span>
                        {stap && (
                          <span
                            className="rounded-full border bg-white px-2 py-0.5 font-semibold"
                            style={{ color: stap.kleur, borderColor: stap.kleur }}
                          >
                            {ui.stapLabel}: {stap.naam}
                          </span>
                        )}
                        {!klaar && (
                          <span className="rounded-full bg-[#f0eeea] px-2 py-0.5 text-[#5f5e5a]">{ui.inVoorbereiding}</span>
                        )}
                      </div>
                      <p className="font-display text-xl font-semibold leading-snug text-primair">{tekst.titel}</p>
                      <p className="mt-0.5 text-sm text-secundair">
                        {item.auteurs}
                        {item.jaar ? ` (${item.jaar})` : ""}
                      </p>
                      {klaar && <p className="mt-3 text-[0.95rem] leading-7 text-secundair">{tekst.bespreking}</p>}
                      {klaar && item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-block text-sm font-semibold hover:underline"
                          style={{ color: kleur }}
                        >
                          {ui.naarUitgave}
                        </a>
                      )}
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        )}

        {apaLijst.length > 0 && (
          <div className="mt-12 border-t border-rand pt-6">
            <h2 className="mb-3 font-display text-xl text-primair">{ui.bronnen}</h2>
            <ul className="m-0 list-none space-y-2 p-0 text-sm leading-6 text-secundair">
              {apaLijst.map((apa) => (
                <li key={apa} className="pl-6 -indent-6">{apa}</li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </main>
  );
}
