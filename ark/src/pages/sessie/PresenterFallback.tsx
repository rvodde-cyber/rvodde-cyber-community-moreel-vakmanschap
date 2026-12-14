import { getFase } from '../../lib/content'
import { stepLabel } from '../../lib/flow'
import type { SessiePersist, Step } from '../../types/ark'

export function PresenterFallback({
  onClose,
  sessie,
  step,
  steps,
}: {
  onClose: () => void
  sessie: SessiePersist
  step: Step
  steps: Step[]
}) {
  const fase = step.kind === 'fase' ? getFase(step.faseNummer) : undefined
  const next = steps[Math.min(sessie.stepIndex + 1, steps.length - 1)]

  return (
    <aside className="presenter-fallback">
      <p className="presenter-warn">
        <strong>Niet tonen op het digibord.</strong> Het presentatorvenster kon niet worden geopend.
      </p>
      <button type="button" onClick={onClose}>
        Sluiten
      </button>
      <p>Huidig: {stepLabel(step)}</p>
      <p>Volgende: {stepLabel(next)}</p>
      {fase?.docent && (
        <div>
          {fase.docent.notitie?.map((n) => (
            <p key={n}>{n}</p>
          ))}
          <p>{fase.docent.regie}</p>
        </div>
      )}
    </aside>
  )
}