import { useCallback, useEffect, useMemo, useState } from 'react'
import { content, getFase, imageUrl, TIMER_PRESETS } from '../../lib/content'
import { buildStepList, stepLabel } from '../../lib/flow'
import {
  clearSessie,
  defaultSessie,
  emptyTeamConfig,
  loadSessie,
  saveSessie,
} from '../../lib/storage'
import {
  intercomRuis,
  startSfeerlaag,
  stopSfeerlaag,
  stopStilteRuis,
  stilteRuis,
} from '../../lib/audio'
import { listenSync, postSync, type SyncPayload } from '../../lib/sync'
import { Typewriter } from '../../components/Typewriter'
import type { FasePanel, SessiePersist, TeamConfig, VariantKey } from '../../types/ark'

const SFEER_KEY = 'ark-sfeer'

function formatMs(ms: number): string {
  const neg = ms < 0
  const abs = Math.abs(ms)
  const totalSec = Math.floor(abs / 1000)
  const m = Math.floor(totalSec / 60)
  const s = totalSec % 60
  return `${neg ? '-' : ''}${m}:${s.toString().padStart(2, '0')}`
}

function timerRemaining(sessie: SessiePersist, now: number): number {
  const t = sessie.timer
  if (t.pausedRemainingMs != null) return t.pausedRemainingMs
  if (t.endsAt != null) return t.endsAt - now
  return t.durationMs
}

