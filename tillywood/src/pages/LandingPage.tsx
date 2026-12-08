import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PublicHeader } from '../components/PublicHeader'
import { Tegeltje } from '../components/Tegeltje'
import { casus, stapLabel, stapVolgorde } from '../lib/content'
import { isDecember } from '../lib/december'
import { landingHeroBeeld, onBeeldError } from '../lib/images'
import { getResumePath } from '../lib/resume'
import { useSessie } from '../context/SessieContext'
import { tx } from '../lib/taal'
export function LandingPage() {
  const { sessie, wisGegevens, storageFout, clearStorageFout } = useSessie()
  const navigate = useNavigate()
  const december = isDecember()
  const hero = landingHeroBeeld(december)
  const [heroFailed, setHeroFailed] = useState(false)

  function beginOpnieuw() {
    if (
      window.confirm(
        tx("Weet je het zeker? Als jullie opnieuw beginnen, worden jullie antwoorden, tafelnotities en voortgang gewist.", "Are you sure? If you start over, your answers, table notes and progress will be erased."),
      )
    ) {
      wisGegevens()
    }
  }

  return (
    <div
      className="landing-page"
      data-december={december ? '' : undefined}
    >
      <a href="#landing-inhoud" className="skip-link">
        {tx("Ga naar hoofdinhoud", "Skip to main content")}
      </a>
      <PublicHeader />
      <main id="landing-inhoud">
        <section
          className="landing-hero"
          aria-labelledby="landing-titel"
          data-firefly-prompt={hero.firefly_prompt}
        >
          {!heroFailed && (
            <img
              className="landing-hero__beeld"
              src={hero.src}
              alt={hero.alt}
              width={1600}
              height={900}
              decoding="async"
              onError={(e) => {
                onBeeldError(e, 'proloog', hero.usesEindejaar)
                if (e.currentTarget.style.display === 'none') {
                  setHeroFailed(true)
                }
              }}
            />
          )}
          <div className="landing-hero__overlay" aria-hidden="true" />
          <div className="landing-hero__inhoud landing-animate-in">
            <h1 id="landing-titel" className="landing-hero__titel">
              {casus.titel}
            </h1>
            <p className="landing-hero__ondertitel">{casus.ondertitel}</p>
            <p className="landing-hero__pitch">
              {tx("Een familiebedrijf met een goede naam. Vijf jaar, vijf dilemma's. Wat doe jij wanneer het moeilijk wordt?", "A family business with a good name. Five years, five dilemmas. What do you do when things get difficult?")}
            </p>
            <Link to="/start" className="btn btn-primary landing-hero__cta">
              {tx("Begin het verhaal", "Begin the story")}
            </Link>
            {sessie && !sessie.afgerond && (
              <div className="landing-hero__sessie landing-animate-in landing-animate-in--delay">
                <button
                  type="button"
                  className="btn btn-secondary landing-hero__cta-sec"
                  onClick={() => navigate(getResumePath(sessie))}
                >
                  {tx("Ga verder waar jullie waren", "Continue where you left off")}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary landing-hero__cta-sec"
                  onClick={beginOpnieuw}
                >
                  {tx("Begin opnieuw", "Start over")}
                </button>
              </div>
            )}
            {sessie?.afgerond && (
              <div className="landing-hero__sessie landing-animate-in landing-animate-in--delay">
                <Link to="/epiloog" className="btn btn-secondary landing-hero__cta-sec">
                  {tx("Bekijk de epiloog", "View the epilogue")}
                </Link>
              </div>
            )}
          </div>
        </section>

        {storageFout && (
          <div className="storage-melding landing-storage" role="alert">
            <p>{storageFout}</p>
            <button type="button" className="btn-link" onClick={clearStorageFout}>
              {tx("Sluiten", "Close")}
            </button>
          </div>
        )}

        <div className="landing-body">
          {december && (
            <aside className="landing-december landing-animate-in" aria-label={tx("Eindejaarstip", "Year-end tip")}>
              <p>
                {tx("Het is december: speel de eindejaarsversie met een tafelvraag per jaar.", "It's December: play the year-end edition with a table question for each year.")}{' '}
                <Link to="/start?variant=eindejaar">{tx("Naar de eindejaarsversie", "To the year-end edition")}</Link>
              </p>
            </aside>
          )}

          <section className="landing-tegel landing-animate-in" aria-label={tx("De spreuk van Tillywood", "Tillywood's motto")}>
            <Tegeltje
              tekst={casus.organisatie.kernwaarde}
              bijschrift={tx("De spreuk bij de receptie van Tillywood", "The motto at Tillywood's reception")}
            />
          </section>

          <div className="landing-cards">
            <article className="landing-card landing-animate-in landing-animate-in--delay">
              <h2>{tx("Vijf jaar, vijf dilemma's", "Five years, five dilemmas")}</h2>
              <p>
                {tx("Een AI-uitrol, een reorganisatie, een verzwegen vervuiling, een overname en de prijs van succes. Elk jaar vraagt om een keuze zonder makkelijk antwoord.", "An AI rollout, a reorganisation, a concealed pollution case, a takeover and the price of success. Every year asks for a choice without an easy answer.")}
              </p>
            </article>
            <article className="landing-card landing-animate-in landing-animate-in--delay">
              <h2>{tx("Vijf stappen", "Five steps")}</h2>
              <div className="stap-chips" aria-label={tx("Werkkaartstappen", "Worksheet steps")}>
                {stapVolgorde().map((stap) => (
                  <span key={stap} className={`stap-chip stap-chip--${stap}`}>
                    {stapLabel(stap)}
                  </span>
                ))}
              </div>
              <p className="landing-stap-hint">
                {tx("Zien, Voelen, Wegen, Handelen en Volhouden. Wie denkt klaar te zijn met kiezen, begint weer bij Zien: in de epiloog kijken jullie terug op jullie eigen antwoorden.", "See, Feel, Weigh, Act and Persevere. Anyone who thinks they are done choosing starts again at See: in the epilogue you look back at your own answers.")}
              </p>
            </article>
            <article className="landing-card landing-animate-in landing-animate-in--delay">
              <h2>{tx("Samen in een groep", "Together as a group")}</h2>
              <p>
                {tx("Alle vijf de jaren kunnen in negentig minuten, of neem per jaar een eigen les. Er bestaat geen goed of fout antwoord: de app bewaart wat jullie bespraken, zodat jullie er later op kunnen terugkijken.", "All five years fit in ninety minutes, or take a session per year. There is no right or wrong answer: the app keeps what you discussed so you can look back on it later.")}
              </p>
            </article>
          </div>

          <p className="landing-privacy">
            {tx("Alles blijft in deze browser. Geen tracking.", "Everything stays in this browser. No tracking.")}{' '}
            <Link to="/start#privacy">{tx("Lees de volledige privacytekst", "Read the full privacy text")}</Link>
          </p>
        </div>
      </main>
      <footer className="landing-footer">
        <p>{tx("Model Moreel Vakmanschap — Lectoraat Ethisch Werken, Fontys", "Moral Craftsmanship Model — Professorship Ethical Work, Fontys")}</p>
      </footer>
    </div>
  )
}