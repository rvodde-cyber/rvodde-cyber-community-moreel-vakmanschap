import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { BeeldPlaat } from '../components/BeeldPlaat'
import { getDeel, getEindejaarDeel } from '../lib/content'
import { useSessie } from '../context/SessieContext'
import { canNavigateToDeel } from '../lib/session'
import { getResumePath } from '../lib/resume'
import { tx } from '../lib/taal'

export function TafelPage() {
  const volgnr = Number(useParams().volgnr)
  const navigate = useNavigate()
  const { sessie, saveTafel, naarReveal, skipTafel } = useSessie()

  if (!sessie) return <Navigate to="/start" replace />
  if (volgnr === 0) return <Navigate to={`/deel/${volgnr}/reveal`} replace />

  const deel = getDeel(volgnr)
  if (!deel) return <Navigate to="/start" replace />
  if (!canNavigateToDeel(sessie, volgnr)) {
    return <Navigate to={getResumePath(sessie)} replace />
  }

  const voortgang = sessie.delen[volgnr]
  if (!voortgang?.gecommit) {
    return <Navigate to={`/deel/${volgnr}/werkkaart`} replace />
  }
  if (voortgang.fase === 'reveal' || voortgang.fase === 'klaar') {
    return <Navigate to={`/deel/${volgnr}/reveal`} replace />
  }

  const isEj = sessie.variant === 'eindejaar'
  const ej = isEj ? getEindejaarDeel(deel.sleutel) : undefined
  const bron = isEj
    ? {
        titel: ej?.eindejaar.scene_titel ?? '',
        scene: ej?.eindejaar.scene ?? '',
        vraag: ej?.eindejaar.tafelvraag ?? '',
      }
    : {
        titel: deel.jaarvergadering?.titel ?? '',
        scene: deel.jaarvergadering?.scene ?? '',
        vraag: deel.jaarvergadering?.vraag ?? '',
      }
  if (!bron.scene || !bron.vraag) {
    return <Navigate to={`/deel/${volgnr}/reveal`} replace />
  }

  function verder() {
    saveTafel(volgnr, sessie!.delen[volgnr]?.tafelnotitie ?? '')
    naarReveal(volgnr)
    navigate(`/deel/${volgnr}/reveal`)
  }

  function overslaan() {
    skipTafel(volgnr)
    navigate(`/deel/${volgnr}/reveal`)
  }

  return (
    <article className="page-card">
      <h1>
        {isEj
          ? tx("Eindejaarstafel", "Year-end table")
          : tx("Jaarvergadering", "Annual meeting")} — {bron.titel}
      </h1>
      <BeeldPlaat
        sleutel={deel.sleutel}
        variant={sessie.variant}
        standaardBeeld={deel.beeld}
        eindejaarBeeld={ej?.eindejaar.beeld}
      />
      <div className="tafel-scene">
        {bron.scene.split('\n\n').map((p) => (
          <p key={p.slice(0, 20)}>{p}</p>
        ))}
      </div>
      <div className="tafel-vraag-box">
        <h2 className="tafel-kop">{isEj
            ? tx("Aan tafel", "At the table")
            : tx("Aan de vergadertafel", "At the meeting table")}</h2>
        <p>
          {isEj
            ? tx("Er is geen goed of fout. Bespreek wat jullie zouden zeggen, wat jullie voor je zouden houden en waaraan jullie zouden vasthouden.", "There is no right or wrong. Discuss what you would say, what you would keep to yourselves and what you would hold on to.")
            : tx("Er is geen goed of fout. Nemen jullie een besluit, en wat schrijven jullie in de notulen?", "There is no right or wrong. Do you take a decision, and what do you write in the minutes?")}
        </p>
        <p>{bron.vraag}</p>
      </div>
      <div className="form-field">
        <label htmlFor="tafel-notitie">
          {tx("Willen jullie iets noteren van het gesprek? (optioneel)", "Would you like to note something from the conversation? (optional)")}
        </label>
        <textarea
          id="tafel-notitie"
          value={voortgang.tafelnotitie ?? ''}
          onChange={(e) => saveTafel(volgnr, e.target.value)}
        />
      </div>
      <div className="btn-row">
        <button type="button" className="btn btn-primary" onClick={verder}>
          {tx("Verder naar wat er gebeurde", "On to what happened")}
        </button>
        <button type="button" className="btn btn-link" onClick={overslaan}>
          {isEj
            ? tx("Sla de tafel over", "Skip the table")
            : tx("Sla de vergadering over", "Skip the meeting")}
        </button>
      </div>
    </article>
  )
}