export function SessiePage() {
  const [sessie, setSessie] = useState<SessiePersist>(() => loadSessie() ?? defaultSessie())
  const [resumeChoice, setResumeChoice] = useState<'pending' | 'done'>(() =>
    loadSessie() && loadSessie()!.stepIndex > 0 ? 'pending' : 'done',
  )
  const steps = useMemo(() => buildStepList(sessie.variant), [sessie.variant])
  const step = steps[Math.min(sessie.stepIndex, steps.length - 1)]
  const [openBrillen, setOpenBrillen] = useState<string[]>([])
  const [sfeerAan, setSfeerAan] = useState(() => localStorage.getItem(SFEER_KEY) === '1')
  const [presenterOpen, setPresenterOpen] = useState(false)
  const [faseOverview, setFaseOverview] = useState(false)
  const [escalatieIdx, setEscalatieIdx] = useState<number | null>(null)
  const [stilteProgress, setStilteProgress] = useState(100)
  const [stilteDone, setStilteDone] = useState(false)
  const [now, setNow] = useState(Date.now())
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const persist = useCallback((next: SessiePersist) => {
    setSessie(next)
    saveSessie(next)
  }, [])

  const timerMs = timerRemaining(sessie, now)
  const timerLastMinute = sessie.timer.running && timerMs > 0 && timerMs <= 60_000

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 250)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    const payload: SyncPayload = {
      sessie,
      step,
      openBrillen,
      timerDisplayMs: timerMs,
      sfeerAan,
    }
    postSync(payload)
  }, [sessie, step, openBrillen, timerMs, sfeerAan])

  useEffect(() => {
    return listenSync((p) => {
      if (document.hasFocus()) return
      setSessie(p.sessie)
      setOpenBrillen(p.openBrillen)
      setSfeerAan(p.sfeerAan)
    })
  }, [])

  useEffect(() => {
    localStorage.setItem(SFEER_KEY, sfeerAan ? '1' : '0')
    if (sfeerAan) void startSfeerlaag()
    else stopSfeerlaag()
  }, [sfeerAan])

  useEffect(() => {
    if (step.kind === 'fase' && step.panel === 'stilte' && !stilteDone) {
      if (sfeerAan) stilteRuis()
      const sec = getFase(3)?.stilte?.seconden ?? 30
      setStilteProgress(100)
      const start = Date.now()
      const tick = window.setInterval(() => {
        const elapsed = (Date.now() - start) / 1000
        const pct = Math.max(0, 100 - (elapsed / sec) * 100)
        setStilteProgress(pct)
        if (elapsed >= sec) {
          window.clearInterval(tick)
          setStilteDone(true)
          stopStilteRuis()
        }
      }, 1000)
      return () => {
        window.clearInterval(tick)
        stopStilteRuis()
      }
    }
    return undefined
  }, [step, stilteDone, sfeerAan])

  function go(delta: number) {
    const nextIdx = Math.max(0, Math.min(steps.length - 1, sessie.stepIndex + delta))
    if (step.kind === 'fase' && step.panel === 'teruglees' && delta > 0) {
      if (sessie.terugleesTeamIndex < sessie.teamCount - 1) {
        persist({ ...sessie, terugleesTeamIndex: sessie.terugleesTeamIndex + 1 })
        return
      }
      persist({ ...sessie, terugleesTeamIndex: 0, stepIndex: nextIdx })
      return
    }
    persist({ ...sessie, stepIndex: nextIdx, terugleesTeamIndex: 0 })
    setStilteDone(false)
    setEscalatieIdx(null)
  }

  function speakSystem(lines: string[]) {
    if (sfeerAan) intercomRuis()
    return lines.join(' ')
  }

  function toggleBril(naam: string) {
    setOpenBrillen((prev) =>
      prev.includes(naam) ? prev.filter((b) => b !== naam) : [...prev, naam],
    )
  }

  function teamConfig(i: number): TeamConfig {
    return sessie.teamConfigs[i] ?? emptyTeamConfig()
  }

  function updateTeamConfig(i: number, cfg: TeamConfig) {
    persist({ ...sessie, teamConfigs: { ...sessie.teamConfigs, [i]: cfg } })
  }

  function moveWaarde(team: number, from: number, dir: -1 | 1) {
    const cfg = teamConfig(team)
    const to = from + dir
    if (to < 0 || to > 2) return
    const waarden = [...cfg.waarden] as TeamConfig['waarden']
    const tmp = waarden[from]
    waarden[from] = waarden[to]
    waarden[to] = tmp
    updateTeamConfig(team, { waarden })
  }

  function trekEscalatie() {
    const fase = getFase(2)
    if (!fase?.escalatiekaarten) return
    const pool = fase.escalatiekaarten
      .map((_, i) => i)
      .filter((i) => !sessie.escalatieGetrokken.includes(i))
    if (pool.length === 0) return
    const pick = pool[Math.floor(Math.random() * pool.length)]
    setEscalatieIdx(pick)
    persist({ ...sessie, escalatieGetrokken: [...sessie.escalatieGetrokken, pick] })
  }

  function renderPanel() {
    if (resumeChoice === 'pending') {
      return (
        <ResumeChoice
          onVerder={() => setResumeChoice('done')}
          onNieuw={() => {
            persist(defaultSessie())
            setResumeChoice('done')
          }}
        />
      )
    }
    if (step.kind === 'setup') {
      return (
        <SetupForm
          sessie={sessie}
          onStart={(next) => persist({ ...next, stepIndex: 1 })}
        />
      )
    }
    if (step.kind === 'warning') {
      return <p>{content.inhoudswaarschuwing}</p>
    }
    if (step.kind === 'pauze') {
      return <PauzeScreen defaultMin={15} />
    }
    if (step.kind === 'eindeLes1') {
      return (
        <div>
          <h2>Einde les 1</h2>
          <p>De sessie blijft bewaard tot les 2. Sluit af en hervat later via &quot;Verder&quot;.</p>
        </div>
      )
    }
    if (step.kind === 'debrief') {
      return <DebriefScreen sessie={sessie} />
    }
    if (step.kind === 'fase') {
      const fase = getFase(step.faseNummer)
      if (!fase) return null
      return (
        <FaseScreen
          fase={fase}
          panel={step.panel}
          sessie={sessie}
          teamConfig={teamConfig}
          updateTeamConfig={updateTeamConfig}
          moveWaarde={moveWaarde}
          terugleesTeamIndex={sessie.terugleesTeamIndex}
          speakSystem={speakSystem}
          openBrillen={openBrillen}
          brillenHighlight={
            step.panel === 'ethischeKern' ? (fase.ethischeKern?.brillen ?? []) : []
          }
          escalatieIdx={escalatieIdx}
          onTrekEscalatie={trekEscalatie}
          stilteProgress={stilteProgress}
          stilteDone={stilteDone}
          onSkipStilte={() => setStilteDone(true)}
          onEpiloog={() => persist({ ...sessie, epiloogGetoond: true })}
          epiloogGetoond={sessie.epiloogGetoond}
        />
      )
    }
    return null
  }

  useEffect(() => {
    function onKey(ev: KeyboardEvent) {
      if (ev.key === 'ArrowRight' || ev.key === ' ' || ev.key === 'PageDown') {
        ev.preventDefault()
        go(1)
      }
      if (ev.key === 'ArrowLeft' || ev.key === 'PageUp') {
        ev.preventDefault()
        go(-1)
      }
      if (ev.key.toLowerCase() === 'f') {
        void document.documentElement.requestFullscreen?.()
      }
      if (ev.key === 'Escape') setFaseOverview((v) => !v)
      if (ev.key.toLowerCase() === 't') setTimerPanelOpen((v) => !v)
      if (ev.key.toLowerCase() === 's') setSfeerAan((v) => !v)
      if (ev.key.toLowerCase() === 'p') setPresenterOpen((v) => !v)
      if (ev.key.toLowerCase() === 'b') {
        setOpenBrillen(content.denkbrillen.map((d) => d.kernvraag))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const [timerPanelOpen, setTimerPanelOpen] = useState(false)

  const rootClass = [
    'sessie-root',
    timerLastMinute && sfeerAan && !reducedMotion ? 'sessie-vignet' : '',
    timerLastMinute && reducedMotion ? 'reduced-motion-vignet' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={rootClass}>
      <div className="sessie-screen" role="main">
        {step.kind === 'fase' && (
          <header className="sessie-header">
            <span>
              Fase {step.faseNummer} · {getFase(step.faseNummer)?.titel}
            </span>
            <span>{getFase(step.faseNummer)?.model.toUpperCase()}</span>
          </header>
        )}
        {renderPanel()}
        {step.kind === 'fase' && step.panel === 'reflectie' && (
          <div style={{ marginTop: '1.5rem' }}>
            <p style={{ fontSize: '0.95em', color: 'var(--ark-muted)' }}>
              <strong>{content.vasteVraag.titel}:</strong> {content.vasteVraag.tekst}
            </p>
          </div>
        )}
      </div>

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
            aria-pressed={openBrillen.includes(b.kernvraag)}
            onClick={() => toggleBril(b.kernvraag)}
            title={b.kernvraag}
          >
            {b.kort} (B)
          </button>
        ))}
        <button type="button" aria-pressed={sfeerAan} onClick={() => setSfeerAan((v) => !v)}>
          Sfeer (S)
        </button>
        <button type="button" aria-pressed={presenterOpen} onClick={() => setPresenterOpen((v) => !v)}>
          Presentator (P)
        </button>
      </div>

      {timerPanelOpen && (
        <div className="presenter-panel" style={{ bottom: 0, top: 'auto', height: 'auto' }}>
          <h2>Timer</h2>
          {TIMER_PRESETS.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() =>
                persist({
                  ...sessie,
                  defaultTimerMin: m,
                  timer: { ...sessie.timer, durationMs: m * 60_000, endsAt: null, pausedRemainingMs: null, running: false },
                })
              }
            >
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
                timer: {
                  ...sessie.timer,
                  running: false,
                  pausedRemainingMs: timerRemaining(sessie, Date.now()),
                  endsAt: null,
                },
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
      )}

      {presenterOpen && (
        <aside className="presenter-panel" aria-label="Presentatormodus">
          <h2>Huidige stap</h2>
          <p>{stepLabel(step)}</p>
          <h2>Volgende</h2>
          <p>{stepLabel(steps[Math.min(sessie.stepIndex + 1, steps.length - 1)])}</p>
          {step.kind === 'fase' && getFase(step.faseNummer)?.docent && (
            <>
              <h2>Docent</h2>
              {'notitie' in getFase(step.faseNummer)!.docent! &&
                (getFase(step.faseNummer)!.docent!.notitie as string[]).map((n) => <p key={n}>{n}</p>)}
              {getFase(step.faseNummer)!.docent!.regie && <p>{getFase(step.faseNummer)!.docent!.regie}</p>}
              {getFase(step.faseNummer)!.docent!.letOp?.map((n) => (
                <p key={n}>{n}</p>
              ))}
            </>
          )}
        </aside>
      )}

      {faseOverview && (
        <aside className="presenter-panel" style={{ left: 0, right: 'auto' }}>
          <h2>Fases</h2>
          {content.fases.map((f) => (
            <button
              key={f.nummer}
              type="button"
              onClick={() => {
                const idx = steps.findIndex((s) => s.kind === 'fase' && s.faseNummer === f.nummer)
                if (idx >= 0) persist({ ...sessie, stepIndex: idx })
                setFaseOverview(false)
              }}
            >
              {f.nummer}. {f.titel}
            </button>
          ))}
        </aside>
      )}

      {openBrillen.length > 0 && (
        <aside className="presenter-panel" style={{ top: 'auto', bottom: '4.5rem', maxHeight: '40vh' }}>
          {content.denkbrillen
            .filter((b) => openBrillen.includes(b.kernvraag))
            .map((b) => (
              <p key={b.kort}>
                <strong>{b.naam}:</strong> {b.kernvraag}
              </p>
            ))}
        </aside>
      )}
    </div>
  )
}

