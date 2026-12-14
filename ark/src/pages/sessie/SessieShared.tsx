import { useEffect, useState } from 'react'
import { content } from '../../lib/content'
import type { SessiePersist, VariantKey } from '../../types/ark'
import { formatMs } from './sessieUtils'

export function ResumeChoice({
  onVerder,
  onNieuw,
}: {
  onVerder: () => void
  onNieuw: () => void
}) {
  return (
    <div>
      <h2>Opgeslagen sessie</h2>
      <button type="button" className="btn-nav btn-nav-primary" onClick={onVerder}>
        Verder
      </button>
      <button type="button" className="btn-nav" onClick={onNieuw}>
        Nieuwe sessie
      </button>
    </div>
  )
}

export function SetupForm({
  sessie,
  onStart,
}: {
  sessie: SessiePersist
  onStart: (s: SessiePersist) => void
}) {
  const [local, setLocal] = useState(sessie)
  const variants = Object.entries(content.varianten) as [VariantKey, (typeof content.varianten)[VariantKey]][]
  return (
    <div>
      <h2>Start</h2>
      <label>
        Variant
        <select
          value={local.variant}
          onChange={(e) => setLocal({ ...local, variant: e.target.value as VariantKey })}
        >
          {variants.map(([key, v]) => (
            <option key={key} value={key}>
              {v.label}
            </option>
          ))}
        </select>
      </label>
      <label>
        Aantal teams (1–6)
        <input
          type="number"
          min={1}
          max={6}
          value={local.teamCount}
          onChange={(e) => {
            const teamCount = Math.max(1, Math.min(6, Number(e.target.value) || 1))
            const teamNames = Array.from({ length: teamCount }, (_, i) => local.teamNames[i] ?? `Team ${i + 1}`)
            setLocal({ ...local, teamCount, teamNames })
          }}
        />
      </label>
      {Array.from({ length: local.teamCount }, (_, i) => (
        <label key={i}>
          Naam team {i + 1}
          <input
            value={local.teamNames[i] ?? ''}
            onChange={(e) => {
              const teamNames = [...local.teamNames]
              teamNames[i] = e.target.value
              setLocal({ ...local, teamNames })
            }}
          />
        </label>
      ))}
      <label>
        Standaardtimer (minuten)
        <input
          type="number"
          min={1}
          value={local.defaultTimerMin}
          onChange={(e) =>
            setLocal({
              ...local,
              defaultTimerMin: Number(e.target.value) || 10,
              timer: { ...local.timer, durationMs: (Number(e.target.value) || 10) * 60_000 },
            })
          }
        />
      </label>
      <button
        type="button"
        className="btn-nav btn-nav-primary"
        onClick={() =>
          onStart({
            ...local,
            timer: { ...local.timer, durationMs: local.defaultTimerMin * 60_000 },
          })
        }
      >
        Doorgaan naar inhoudswaarschuwing
      </button>
    </div>
  )
}

export function PauzeScreen({ endsAt }: { endsAt: number | null }) {
  const target = endsAt ?? Date.now()
  const [left, setLeft] = useState(target - Date.now())
  useEffect(() => {
    const id = setInterval(() => setLeft(target - Date.now()), 500)
    return () => clearInterval(id)
  }, [target])
  return (
    <div>
      <h2>Pauze</h2>
      <p className={`sessie-timer ${left < 0 ? 'overloop' : ''}`}>{formatMs(left)}</p>
    </div>
  )
}