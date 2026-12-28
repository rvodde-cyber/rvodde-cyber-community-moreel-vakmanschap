import { useState } from "react";
import { motion } from "framer-motion";
import { useTaal } from "../context/TaalContext";

const inputClassName =
  "w-full rounded-2xl border border-rand bg-surface px-4 py-3 text-base font-normal text-primair outline-none transition focus:border-[#534ab7] focus:ring-4 focus:ring-[#534ab7]/10";
const labelClassName = "grid content-start gap-2 text-sm font-semibold text-primair";

/** Vangnet als versturen niet lukt: een ingevulde mail in het eigen mailprogramma. */
function maakMailLink(a, g) {
  const body = [
    `${a.voornaamLabel}: ${g.voornaam}`,
    `${a.achternaamLabel}: ${g.achternaam}`,
    `${a.emailLabel}: ${g.email}`,
    `${a.organisatieLabel}: ${g.organisatie}`,
    `${a.vraagLabel}: ${g.bericht}`,
    `[${g.nieuwsbrief ? "x" : " "}] ${a.nieuwsbriefLabel}`,
  ].join("\n");
  return `mailto:${a.emailTo}?subject=${encodeURIComponent(a.emailSubject)}&body=${encodeURIComponent(body)}`;
}

export default function Aanmelden() {
  const { t } = useTaal();
  const a = t.aanmelden;
  const [status, setStatus] = useState("invullen");
  const [verstuurd, setVerstuurd] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const veld = (naam) => String(formData.get(naam) || "").trim();
    const gegevens = {
      voornaam: veld("voornaam"),
      achternaam: veld("achternaam"),
      email: veld("email"),
      organisatie: veld("organisatie"),
      bericht: veld("bericht"),
      nieuwsbrief: formData.get("nieuwsbrief") === "ja",
      website: veld("website"),
    };
    setVerstuurd(gegevens);
    setStatus("bezig");

    try {
      const antwoord = await fetch("/api/aanmelden", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(gegevens),
      });
      const resultaat = await antwoord.json();
      setStatus(antwoord.ok && resultaat.ok ? "gelukt" : "fout");
    } catch {
      setStatus("fout");
    }
  };

  return (
    <section id="aanmelden" className="bg-achtergrond pb-16 pt-12 md:pb-24 md:pt-16">
      <motion.div
        className="section-shell"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <div className="grid gap-10 rounded-[2.5rem] border border-rand bg-surface p-7 shadow-warm md:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:p-12">
          <div>
            <h1 className="pagina-titel">{a.titel}</h1>
            <p className="mt-4 text-lg leading-8 text-secundair">{a.subtitel}</p>
            <p className="mt-4 text-base leading-7 text-secundair">{a.hint}</p>
          </div>

          {status === "gelukt" ? (
            <div role="status" className="self-center rounded-2xl border border-rand bg-achtergrond p-7">
              <h2 className="text-2xl font-semibold text-primair">{a.geluktTitel}</h2>
              <p className="mt-3 text-base leading-7 text-secundair">{a.geluktTekst}</p>
            </div>
          ) : (
            <form className="grid gap-5" onSubmit={handleSubmit}>
              <p className="text-sm text-secundair">{a.verplicht}</p>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className={labelClassName}>
                  <span>{a.voornaamLabel} *</span>
                  <input required name="voornaam" type="text" maxLength={80} autoComplete="given-name" className={inputClassName} />
                </label>
                <label className={labelClassName}>
                  <span>{a.achternaamLabel} *</span>
                  <input required name="achternaam" type="text" maxLength={120} autoComplete="family-name" className={inputClassName} />
                </label>
              </div>

              <label className={labelClassName}>
                <span>{a.emailLabel} *</span>
                <input required name="email" type="email" maxLength={254} autoComplete="email" className={inputClassName} />
              </label>

              <label className={labelClassName}>
                {a.organisatieLabel}
                <input name="organisatie" type="text" maxLength={160} autoComplete="organization" className={inputClassName} />
              </label>

              <label className={labelClassName}>
                {a.vraagLabel}
                <span className="font-normal text-secundair">{a.vraagHint}</span>
                <textarea name="bericht" rows={4} maxLength={3000} className={`${inputClassName} resize-y`} />
              </label>

              <label className="flex items-start gap-3 text-base leading-7 text-primair">
                <input name="nieuwsbrief" type="checkbox" value="ja" className="mt-1 h-5 w-5 shrink-0 accent-[#534ab7]" />
                {a.nieuwsbriefLabel}
              </label>

              {/* Onzichtbaar voor bezoekers; alleen spamrobots vullen dit in. */}
              <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

              <p className="text-sm leading-6 text-secundair">{a.privacy}</p>

              {status === "fout" && (
                <div role="alert" className="rounded-2xl border border-[#b3261e] p-4 text-base leading-7 text-primair">
                  <p>{a.foutTekst}</p>
                  <a href={maakMailLink(a, verstuurd)} className="font-semibold text-[#534ab7] underline underline-offset-2">
                    {a.mailKnop}
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "bezig"}
                className="mt-2 rounded-full bg-[#534ab7] px-8 py-4 text-base font-semibold text-white shadow-warm transition hover:-translate-y-0.5 hover:bg-[#433aa0] focus:outline-none focus:ring-4 focus:ring-[#534ab7]/20 disabled:opacity-60"
              >
                {status === "bezig" ? a.bezig : a.knop}
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </section>
  );
}
