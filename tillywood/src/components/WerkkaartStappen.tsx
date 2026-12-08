import { stapLabel, stapVolgorde } from '../lib/content'
import type { StapSleutel } from '../types/casus'
import { tx } from '../lib/taal'

const STAP_CSS: Record<StapSleutel, string> = {
  zien: 'stap-zien',
  voelen: 'stap-voelen',
  wegen: 'stap-wegen',
  handelen: 'stap-handelen',
  volhouden: 'stap-volhouden',
}

export function WerkkaartStappen({ huidige }: { huidige: StapSleutel }) {
  const volgorde = stapVolgorde()
  const idx = volgorde.indexOf(huidige)
  return (
    <nav className="progress-bar" aria-label={tx("Voortgang werkkaart", "Worksheet progress")}>
      <div className="progress-steps">
        {volgorde.map((stap, i) => (
          <div
            key={stap}
            className={`progress-step ${STAP_CSS[stap]} ${i <= idx ? (i === idx ? 'active' : 'done') : ''}`}
          />
        ))}
      </div>
      <p className="stap-kop">{stapLabel(huidige)}</p>
      <p className="progress-label" aria-live="polite" aria-atomic="true">
        {tx("Stap", "Step")} {idx + 1} {tx("van", "of")} 5: {stapLabel(huidige)}
      </p>
    </nav>
  )
}