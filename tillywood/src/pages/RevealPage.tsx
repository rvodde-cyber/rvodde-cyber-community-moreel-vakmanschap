import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { RevealGuard } from '../components/RevealGuard'
import { getDeel, getReveal, nextDeelVolgnr } from '../lib/content'
import { useSessie } from '../context/SessieContext'
import { canNavigateToDeel } from '../lib/session'
import { getResumePath } from '../lib/resume'
import { tx } from '../lib/taal'

export function RevealPage() {
  const volgnr = Number(useParams().volgnr)
  const navigate = useNavigate()
  const { sessie, afrondenReveal } = useSessie()

  if (!sessie) return <Navigate to="/start" replace />
  const deel = getDeel(volgnr)
  const reveal = getReveal(volgnr)
  if (!deel || !reveal) return <Navigate to="/start" replace />
  if (!canNavigateToDeel(sessie, volgnr)) {
    return <Navigate to={getResumePath(sessie)} replace />
  }

  const volgende = nextDeelVolgnr(volgnr)

  function verder() {
    if (volgende === null) {
      afrondenReveal(volgnr, 'epiloog')
      navigate('/epiloog')
    } else {
      afrondenReveal(volgnr, volgende)
      navigate(`/deel/${volgende}`)
    }
  }

  return (
    <RevealGuard volgnr={volgnr}>
      <article className="page-card reveal-panel">
        <h1>{tx("Wat er werkelijk gebeurde", "What really happened")}</h1>
        <div className="story-text">
          <p>{reveal}</p>
        </div>
        <div className="btn-row">
          <button type="button" className="btn btn-primary" onClick={verder}>
            {volgende === null
              ? tx("Naar de epiloog", "To the epilogue")
              : tx("Verder naar het volgende jaar", "On to the next year")}
          </button>
        </div>
      </article>
    </RevealGuard>
  )
}