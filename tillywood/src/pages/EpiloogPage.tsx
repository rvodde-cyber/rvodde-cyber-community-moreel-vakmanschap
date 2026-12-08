import { Navigate } from 'react-router-dom'
import { Tegeltje } from '../components/Tegeltje'
import { BeeldPlaat } from '../components/BeeldPlaat'
import { VerhaalIntro } from '../components/VerhaalIntro'
import { casus, getDeel, getEindejaarDeel, stapLabel, stapVolgorde } from '../lib/content'
import { useSessie } from '../context/SessieContext'
import { getResumePath } from '../lib/resume'
import { tx } from '../lib/taal'

function PlaybackKolom({
  titel,
  volgnr,
}: {
  titel: string
  volgnr: number
}) {
  const { sessie } = useSessie()
  if (!sessie) return null
  const deel = getDeel(volgnr)
  const voortgang = sessie.delen[volgnr]
  if (!deel || !voortgang) {
    return (
      <div className="playback-kolom">
        <h3>{titel}</h3>
        <p>{tx("Hier is nog niets ingevuld.", "Nothing has been filled in here yet.")}</p>
      </div>
    )
  }

  return (
    <div className="playback-kolom">
      <h3>{titel}</h3>
      {stapVolgorde().map((stap) => {
        const config = deel.werkkaart.find((s) => s.sleutel === stap)
        const a = voortgang.stapAntwoorden[stap]
        if (!config || !a) return null
        return (
          <div key={stap} className="playback-item">
            <h4>{stapLabel(stap)}</h4>
            {a.labels?.length ? <p>
                {tx("Waarden:", "Values:")} {a.labels.join('; ')}
              </p> : null}
            {a.keuze ? <p>
                {tx("Keuze:", "Choice:")} {a.keuze}
              </p> : null}
            {a.motivatie ? <p>
                {tx("Onderbouwing:", "Rationale:")} {a.motivatie}
              </p> : null}
            {a.waarde.trim() ? <p>{a.waarde}</p> : null}
          </div>
        )
      })}
    </div>
  )
}

export function EpiloogPage() {
  const { sessie } = useSessie()
  if (!sessie) return <Navigate to="/start" replace />
  if (!sessie.afgerond) {
    return <Navigate to={getResumePath(sessie)} replace />
  }

  const ej = getEindejaarDeel('epiloog')
  const epiloogBeeld =
    ej?.eindejaar.beeld ?? {
      alt: tx("Oprichter en dochter voor de ingelijste zin in de receptie.", "The founder and his daughter in front of the framed motto in reception."),
      firefly_prompt:
        'An older retired founder and his daughter standing side by side before a framed motto on a wood-floored company reception wall, a quiet, reconciled moment, warm end-of-day light, calm but weighted. Photorealistic, editorial photography style, natural lighting with slight drama, shallow depth of field, real people in authentic settings, no text, no graphics, no illustrations, cinematic composition, 16:9',
    }

  return (
    <article className="page-card">
      <h1>{tx("Epiloog — Terug naar Zien", "Epilogue — Back to See")}</h1>
      <BeeldPlaat
        sleutel="epiloog"
        variant={sessie.variant}
        standaardBeeld={epiloogBeeld}
        eindejaarBeeld={ej?.eindejaar.beeld}
      />
      <VerhaalIntro verhaal={casus.epiloog.tekst} toonBesluitBlok />

      <Tegeltje
        tekst={casus.organisatie.kernwaarde}
        bijschrift={tx("De ingelijste zin bij de receptie", "The framed motto at reception")}
      />

      <h2>{tx("Terugblik — jullie antwoorden toen en nu", "Looking back — your answers then and now")}</h2>
      <p>
        {tx("Hieronder staan jullie antwoorden uit jaar 1 naast die uit jaar 5. Kijk met nieuwsgierigheid, niet met een oordeel: de app beoordeelt jullie keuzes niet.", "Below are your answers from year 1 next to those from year 5. Look with curiosity, not judgement: the app does not assess your choices.")}
      </p>
      <div className="playback-grid">
        <PlaybackKolom titel={tx("Jaar 1 — AI en beleid", "Year 1 — AI and policy")} volgnr={1} />
        <PlaybackKolom titel={tx("Jaar 5 — De prijs van succes", "Year 5 — The price of success")} volgnr={5} />
      </div>

      {casus.epiloog.bronnen.length > 0 && (
        <>
          <h3>{tx("Bronnen", "Sources")}</h3>
          <ul>
            {casus.epiloog.bronnen.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </>
      )}
    </article>
  )
}