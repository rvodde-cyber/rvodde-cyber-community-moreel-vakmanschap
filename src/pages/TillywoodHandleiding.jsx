import { ArrowLeft, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { useTaal } from "../context/TaalContext";
import { tillywoodHandleiding } from "../data/tillywoodHandleiding";

const kop = "font-display text-3xl font-semibold text-primair md:text-4xl";
const lijst = "mt-4 list-disc space-y-2 pl-6 leading-7 text-secundair";

function Sectie({ titel, children }) {
  return (
    <section className="mt-12">
      <h2 className={kop}>{titel}</h2>
      {children}
    </section>
  );
}

function Vet({ k, t }) {
  return (
    <li>
      <strong className="text-primair">{k}</strong> {t}
    </li>
  );
}

export default function TillywoodHandleiding() {
  const { taal } = useTaal();
  const h = tillywoodHandleiding[taal === "nl" ? "nl" : "en"];
  const j = h.jaren;

  return (
    <main className="bg-achtergrond pt-20">
      <article className="section-shell max-w-3xl py-16 md:py-24">
        <Link to="/apps" className="inline-flex items-center gap-2 text-sm font-semibold text-secundair hover:underline">
          <ArrowLeft aria-hidden="true" size={16} /> {h.terug}
        </Link>
        <h1 className="mt-6 font-display text-5xl font-semibold leading-tight text-primair md:text-6xl">{h.titel}</h1>
        <p className="mt-2 text-lg text-secundair">{h.ondertitel}</p>
        <p className="mt-6 text-lg leading-8 text-secundair">{h.intro}</p>
        <a
          href={`/tillywood/${taal === "nl" ? "" : "?taal=en"}`}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-primair px-5 py-3 font-semibold text-white"
        >
          <Play aria-hidden="true" size={18} /> {h.speel}
        </a>

        <Sectie titel={h.waarom.titel}>
          <p className="mt-4 leading-7 text-secundair">{h.waarom.intro}</p>
          <ul className={lijst}>{h.waarom.items.map(([k, t]) => <Vet key={k} k={k} t={t} />)}</ul>
          <p className="mt-4 leading-7 text-secundair">{h.waarom.slot}</p>
        </Sectie>

        <Sectie titel={h.voor.titel}>
          <ul className={lijst}>{h.voor.items.map((t) => <li key={t}>{t}</li>)}</ul>
        </Sectie>

        <Sectie titel={h.les.titel}>
          <p className="mt-4 leading-7 text-secundair">{h.les.intro}</p>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-rand bg-white">
            <table className="w-full text-left text-secundair">
              <thead>
                <tr className="border-b border-rand text-primair">
                  {h.les.kop.map((k) => <th key={k} className="px-4 py-3 font-semibold">{k}</th>)}
                </tr>
              </thead>
              <tbody>
                {h.les.rijen.map((r) => (
                  <tr key={r[0]} className="border-b border-rand last:border-0">
                    {r.map((c, i) => <td key={i} className="px-4 py-3">{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3 className="mt-8 font-display text-2xl font-semibold text-primair">{h.les.ritmeTitel}</h3>
          <ol className="mt-4 list-decimal space-y-2 pl-6 leading-7 text-secundair">
            {h.les.ritme.map(([k, t]) => <Vet key={k} k={k} t={t} />)}
          </ol>
          <p className="mt-4 leading-7 text-secundair">{h.les.ritmeSlot}</p>
        </Sectie>

        <Sectie titel={j.titel}>
          <p className="mt-4 leading-7 text-secundair">{j.intro}</p>
          {j.items.map((y) => (
            <div key={y.titel} className="mt-8">
              <h3 className="font-display text-2xl font-semibold text-primair">{y.titel}</h3>
              <p className="mt-2 leading-7 text-secundair">{y.tekst}</p>
              <ul className={lijst}>
                <Vet k={j.keuzeLabel} t={y.keuze} />
                {y.vragen.map((v) => <Vet key={v} k={j.vraagLabel} t={v} />)}
                <Vet k={j.vergaderLabel} t={y.vergadering} />
                <Vet k={j.luchtigLabel} t={y.luchtig} />
              </ul>
            </div>
          ))}
        </Sectie>

        <Sectie titel={h.vragen.titel}>
          <p className="mt-4 leading-7 text-secundair">{h.vragen.intro}</p>
          <ul className={lijst}>{h.vragen.items.map(([k, t]) => <Vet key={k} k={k} t={t} />)}</ul>
          <p className="mt-4 leading-7 text-secundair">{h.vragen.slot}</p>
        </Sectie>

        <Sectie titel={h.stroef.titel}>
          <ul className={lijst}>{h.stroef.items.map(([k, t]) => <Vet key={k} k={k} t={t} />)}</ul>
        </Sectie>

        <Sectie titel={h.afsluiting.titel}>
          <p className="mt-4 leading-7 text-secundair">{h.afsluiting.intro}</p>
          <ol className="mt-4 list-decimal space-y-2 pl-6 leading-7 text-secundair">
            {h.afsluiting.vragen.map((v) => <li key={v}>{v}</li>)}
          </ol>
          <p className="mt-4 leading-7 text-secundair">
            {h.afsluiting.slotVoor}
            <em>{h.afsluiting.zin}</em>
            {h.afsluiting.slotNa}
          </p>
          <p className="mt-4 leading-7 text-secundair">{h.afsluiting.privacy}</p>
        </Sectie>
      </article>
    </main>
  );
}
