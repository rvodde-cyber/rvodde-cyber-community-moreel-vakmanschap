import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { PublicHeader } from '../components/PublicHeader'
import { casus } from '../lib/content'
import { useSessie } from '../context/SessieContext'
import type { Variant } from '../types/casus'
import { tx } from '../lib/taal'

export function StartPage() {
  const { sessie, startSessie, storageFout, clearStorageFout } = useSessie()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [teamnaam, setTeamnaam] = useState('')
  const [eindejaar, setEindejaar] = useState(false)
  const [fout, setFout] = useState('')

  useEffect(() => {
    if (searchParams.get('variant') === 'eindejaar') {
      setEindejaar(true)
    }
  }, [searchParams])

  const variantInGebruik =
    sessie && !sessie.afgerond
      ? sessie.variant === 'eindejaar'
        ? tx("Eindejaarsversie", "Year-end edition")
        : tx("Standaardversie", "Standard edition")
      : null

  function handleStart(e: FormEvent) {
    e.preventDefault()
    if (sessie && !sessie.afgerond) {
      setFout(
        tx("Jullie zijn al begonnen. Ga terug naar het begin om verder te spelen of opnieuw te starten.", "You have already started. Go back to the start to continue or begin again."),
      )
      return
    }
    const naam = teamnaam.trim()
    if (naam.length < 2) {
      setFout(tx("Geef jullie team een naam van minstens twee tekens.", "Give your team a name of at least two characters."))
      return
    }
    const variant: Variant = eindejaar ? 'eindejaar' : 'standaard'
    startSessie(naam, variant)
    navigate('/deel/0')
  }

  return (
    <div className="start-page-wrap">
      <PublicHeader />
      <main className="app-main">
        <article className="page-card">
          <h1>{casus.titel}</h1>
          <p>{casus.ondertitel}</p>
          <p>{casus.organisatie.beschrijving}</p>
          <p>
            <strong>{tx("Kernwaarde:", "Core value:")}</strong> {casus.organisatie.kernwaarde}
          </p>

          {variantInGebruik && (
            <p className="variant-vast" role="status">
              {tx("Er loopt een sessie in de", "A session is running in the")} <strong>{variantInGebruik}</strong>.{' '}
              {tx("De variant staat vast na de start.", "The edition is fixed after the start.")}{' '}
              <Link to="/">{tx("Terug naar het begin", "Back to the start")}</Link>
            </p>
          )}

          {storageFout && (
            <div className="storage-melding" role="alert">
              <p>{storageFout}</p>
              <button type="button" className="btn-link" onClick={clearStorageFout}>
                {tx("Sluiten", "Close")}
              </button>
            </div>
          )}

          <section
            className="privacy-kader"
            aria-labelledby="privacy-kop"
            id="privacy"
          >
            <h2 id="privacy-kop">Privacy</h2>
            <p>
              {tx("Alles wat jullie invullen blijft in deze browser (localStorage). Er gaat niets naar een server en niemand houdt jullie bij. Met “Wis jullie gegevens” verwijder je alles in één keer.", "Everything you enter stays in this browser (localStorage). Nothing is sent to a server and nobody tracks you. With “Erase your data” you remove everything at once.")}
            </p>
          </section>

          <form onSubmit={handleStart}>
            <div className="form-field">
              <label htmlFor="teamnaam">{tx("Teamnaam", "Team name")}</label>
              <input
                id="teamnaam"
                type="text"
                autoComplete="off"
                value={teamnaam}
                onChange={(e) => setTeamnaam(e.target.value)}
                disabled={Boolean(sessie && !sessie.afgerond)}
              />
            </div>

            <label className="variant-toggle">
              <input
                type="checkbox"
                checked={eindejaar}
                onChange={(e) => setEindejaar(e.target.checked)}
                disabled={Boolean(sessie && !sessie.afgerond)}
              />
              <span>{tx("Eindejaarsversie", "Year-end edition")}</span>
            </label>

            <div aria-live="assertive" className="form-fout">
              {fout ? <p role="alert">{fout}</p> : null}
            </div>

            <div className="btn-row">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={Boolean(sessie && !sessie.afgerond)}
              >
                {tx("Begin het verhaal", "Begin the story")}
              </button>
              <Link to="/" className="btn btn-secondary">
                {tx("Terug", "Back")}
              </Link>
            </div>
          </form>
        </article>
      </main>
    </div>
  )
}