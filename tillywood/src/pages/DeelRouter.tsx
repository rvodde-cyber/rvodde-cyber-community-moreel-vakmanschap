import { Navigate, useParams } from 'react-router-dom'
import { useSessie } from '../context/SessieContext'
import { getDeel } from '../lib/content'
import { DeelIntroPage } from './DeelIntroPage'

/** Stuurt naar intro, werkkaart, tafel of reveal op basis van opgeslagen fase. */
export function DeelRouter() {
  const volgnr = Number(useParams().volgnr)
  const { sessie } = useSessie()
  if (!sessie) return <Navigate to="/start" replace />
  if (!getDeel(volgnr)) return <Navigate to="/start" replace />

  const v = sessie.delen[volgnr]
  if (v?.fase === 'werkkaart') {
    return <Navigate to={`/deel/${volgnr}/werkkaart`} replace />
  }
  if (v?.fase === 'tafel') {
    return <Navigate to={`/deel/${volgnr}/tafel`} replace />
  }
  if (v?.fase === 'reveal') {
    return <Navigate to={`/deel/${volgnr}/reveal`} replace />
  }
  if (v?.fase === 'klaar') {
    const next = volgnr + 1
    if (next <= 5) return <Navigate to={`/deel/${next}`} replace />
    return <Navigate to="/epiloog" replace />
  }

  return <DeelIntroPage />
}