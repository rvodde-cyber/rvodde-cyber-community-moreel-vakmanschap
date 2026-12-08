import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { WerkkaartStappen } from '../components/WerkkaartStappen'
import { getDeel, stapVolgorde } from '../lib/content'
import {
  allWerkkaartStappenCompleet,
  canNavigateToDeel,
  isHandelenLocked,
  isStapComplete,
} from '../lib/session'
import { getResumePath } from '../lib/resume'
import { useSessie } from '../context/SessieContext'
import type { StapSleutel } from '../types/casus'
import { tx } from '../lib/taal'

export function WerkkaartPage() {
  const volgnr = Number(useParams().volgnr)
  const navigate = useNavigate()
  const { sessie, saveAntwoord, setStap, commit } = useSessie()

  if (!sessie) return <Navigate to="/start" replace />

  const deel = getDeel(volgnr)
  if (!deel || deel.is_proloog) return <Navigate to={`/deel/${volgnr}`} replace />
  if (!canNavigateToDeel(sessie, volgnr)) {
    return <Navigate to={getResumePath(sessie)} replace />
  }

  const voortgang = sessie.delen[volgnr]
  if (voortgang?.gecommit) {
    if (voortgang.fase === 'tafel') {
      return <Navigate to={`/deel/${volgnr}/tafel`} replace />
    }
    return <Navigate to={`/deel/${volgnr}/reveal`} replace />
  }

  const volgorde = stapVolgorde()
  const huidige: StapSleutel =
    voortgang?.huidigeStap && volgorde.includes(voortgang.huidigeStap)
      ? voortgang.huidigeStap
      : 'zien'

  const stapConfig = deel.werkkaart.find((s) => s.sleutel === huidige)!
  const antwoord = voortgang?.stapAntwoorden[huidige]
  const handelenLocked = isHandelenLocked(sessie, volgnr)
  const idx = volgorde.indexOf(huidige)

  function gaVooruit() {
    if (!isStapComplete(volgnr, huidige, voortgang?.stapAntwoorden[huidige])) {
      return
    }
    if (idx < volgorde.length - 1) {
      setStap(volgnr, volgorde[idx + 1])
    }
  }

  function gaTerug() {
    if (idx > 0) setStap(volgnr, volgorde[idx - 1])
  }

  function legVast() {
    if (!voortgang || !allWerkkaartStappenCompleet(volgnr, voortgang)) return
    commit(volgnr)
    const naarTafel = volgnr !== 0
    navigate(naarTafel ? `/deel/${volgnr}/tafel` : `/deel/${volgnr}/reveal`)
  }

  const stapCompleet = isStapComplete(
    volgnr,
    huidige,
    voortgang?.stapAntwoorden[huidige],
  )
  const allesCompleet =
    voortgang && allWerkkaartStappenCompleet(volgnr, voortgang)

  const stapAccentVar = `--stap-${huidige}`

  return (
    <article
      className="page-card page-card--werkkaart"
      style={{ ['--stap-accent' as string]: `var(${stapAccentVar})` }}
    >
      <h1>{deel.titel}</h1>
      <p className="rol-badge">{deel.rol}</p>
      <WerkkaartStappen huidige={huidige} />
      <h2 className="stap-vraag">{stapConfig.vraag}</h2>
      {stapConfig.aanwijzing && (
        <p className="stap-aanwijzing">{stapConfig.aanwijzing}</p>
      )}

      {stapConfig.invoertype === 'tekst' && (
        <div className="form-field">
          <label className="visually-hidden" htmlFor={`antwoord-${huidige}`}>
            {tx("Jullie antwoord", "Your answer")}
          </label>
          <textarea
            id={`antwoord-${huidige}`}
            value={antwoord?.waarde ?? ''}
            disabled={huidige === 'handelen' && handelenLocked}
            onChange={(e) =>
              saveAntwoord(volgnr, huidige, { waarde: e.target.value })
            }
          />
        </div>
      )}

      {stapConfig.invoertype === 'labels' && (
        <>
          <div className="chip-list" role="group" aria-label={tx("Waardelabels", "Value labels")}>
            {stapConfig.labels?.map((label) => {
              const selected = antwoord?.labels?.includes(label) ?? false
              return (
                <button
                  key={label}
                  type="button"
                  className="chip"
                  aria-pressed={selected}
                  onClick={() => {
                    const prev = antwoord?.labels ?? []
                    const next = selected
                      ? prev.filter((l) => l !== label)
                      : [...prev, label]
                    saveAntwoord(volgnr, huidige, { labels: next })
                  }}
                >
                  {label}
                </button>
              )
            })}
          </div>
          {stapConfig.rijen ? (
            <ol className="rij-lijst">
              {Array.from({ length: stapConfig.rijen.aantal }, (_, i) => {
                const rij = antwoord?.rijen?.[i] ?? { een: '', twee: '' }
                const wijzig = (veld: 'een' | 'twee', tekst: string) => {
                  const rijen = Array.from(
                    { length: stapConfig.rijen!.aantal },
                    (_, j) => antwoord?.rijen?.[j] ?? { een: '', twee: '' },
                  )
                  rijen[i] = { ...rijen[i], [veld]: tekst }
                  const waarde = rijen
                    .map((r, j) =>
                      r.een.trim() || r.twee.trim()
                        ? `${j + 1}. ${r.een.trim()}: ${r.twee.trim()}`
                        : '',
                    )
                    .filter(Boolean)
                    .join('\n')
                  saveAntwoord(volgnr, huidige, { rijen, waarde })
                }
                return (
                  <li key={i} className="rij">
                    <div className="form-field">
                      <label htmlFor={`rij-${i}-een`}>
                        {i + 1}. {stapConfig.rijen!.labelEen}
                      </label>
                      <input
                        id={`rij-${i}-een`}
                        type="text"
                        value={rij.een}
                        onChange={(e) => wijzig('een', e.target.value)}
                      />
                    </div>
                    <div className="form-field">
                      <label htmlFor={`rij-${i}-twee`}>
                        {stapConfig.rijen!.labelTwee}
                      </label>
                      <textarea
                        id={`rij-${i}-twee`}
                        value={rij.twee}
                        onChange={(e) => wijzig('twee', e.target.value)}
                      />
                    </div>
                  </li>
                )
              })}
            </ol>
          ) : (
            <div className="form-field">
              <label htmlFor="wegen-toelichting">
                {tx("Jullie toelichting", "Your explanation")}
              </label>
              <textarea
                id="wegen-toelichting"
                value={antwoord?.waarde ?? ''}
                onChange={(e) =>
                  saveAntwoord(volgnr, huidige, { waarde: e.target.value })
                }
              />
            </div>
          )}
        </>
      )}

      {stapConfig.invoertype === 'keuze' && (
        <>
          <fieldset className="radio-list">
            <legend className="visually-hidden">
              {tx("Maak een keuze", "Make a choice")}
            </legend>
            {stapConfig.opties?.map((optie) => (
              <label key={optie} className="radio-option">
                <input
                  type="radio"
                  name="handelen-keuze"
                  checked={antwoord?.keuze === optie}
                  disabled={handelenLocked}
                  onChange={() =>
                    saveAntwoord(volgnr, huidige, { keuze: optie })
                  }
                />
                <span>{optie}</span>
              </label>
            ))}
          </fieldset>
          <div className="form-field">
            <label htmlFor="motivatie">
              {tx("Waarom kiezen jullie dit?", "Why do you choose this?")}
            </label>
            <textarea
              id="motivatie"
              value={antwoord?.motivatie ?? ''}
              disabled={handelenLocked}
              onChange={(e) =>
                saveAntwoord(volgnr, huidige, { motivatie: e.target.value })
              }
            />
          </div>
          {handelenLocked && (
            <p className="locked-hint">
              {tx("Jullie keuze bij Handelen ligt vast. Dat is de bedoeling: zo kunnen jullie straks eerlijk terugkijken.", "Your choice at Act is locked. That is the point: it lets you look back honestly later.")}
            </p>
          )}
        </>
      )}

      {huidige === 'volhouden' &&
        deel.drukscenario &&
        deel.drukscenario.trim() !== stapConfig.vraag.trim() && (
        <p>
          <strong>{tx("Als de druk oploopt:", "When the pressure rises:")}</strong> {deel.drukscenario}
        </p>
      )}

      <div className="btn-row">
        {idx > 0 && (
          <button type="button" className="btn btn-secondary" onClick={gaTerug}>
            {tx("Een stap terug", "One step back")}
          </button>
        )}
        {idx < volgorde.length - 1 && (
          <button
            type="button"
            className="btn btn-primary"
            disabled={!stapCompleet}
            onClick={gaVooruit}
          >
            {tx("Naar de volgende stap", "To the next step")}
          </button>
        )}
        {idx === volgorde.length - 1 && (
          <button
            type="button"
            className="btn btn-primary"
            disabled={!allesCompleet}
            onClick={legVast}
          >
            {tx("Leg jullie keuze vast en ga verder", "Lock in your choice and continue")}
          </button>
        )}
      </div>
    </article>
  )
}