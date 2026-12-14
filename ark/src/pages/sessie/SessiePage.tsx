import { content, getFase } from '../../lib/content'
import { defaultSessie } from '../../lib/storage'
import { FaseView, DebriefView } from './FaseView'
import { useArkSessie } from './useArkSessie'
import { SetupForm, ResumeChoice, PauzeScreen } from './SessieShared'
import { SessieToolbar } from './SessieToolbar'
import { PresenterFallback } from './PresenterFallback'
import { StoplichtOverlay, VeiligheidView } from './Veiligheid'

export function SessiePage() {
  const s = useArkSessie('beamer')
  const { step, sessie, steps } = s

  const rootClass = [
    'sessie-root',
    s.timerLastMinute && s.sfeerAan && !s.reducedMotion ? 'sessie-vignet' : '',
    s.timerLastMinute && s.reducedMotion ? 'reduced-motion-vignet' : '',
    s.timerLastMinute && s.sfeerAan && s.reducedMotion ? 'sessie-vignet-static' : '',
  ]
    .filter(Boolean)
    .join(' ')

  let body = null
  if (s.resumeChoice === 'pending') {
    body = (
      <ResumeChoice
        onVerder={() => s.setResumeChoice('done')}
        onNieuw={() => {
          s.persist(defaultSessie())
          s.setResumeChoice('done')
        }}
      />
    )
  } else if (step.kind === 'setup') {
    body = <SetupForm sessie={sessie} onStart={(next) => s.persist({ ...next, stepIndex: 1 })} />
  } else if (step.kind === 'warning') {
    body = <p>{content.inhoudswaarschuwing}</p>
  } else if (step.kind === 'veiligheid') {
    body = <VeiligheidView />
  } else if (step.kind === 'pauze') {
    body = <PauzeScreen endsAt={sessie.pauzeEndsAt} />
  } else if (step.kind === 'eindeLes1') {
    body = (
      <EindeLes1 />
    )
  } else if (step.kind === 'debrief') {
    body = (
      <DebriefView
        sessie={sessie}
        onOpnieuw={s.onOpnieuw}
        onWissen={s.onWissen}
        showWissenConfirm={s.showWissenConfirm}
        setShowWissenConfirm={s.setShowWissenConfirm}
      />
    )
  } else if (step.kind === 'fase') {
    const fase = getFase(step.faseNummer)
    if (fase) {
      body = (
        <FaseView
          fase={fase}
          panel={step.panel}
          sessie={sessie}
          sfeerAan={s.sfeerAan}
          teamConfig={s.teamConfig}
          updateTeamConfig={s.updateTeamConfig}
          moveWaarde={s.moveWaarde}
          terugleesTeamIndex={sessie.terugleesTeamIndex}
          brillenHighlight={step.panel === 'ethischeKern' ? (fase.ethischeKern?.brillen ?? []) : []}
          escalatieIdx={s.escalatieIdx}
          onTrekEscalatie={s.trekEscalatie}
          stilteProgress={s.stilteProgress}
          stilteDone={s.stilteDone}
          onSkipStilte={() => s.setStilteDone(true)}
          onEpiloog={() => s.persist({ ...sessie, epiloogGetoond: true })}
          epiloogGetoond={sessie.epiloogGetoond}
        />
      )
    }
  }

  return (
    <div className={rootClass}>
      <div className="sessie-screen" role="main">
        {step.kind === 'fase' && (
          <header className="sessie-header">
            <span>
              Fase {step.faseNummer} · {getFase(step.faseNummer)?.titel}
            </span>
            <span className="sessie-model">{getFase(step.faseNummer)?.model.toUpperCase()}</span>
          </header>
        )}
        {body}
        {step.kind === 'fase' && step.panel === 'reflectie' && (
          <p className="sessie-vaste-vraag">
            <strong>{content.vasteVraag.titel}:</strong> {content.vasteVraag.tekst}
          </p>
        )}
      </div>

      <SessieToolbar {...s} showPresenter />

      {s.brillenPanelOpen && (
        <aside className="sessie-panel-overlay">
          {content.denkbrillen.map((b) => (
            <p key={b.kort}>
              <strong>{b.naam}:</strong> {b.kernvraag}
            </p>
          ))}
        </aside>
      )}

      {s.stoplichtOpen && <StoplichtOverlay />}

      {s.presenterFallbackOpen && (
        <PresenterFallback onClose={() => s.setPresenterFallbackOpen(false)} sessie={sessie} step={step} steps={steps} />
      )}

      {s.faseOverview && (
        <aside className="sessie-fase-menu">
          <h2>Fases</h2>
          {content.fases.map((f) => (
            <button
              key={f.nummer}
              type="button"
              onClick={() => {
                const idx = steps.findIndex((st) => st.kind === 'fase' && st.faseNummer === f.nummer)
                if (idx >= 0) s.persist({ ...sessie, stepIndex: idx })
                s.setFaseOverview(false)
              }}
            >
              {f.nummer}. {f.titel}
            </button>
          ))}
        </aside>
      )}
    </div>
  )
}

function EindeLes1() {
  return (
    <div>
      <h2>Einde les 1</h2>
      <p>De sessie blijft bewaard tot les 2. Hervat later via &quot;Verder&quot; op het startscherm.</p>
    </div>
  )
}