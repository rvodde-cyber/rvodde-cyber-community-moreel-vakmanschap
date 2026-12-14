import { content } from '../../lib/content'

const v = content.veiligheidsafspraken

/** Oog met een schuin afdakje erboven: de look-down. */
function LookDownIcoon({ groot = false }: { groot?: boolean }) {
  return (
    <svg
      className={`lookdown-icoon${groot ? ' lookdown-groot' : ''}`}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M3 9.5 L21 5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path d="M4 15 Q12 8.5 20 15 Q12 21.5 4 15 Z" stroke="currentColor" strokeWidth="1.6" fill="none" />
      <circle cx="12" cy="15" r="2.3" fill="currentColor" />
    </svg>
  )
}

/** Volledig scherm na de inhoudswaarschuwing: stoplicht en look-down introduceren. */
export function VeiligheidView() {
  return (
    <div className="sessie-panel veiligheid">
      <h2>{v.titel}</h2>
      <p>{v.intro}</p>
      <ul className="stoplicht-lijst">
        {v.stoplicht.map((s) => (
          <li key={s.kleur} className={`stoplicht-item stoplicht-${s.kleur}`}>
            <span className={`dot dot-${s.kleur} dot-groot`} aria-hidden="true" />
            <div>
              <strong>{s.label}</strong> · {s.kort}
              <p>{s.tekst}</p>
            </div>
          </li>
        ))}
        <li className="stoplicht-item stoplicht-lookdown">
          <LookDownIcoon groot />
          <div>
            <strong>{v.lookDown.label}</strong> · {v.lookDown.kort}
            <p>{v.lookDown.tekst}</p>
          </div>
        </li>
      </ul>
      <p className="sessie-muted">{v.oefenen}</p>
    </div>
  )
}

/** Compacte geheugensteun, altijd op te roepen met de knop Stoplicht (L). */
export function StoplichtOverlay() {
  return (
    <aside className="sessie-panel-overlay stoplicht-overlay" aria-label={v.titel}>
      {v.stoplicht.map((s) => (
        <p key={s.kleur}>
          <span className={`dot dot-${s.kleur}`} aria-hidden="true" /> <strong>{s.label}</strong> {s.kort}
        </p>
      ))}
      <p>
        <LookDownIcoon />{' '}
        <strong>{v.lookDown.label}</strong> {v.lookDown.kort}
      </p>
    </aside>
  )
}

/** Voor het presentatorvenster: wat de gespreksleider doet bij een signaal. */
export function VeiligheidDocent({ toonWanneer }: { toonWanneer: boolean }) {
  return (
    <section className="presenter-veiligheid">
      <h2>Stoplicht en look-down</h2>
      {toonWanneer && <p>{v.wanneer}</p>}
      {v.gespreksleider.map((g) => (
        <p key={g.kop}>
          <strong>{g.kop}</strong> {g.tekst}
        </p>
      ))}
    </section>
  )
}

export function herinnerVoorFase(faseNummer: number): boolean {
  return (v.herinnerVoorFase as number[]).includes(faseNummer)
}
