import { content } from '../../lib/content'
import { formatMs } from './sessieUtils'
import type { useArkSessie } from './useArkSessie'

type S = ReturnType<typeof useArkSessie>

export function SessieToolbar(
  props: S & { showPresenter?: boolean },
) {
  const {
    go,
    timerMs,
    timerPanelOpen,
    setTimerPanelOpen,
    sfeerAan,
    setSfeerAan,
    openPresenterWindow,
    showPresenter,
    applyTimerPreset,
    timerPresets,
    sessie,
    persist,
    setBrillenPanelOpen,
    brillenPanelOpen,
    stoplichtOpen,
    setStoplichtOpen,
  } = props

  return (
    <>
      <div className="sessie-toolbar" role="toolbar" aria-label="Sessiebediening">
        <button type="button" onClick={() => go(-1)} className="btn-nav">
          Vorige
        </button>
        <button type="button" onClick={() => go(1)} className="btn-nav btn-nav-primary">
          Volgende
        </button>
        <span className={`sessie-timer ${timerMs < 0 ? 'overloop' : ''}`}>{formatMs(timerMs)}</span>
        <button type="button" aria-pressed={timerPanelOpen} onClick={() => setTimerPanelOpen((v) => !v)}>
          Timer (T)
        </button>
        {content.denkbrillen.map((b) => (
          <button
            key={b.kort}
            type="button"
            title={b.kernvraag}
            aria-pressed={props.openBrillen.includes(b.kernvraag)}
            onClick={() => props.toggleBril(b.kernvraag)}
          >
            {b.kort}
          </button>
        ))}
        <button type="button" aria-pressed={brillenPanelOpen} onClick={() => setBrillenPanelOpen((v) => !v)}>
          Denkbrillen (B)
        </button>
        <button
          type="button"
          className="btn-stoplicht"
          aria-pressed={stoplichtOpen}
          aria-label="Stoplicht (L)"
          title={`${content.veiligheidsafspraken.titel} (L)`}
          onClick={() => setStoplichtOpen((v) => !v)}
        >
          <span className="stoplicht-dots" aria-hidden="true">
            <span className="dot dot-rood" />
            <span className="dot dot-oranje" />
            <span className="dot dot-groen" />
          </span>
          (L)
        </button>
        <button
          type="button"
          aria-pressed={sfeerAan}
          title={content.sfeerlaag.uitleg}
          onClick={() => setSfeerAan((v) => !v)}
        >
          Sfeer (S)
        </button>
        {showPresenter && (
          <button type="button" onClick={() => openPresenterWindow()}>
            Presentator (P)
          </button>
        )}
      </div>

      {timerPanelOpen && (
        <TimerPanelInner
          timerPresets={timerPresets}
          applyTimerPreset={applyTimerPreset}
          sessie={sessie}
          persist={persist}
          timerMs={timerMs}
        />
      )}
    </>
  )
}

function TimerPanelInner({
  timerPresets,
  applyTimerPreset,
  sessie,
  persist,
  timerMs,
}: {
  timerPresets: number[]
  applyTimerPreset: (m: number) => void
  sessie: S['sessie']
  persist: S['persist']
  timerMs: number
}) {
  return (
    <div className="sessie-timer-panel">
      <h2>Timer</h2>
      {timerPresets.map((m) => (
        <button key={m} type="button" onClick={() => applyTimerPreset(m)}>
          {m} min
        </button>
      ))}
      <button
        type="button"
        onClick={() =>
          persist({
            ...sessie,
            timer: {
              ...sessie.timer,
              running: true,
              endsAt: Date.now() + (sessie.timer.pausedRemainingMs ?? sessie.timer.durationMs),
              pausedRemainingMs: null,
            },
          })
        }
      >
        Start
      </button>
      <button
        type="button"
        onClick={() =>
          persist({
            ...sessie,
            timer: { ...sessie.timer, running: false, pausedRemainingMs: timerMs, endsAt: null },
          })
        }
      >
        Pauze
      </button>
      <button
        type="button"
        onClick={() =>
          persist({
            ...sessie,
            timer: {
              running: false,
              endsAt: null,
              pausedRemainingMs: null,
              durationMs: sessie.defaultTimerMin * 60_000,
            },
          })
        }
      >
        Reset
      </button>
      <button
        type="button"
        onClick={() =>
          persist({
            ...sessie,
            timer: {
              ...sessie.timer,
              durationMs: sessie.timer.durationMs + 60_000,
              endsAt: sessie.timer.endsAt ? sessie.timer.endsAt + 60_000 : sessie.timer.endsAt,
              pausedRemainingMs: sessie.timer.pausedRemainingMs
                ? sessie.timer.pausedRemainingMs + 60_000
                : sessie.timer.pausedRemainingMs,
            },
          })
        }
      >
        +1 min
      </button>
    </div>
  )
}