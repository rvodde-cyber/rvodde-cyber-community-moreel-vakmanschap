import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { BeeldPlaat } from '../components/BeeldPlaat'
import { VerhaalIntro } from '../components/VerhaalIntro'
import { getDeel, getEindejaarDeel } from '../lib/content'
import { useSessie } from '../context/SessieContext'
import { canNavigateToDeel } from '../lib/session'
import { getResumePath } from '../lib/resume'
import { tx } from '../lib/taal'

export function DeelIntroPage() {
  const volgnr = Number(useParams().volgnr)
  const navigate = useNavigate()
  const { sessie, startWerkkaart, gaNaarDeel } = useSessie()
  if (!sessie) return <Navigate to="/start" replace />

  const deel = getDeel(volgnr)
  if (!deel) return <Navigate to="/start" replace />
  if (!canNavigateToDeel(sessie, volgnr)) {
    return <Navigate to={getResumePath(sessie)} replace />
  }

  const ej = getEindejaarDeel(deel.sleutel)

  function verderProloog() {
    gaNaarDeel(0, 'klaar')
    gaNaarDeel(1, 'intro')
    navigate('/deel/1')
  }

  return (
    <article className="page-card">
      <h1>{deel.titel}</h1>
      <BeeldPlaat
        sleutel={deel.sleutel}
        variant={sessie.variant}
        standaardBeeld={deel.beeld}
        eindejaarBeeld={ej?.eindejaar.beeld}
      />
      <VerhaalIntro
        verhaal={deel.verhaal}
        toonBesluitBlok={!deel.is_proloog && volgnr >= 2}
      />
      {!deel.is_proloog && (
        <p className="rol-badge" role="status">
          {deel.rol}
        </p>
      )}
      <div className="btn-row">
        {deel.is_proloog ? (
          <button type="button" className="btn btn-primary" onClick={verderProloog}>
            {tx("Begin met jaar 1", "Start year 1")}
          </button>
        ) : (
          <Link
            to={`/deel/${volgnr}/werkkaart`}
            className="btn btn-primary"
            onClick={() => startWerkkaart(volgnr)}
          >
            {tx("Aan de slag met de werkkaart", "Start the worksheet")}
          </Link>
        )}
      </div>
    </article>
  )
}