/* --- sub-screens --- */

function ResumeChoice({
  onVerder,
  onNieuw,
}: {
  onVerder: () => void
  onNieuw: () => void
}) {
  return (
    <div>
      <h2>Opgeslagen sessie</h2>
      <button type="button" className="btn-nav-primary" onClick={onVerder}>
        Verder
      </button>
      <button type="button" onClick={onNieuw}>
        Nieuwe sessie
      </button>
    </div>
  )
}

function SetupForm({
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
        className="btn-nav-primary"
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

function PauzeScreen({ defaultMin }: { defaultMin: number }) {
  const [end] = useState(() => Date.now() + defaultMin * 60_000)
  const [left, setLeft] = useState(defaultMin * 60_000)
  useEffect(() => {
    const id = setInterval(() => setLeft(end - Date.now()), 500)
    return () => clearInterval(id)
  }, [end])
  return (
    <div>
      <h2>Pauze</h2>
      <p className="sessie-timer">{formatMs(left)}</p>
    </div>
  )
}

function DebriefScreen({ sessie }: { sessie: SessiePersist }) {
  return (
    <div>
      <h2>Nabespreking</h2>
      <p>{content.debrief.intro}</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(12rem,1fr))', gap: '1rem' }}>
        {Array.from({ length: sessie.teamCount }, (_, i) => (
          <div key={i} className="config-team">
            <h3>{sessie.teamNames[i] ?? `Team ${i + 1}`}</h3>
            {(sessie.teamConfigs[i]?.waarden ?? emptyTeamConfig().waarden).map((w, wi) => (
              <p key={wi}>
                {wi + 1}. {w.tekst || '…'}
              </p>
            ))}
          </div>
        ))}
      </div>
      <p>
        <strong>{content.debrief.slotvraag}</strong>
      </p>
      <ul>
        {content.debrief.vragen.map((v) => (
          <li key={v}>{v}</li>
        ))}
      </ul>
      <p>{content.debrief.checkout}</p>
      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
        <button
          type="button"
          onClick={() => {
            clearSessie()
            window.location.reload()
          }}
        >
          Sessie wissen
        </button>
        <button
          type="button"
          onClick={() => {
            clearSessie()
            window.location.reload()
          }}
        >
          Opnieuw beginnen
        </button>
      </div>
    </div>
  )
}

type FaseScreenProps = {
  fase: NonNullable<ReturnType<typeof getFase>>
  panel: FasePanel
  sessie: SessiePersist
  teamConfig: (i: number) => TeamConfig
  updateTeamConfig: (i: number, c: TeamConfig) => void
  moveWaarde: (team: number, from: number, dir: -1 | 1) => void
  terugleesTeamIndex: number
  speakSystem: (lines: string[]) => string
  openBrillen: string[]
  brillenHighlight: string[]
  escalatieIdx: number | null
  onTrekEscalatie: () => void
  stilteProgress: number
  stilteDone: boolean
  onSkipStilte: () => void
  onEpiloog: () => void
  epiloogGetoond: boolean
}

function FaseScreen(props: FaseScreenProps) {
  const { fase, panel } = props
  if (panel === 'verhaal') {
    return (
      <div>
        <img className="sessie-beeld" src={imageUrl(fase.beeld)} alt="" />
        {fase.verhaal.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
        {fase.systeemStem && (
          <ArkTerminal lines={fase.systeemStem} speak={props.speakSystem} />
        )}
        {fase.sfeer?.map((s) => (
          <p key={s} style={{ color: 'var(--ark-muted)' }}>
            {s}
          </p>
        ))}
        {'verhaalVervolg' in fase &&
          fase.verhaalVervolg?.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        {fase.verhaalSlot?.map((p) => (
          <p key={p}>{p}</p>
        ))}
        {fase.verhaalKlok && (
          <p>
            {fase.verhaalKlok.label}: {fase.verhaalKlok.uren} uur
          </p>
        )}
        {fase.label && <p>{fase.label}</p>}
      </div>
    )
  }
  if (panel === 'kandidaten' && fase.kandidaten?.length) {
    return (
      <div>
        <p>{fase.kandidatenIntro}</p>
        <div className="kandidaten-grid">
          {fase.kandidaten.map((k) => (
            <KandidaatCard key={k.nr} k={k} />
          ))}
        </div>
        {'mensenGeenDossiers' in fase && fase.mensenGeenDossiers && (
          <p style={{ marginTop: '1rem' }}>{fase.mensenGeenDossiers}</p>
        )}
      </div>
    )
  }
  if (panel === 'configuratie' && fase.configuratie) {
    return (
      <ConfigPanel
        titel={fase.configuratie.titel}
        uitleg={fase.configuratie.uitleg}
        sessie={props.sessie}
        teamConfig={props.teamConfig}
        updateTeamConfig={props.updateTeamConfig}
        moveWaarde={props.moveWaarde}
      />
    )
  }
  if (panel === 'teruglees' && fase.terugleesbeurt) {
    const team = props.terugleesTeamIndex
    const cfg = props.teamConfig(team).waarden
    const stem = fase.terugleesbeurt.systeemStem
      .replace('{w1}', (cfg[0]?.tekst || '…').toUpperCase())
      .replace('{w2}', (cfg[1]?.tekst || '…').toUpperCase())
      .replace('{w3}', (cfg[2]?.tekst || '…').toUpperCase())
    return (
      <div>
        <p>{fase.terugleesbeurt.intro}</p>
        <p>
          <strong>{props.sessie.teamNames[team] ?? `Team ${team + 1}`}</strong>
        </p>
        <ArkTerminal lines={[stem]} speak={props.speakSystem} />
      </div>
    )
  }
  if (panel === 'stilte' && fase.stilte) {
    return (
      <div>
        <p>{fase.stilte.tekst}</p>
        <div className="stilte-balk" aria-hidden="true">
          <span style={{ width: `${props.stilteProgress}%` }} />
        </div>
        {!props.stilteDone && (
          <button type="button" onClick={props.onSkipStilte} style={{ marginTop: '1rem' }}>
            Overslaan
          </button>
        )}
      </div>
    )
  }
  if (panel === 'opdracht') {
    return (
      <OpdrachtPanel
        fase={fase}
        escalatieIdx={props.escalatieIdx}
        onTrekEscalatie={props.onTrekEscalatie}
      />
    )
  }
  if (panel === 'ethischeKern' && fase.ethischeKern) {
    const ek = fase.ethischeKern
    return (
      <div>
        <p>{ek.tekst}</p>
        {'vragen' in ek &&
          ek.vragen?.map((q) => (
            <p key={q}>{q}</p>
          ))}
        {'slot' in ek && ek.slot && <p>{ek.slot}</p>}
        <div style={{ marginTop: '1rem' }}>
          {content.denkbrillen.map((b) => {
            const on = props.brillenHighlight.includes(b.kort)
            return (
              <span
                key={b.kort}
                style={{
                  marginRight: '0.5rem',
                  color: on ? 'var(--ark-teal)' : 'var(--ark-muted)',
                  fontWeight: on ? 700 : 400,
                }}
              >
                {b.kort}
              </span>
            )
          })}
        </div>
      </div>
    )
  }
  if (panel === 'reflectie') {
    return (
      <ul>
        {fase.reflectievragen.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
    )
  }
  if (panel === 'epiloog' && fase.epiloog) {
    if (!props.epiloogGetoond) {
      return (
        <button type="button" className="btn-nav-primary" onClick={props.onEpiloog}>
          Epiloog
        </button>
      )
    }
    return <p>{fase.epiloog.tekst}</p>
  }
  return null
}

function ArkTerminal({ lines, speak }: { lines: string[]; speak: (l: string[]) => string }) {
  const text = speak(lines)
  return (
    <ArkTerminalInner text={text} />
  )
}

function ArkTerminalInner({ text }: { text: string }) {
  const [started, setStarted] = useState(false)
  useEffect(() => {
    if (!started) {
      intercomRuis()
      setStarted(true)
    }
  }, [started])
  return (
    <div className="sessie-terminal" aria-live="polite">
      <Typewriter text={text} onComplete={() => intercomRuis()} />
    </div>
  )
}

function KandidaatCard({
  k,
}: {
  k: { nr: number; naam: string; rol?: string; beschrijving?: string; bijzonderheden?: string }
}) {
  return (
    <div className="kandidaat">
      <strong>
        {k.nr}. {k.naam}
      </strong>
      <div>{k.rol ?? k.beschrijving}</div>
      {k.bijzonderheden && <div>{k.bijzonderheden}</div>}
    </div>
  )
}

function ConfigPanel({
  titel,
  uitleg,
  sessie,
  teamConfig,
  updateTeamConfig,
  moveWaarde,
}: {
  titel: string
  uitleg: string
  sessie: SessiePersist
  teamConfig: (i: number) => TeamConfig
  updateTeamConfig: (i: number, c: TeamConfig) => void
  moveWaarde: (team: number, from: number, dir: -1 | 1) => void
}) {
  return (
    <div>
      <h2>{titel}</h2>
      <p>{uitleg}</p>
      {Array.from({ length: sessie.teamCount }, (_, ti) => {
        const cfg = teamConfig(ti)
        return (
          <ConfigTeam
            key={ti}
            name={sessie.teamNames[ti] ?? `Team ${ti + 1}`}
            cfg={cfg}
            onChange={(c: TeamConfig) => updateTeamConfig(ti, c)}
            move={(from: number, dir: -1 | 1) => moveWaarde(ti, from, dir)}
          />
        )
      })}
    </div>
  )
}

function ConfigTeam({
  name,
  cfg,
  onChange,
  move,
}: {
  name: string
  cfg: TeamConfig
  onChange: (c: TeamConfig) => void
  move: (from: number, dir: -1 | 1) => void
}) {
  return (
    <div className="config-team">
      <h3>{name}</h3>
      {cfg.waarden.map((w, wi) => (
        <div key={wi} className="config-row">
          <div>
            <button type="button" aria-label="Omhoog" onClick={() => move(wi, -1)}>
              ↑
            </button>
            <button type="button" aria-label="Omlaag" onClick={() => move(wi, 1)}>
              ↓
            </button>
            <span> Waarde {wi + 1}</span>
          </div>
          <input
            value={w.tekst}
            onChange={(ev) => {
              const waarden = [...cfg.waarden] as TeamConfig['waarden']
              waarden[wi] = { ...waarden[wi], tekst: ev.target.value }
              onChange({ waarden })
            }}
            placeholder="Waarde"
          />
          <textarea
            rows={2}
            value={w.waarom}
            onChange={(ev) => {
              const waarden = [...cfg.waarden] as TeamConfig['waarden']
              waarden[wi] = { ...waarden[wi], waarom: ev.target.value }
              onChange({ waarden })
            }}
            placeholder="In één zin: waarom"
          />
        </div>
      ))}
    </div>
  )
}

function OpdrachtPanel({
  fase,
  escalatieIdx,
  onTrekEscalatie,
}: {
  fase: NonNullable<ReturnType<typeof getFase>>
  escalatieIdx: number | null
  onTrekEscalatie: () => void
}) {
  return (
    <div>
      {fase.opdracht?.map((p) => (
        <p key={p.slice(0, 30)}>{p}</p>
      ))}
      {fase.opdrachtLijst && (
        <ul>
          {fase.opdrachtLijst.map((li) => (
            <li key={li}>{li}</li>
          ))}
        </ul>
      )}
      {fase.opdrachtSlot && <p>{fase.opdrachtSlot}</p>}
      {fase.vastePlekken && <p>{fase.vastePlekken}</p>}
      {fase.nummer === 2 && fase.kandidaten && fase.kandidaten.length > 0 && (
        <>
          <div className="kandidaten-grid kandidaten-grid--2col">
            {fase.kandidaten.map((k) => (
              <KandidaatCard key={k.nr} k={k} />
            ))}
          </div>
          {'mensenGeenDossiers' in fase && fase.mensenGeenDossiers && <p>{fase.mensenGeenDossiers}</p>}
          <button type="button" onClick={onTrekEscalatie} style={{ marginTop: '1rem' }}>
            Trek escalatiekaart
          </button>
          {escalatieIdx != null && fase.escalatiekaarten && (
            <p className="sessie-terminal">{fase.escalatiekaarten[escalatieIdx]}</p>
          )}
        </>
      )}
    </div>
  )
}