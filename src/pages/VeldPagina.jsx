import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import IngangKop, { fadeUp } from "../components/IngangKop";
import { useTaal } from "../context/TaalContext";
import { linksNaarHetVeld } from "../data/linksNaarHetVeld";
import { getBibliotheekDataLang, getLocalizedPageContent } from "../data/vertalingen";

const uiTekst = {
  nl: {
    label: "Verder kijken",
    titel: "Links naar het veld",
    intro:
      "Moreel vakmanschap groeit niet alleen op deze site. Hier vind je organisaties en initiatieven die het filosofische en ethische gesprek levend houden, in Nederland en daarbuiten. We noemen ze omdat ze inhoudelijk iets toevoegen, niet omdat iemand ervoor betaalt.",
    groepen: { nederland: "In Nederland", internationaal: "Internationaal" },
    criteria:
      "Internationaal kiezen we alleen gevestigde universitaire centra en beroeps- of wetenschappelijke verenigingen zonder winstoogmerk, met openbaar materiaal dat bruikbaar is in het onderwijs.",
    leeg: "De eerste links verschijnen hier binnenkort.",
    tip: "Mis je een organisatie? Laat het ons weten via",
  },
  en: {
    label: "Look further",
    titel: "Links to the field",
    intro:
      "Moral craftsmanship does not only grow on this site. Here you will find organisations and initiatives that keep the philosophical and ethical conversation alive, in the Netherlands and beyond. We list them because they add something of substance, not because anyone pays for it.",
    groepen: { nederland: "In the Netherlands", internationaal: "International" },
    criteria:
      "Internationally we only list established university centres and non-profit professional or scholarly associations whose public materials are useful for teaching.",
    leeg: "The first links will appear here soon.",
    tip: "Missing an organisation? Let us know at",
  },
};

function hostnaam(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function VeldPagina() {
  const { taal, t } = useTaal();
  const dataLang = getBibliotheekDataLang(taal);
  const ui = getLocalizedPageContent(uiTekst, taal, "veldPagina");

  return (
    <main style={{ backgroundColor: "var(--achtergrond, #fafaf8)", minHeight: "100vh", paddingTop: "80px" }}>
      <IngangKop label={ui.label} titel={ui.titel} intro={ui.intro} />

      <section style={{ padding: "1rem 1.5rem 5rem", maxWidth: "900px", margin: "0 auto" }}>
        {linksNaarHetVeld.length === 0 && <p className="text-secundair">{ui.leeg}</p>}

        {["nederland", "internationaal"].map((groep) => {
          const links = linksNaarHetVeld.filter((link) => link.groep === groep);
          if (links.length === 0) return null;
          return (
            <div key={groep} className="mb-10">
              <h2 className="mb-2 font-display text-2xl text-primair">{ui.groepen[groep]}</h2>
              {groep === "internationaal" && <p className="mb-4 text-sm leading-6 text-secundair">{ui.criteria}</p>}
              <ul className="m-0 mt-4 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2">
                {links.map((link, i) => {
                  const tekst = link[dataLang] ?? link.nl;
                  return (
                    <motion.li
                      key={link.id}
                      id={link.id}
                      variants={fadeUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      custom={i}
                    >
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex h-full flex-col rounded-2xl border border-rand bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-warm focus:outline-none focus-visible:ring-4 focus-visible:ring-[#534ab7]/30"
                        style={{ borderTop: "3px solid #534ab7" }}
                      >
                        <span className="flex items-start justify-between gap-3">
                          <span className="font-display text-xl font-semibold leading-snug text-primair">{link.naam}</span>
                          <ExternalLink size={18} className="mt-1 shrink-0 text-[#534ab7]" aria-hidden />
                        </span>
                        <span className="mt-2 flex-1 text-[0.95rem] leading-7 text-secundair">{tekst.omschrijving}</span>
                        <span className="mt-3 text-sm font-semibold text-[#534ab7] group-hover:underline">{hostnaam(link.url)}</span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </div>
          );
        })}

        <p className="mt-2 text-sm text-secundair">{ui.tip}{" "}<a className="underline-offset-2 hover:underline" href={`mailto:${t.footer.contact}`}>{t.footer.contact}</a>.</p>
      </section>
    </main>
  );
}
