import { Link, Navigate } from 'react-router-dom'
import { sortedDelen } from '../lib/content'
import { useSessie } from '../context/SessieContext'
import { tx } from '../lib/taal'

function faseLabel(fase: string): string {
  const labels: Record<string, string> = {
    intro: tx('intro', 'intro'),
    werkkaart: tx('werkkaart', 'worksheet'),
    tafel: tx('tafel', 'table'),
    reveal: tx('reveal', 'reveal'),
    klaar: tx('klaar', 'done'),
  }
  return labels[fase] ?? fase
}

export function VoortgangPage() {
  const { sessie } = useSessie()
  if (!sessie) return <Navigate to="/start" replace />

  return (
    <article className="page-card">
      <h1>{tx("Voortgang", "Progress")}</h1>
      <p>{tx("Team:", "Team:")} {sessie.teamnaam}</p>
      <ul className="voortgang-lijst">
        {sortedDelen().map((deel) => {
          const v = sessie.delen[deel.volgnr]
          const status = v?.fase ? faseLabel(v.fase) : tx("nog niet gestart", "not started")
          const href = `/deel/${deel.volgnr}`
          return (
            <li key={deel.sleutel}>
              <Link to={href}>{deel.titel}</Link>
              <span>{status}</span>
            </li>
          )
        })}
        <li>
          <Link to="/epiloog">{tx("Epiloog", "Epilogue")}</Link>
          <span>
            {sessie.afgerond ? tx("klaar", "done") : tx("nog niet", "not yet")}
          </span>
        </li>
      </ul>
      <Link to={`/deel/${sessie.huidigDeelVolgnr}`} className="btn btn-primary">
        {tx("Ga verder waar jullie gebleven waren", "Continue where you left off")}
      </Link>
    </article>
  )
}