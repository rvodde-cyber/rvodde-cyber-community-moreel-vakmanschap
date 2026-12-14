import { ArrowRight, BookOpen, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { useTaal } from "../context/TaalContext";

const tekst = {
  nl: {
    titel: "Apps",
    intro: "Kleine apps om moreel vakmanschap te oefenen, in de les of met een team. Gratis, zonder account.",
    tillywood: {
      naam: "Tillywood",
      tekst:
        "Een familiebedrijf in parket, vijf jaren, vijf dilemma's. Groepjes lezen, kiezen en verdedigen hun keuze langs het Model Moreel Vakmanschap. Er is geen goed antwoord.",
      meta: "Voor groepsonderwijs, ongeveer negentig minuten voor alle jaren · Nederlands en Engels",
      speel: "Speel Tillywood",
      handleiding: "Docentenhandleiding light",
    },
    ark: {
      naam: "A.R.K. – ASI Reddingskern",
      tekst:
        "Ruimtestation Wachter-7 stelt een superintelligent systeem in dat beslist wie de Dome in mag. Vier fasen, teams op papier, gespreksleider op het digibord.",
      meta: "HBO · ca. 2–3 uur · werkvormpagina en sessie-app",
      start: "Naar A.R.K.",
    },
    jurist: {
      naam: "Juristenzelftest",
      tekst:
        "Wat voor jurist ben jij? Een kaartspel van mr. dr. A.G. Mein (Hogeschool van Amsterdam), digitaal gemaakt met zijn toestemming. Reflectie-instrument, niet bedoeld voor selectie of beoordeling.",
      start: "Start de zelftest",
    },
  },
  en: {
    titel: "Apps",
    intro: "Small apps for practising moral craftsmanship, in class or with a team. Free, no account needed.",
    tillywood: {
      naam: "Tillywood",
      tekst:
        "A family business in parquet, five years, five dilemmas. Groups read, choose and defend their choice along the Moral Craftsmanship Model. There is no right answer.",
      meta: "For group teaching, about ninety minutes for all years · Dutch and English",
      speel: "Play Tillywood",
      handleiding: "Teacher's guide, light",
    },
    ark: {
      naam: "A.R.K. – ASI Rescue Core",
      tekst:
        "Space station Wachter-7 configures a superintelligent system that decides who enters the Dome. Four phases, teams on paper, facilitator on the display.",
      meta: "Higher education · about 2–3 hours · activity page and session app",
      start: "Open A.R.K.",
    },
    jurist: {
      naam: "Juristenzelftest",
      tekst:
        "What kind of lawyer are you? A card game by mr. dr. A.G. Mein (Amsterdam University of Applied Sciences), made digital with his permission. A reflection tool, not intended for selection or assessment.",
      start: "Start the self-test",
    },
  },
};

export default function AppsPagina() {
  const { taal } = useTaal();
  const c = tekst[taal === "nl" ? "nl" : "en"];
  const tw = c.tillywood;
  const ar = c.ark;
  const ju = c.jurist;

  return (
    <main className="bg-achtergrond pt-20">
      <section className="py-16 md:py-24">
        <div className="section-shell">
          <h1 className="font-display text-5xl font-semibold leading-tight text-primair md:text-6xl">{c.titel}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-secundair">{c.intro}</p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <article className="rounded-[2rem] border border-rand bg-white p-7 shadow-sm">
              <h2 className="font-display text-3xl font-semibold text-primair">{tw.naam}</h2>
              <p className="mt-4 leading-7 text-secundair">{tw.tekst}</p>
              <p className="mt-3 text-sm text-secundair">{tw.meta}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {/* Gewone link: Tillywood is een aparte app onder /tillywood/ */}
                <a
                  href={`/tillywood/${taal === "nl" ? "" : "?taal=en"}`}
                  className="inline-flex items-center gap-2 rounded-full bg-primair px-5 py-3 font-semibold text-white"
                >
                  <Play aria-hidden="true" size={18} /> {tw.speel}
                </a>
                <Link
                  to="/apps/tillywood-handleiding"
                  className="inline-flex items-center gap-2 rounded-full border border-rand px-5 py-3 font-semibold text-primair"
                >
                  <BookOpen aria-hidden="true" size={18} /> {tw.handleiding}
                  <ArrowRight aria-hidden="true" size={16} />
                </Link>
              </div>
            </article>

            <article className="rounded-[2rem] border border-rand bg-white p-7 shadow-sm">
              <h2 className="font-display text-3xl font-semibold text-primair">{ar.naam}</h2>
              <p className="mt-4 leading-7 text-secundair">{ar.tekst}</p>
              <p className="mt-3 text-sm text-secundair">{ar.meta}</p>
              <div className="mt-6">
                <a
                  href="/ark/"
                  className="inline-flex items-center gap-2 rounded-full bg-primair px-5 py-3 font-semibold text-white"
                >
                  <Play aria-hidden="true" size={18} /> {ar.start}
                </a>
              </div>
            </article>

            <article className="rounded-[2rem] border border-rand bg-white p-7 shadow-sm">
              <h2 className="font-display text-3xl font-semibold text-primair">{ju.naam}</h2>
              <p className="mt-4 leading-7 text-secundair">{ju.tekst}</p>
              <div className="mt-6">
                <a
                  href="https://juristenzelftest.moreelvakmanschap.nl"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primair px-5 py-3 font-semibold text-white"
                >
                  <Play aria-hidden="true" size={18} /> {ju.start}
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
