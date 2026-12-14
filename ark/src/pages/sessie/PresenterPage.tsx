import { content, getFase } from '../../lib/content'
import { stepLabel } from '../../lib/flow'
import { useArkSessie } from './useArkSessie'
import { SessieToolbar } from './SessieToolbar'
import { formatMs } from './sessieUtils'

export function PresenterPage() {
  const s = useArkSessie('presenter')
  const { step, steps, sessie } = s
  const next = steps[Math.min(sessie.stepIndex + 1, steps.length - 1)]
  const fase = step.kind === 'fase' ? getFase(step.faseNummer) : undefined

  return (
    <div className="presenter-root">
      <header className="presenter-header">
        <h1>Presentatormodus</h1>
        <p>Niet op het digibord tonen — alleen op je eigen scherm.</p>
      </header>

      <section>
        <h2>Huidige stap</h2>
        <p>{stepLabel(step)}</p>
        <h2>Volgende</h2>
        <p>{stepLabel(next)}</p>
      </section>

      {fase && (
        <section className="presenter-docent">
          <p>
            <strong>Richttijd fase:</strong> {fase.duurMin} min
          </p>
          {fase.docent && (
            <>
              {fase.docent.notitie?.map((n) => (
                <p key={n.slice(0, 40)}>
                  <em>Notitie:</em> {n}
                </p>
              ))}
              <p>
                <em>Regie:</em> {fase.docent.regie}
              </p>
              {fase.docent.letOp?.map((n) => (
                <p key={n.slice(0, 40)}>
                  <em>Let op:</em> {n}
                </p>
              ))}
            </>
          )}
          <h3>Werkkaartstappen</h3>
          <ul>
            {fase.stappen.map((st) => (
              <li key={st.stap}>
                <strong>{st.stap}</strong> ({st.min} min): {st.tekst}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <p className={`sessie-timer ${s.timerMs < 0 ? 'overloop' : ''}`}>Timer: {formatMs(s.timerMs)}</p>
        <p title={content.sfeerlaag.uitleg}>
          Sfeerlaag: {s.sfeerAan ? 'aan' : 'uit'} — {content.sfeerlaag.label}
        </p>
      </section>

      <SessieToolbar {...s} showPresenter={false} />
    </div>
  )
}