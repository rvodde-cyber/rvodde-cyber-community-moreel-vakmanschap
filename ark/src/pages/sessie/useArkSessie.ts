import { useCallback, useEffect, useMemo, useState } from 'react'
import { getFase, TIMER_PRESETS } from '../../lib/content'
import { buildStepList } from '../../lib/flow'
import {
  clearSessie,
  defaultSessie,
  emptyTeamConfig,
  loadSessie,
  resetVoortgang,
  saveSessie,
  swapWaarden,
  type SessiePersist,
} from '../../lib/storage'
import {
  setSfeerEnabled,
  startSfeerlaag,
  stopSfeerlaag,
  stopStilteRuis,
  stilteRuis,
} from '../../lib/audio'
import { listenSync, postSync } from '../../lib/sync'
import { isFormFieldFocused } from '../../lib/keyboard'
import type { TeamConfig } from '../../types/ark'
import { timerRemaining } from './sessieUtils'

const SFEER_KEY = 'ark-sfeer'
const PAUZE_MS = 15 * 60_000

export function useArkSessie(mode: 'beamer' | 'presenter') {
  const [sessie, setSessie] = useState<SessiePersist>(() => loadSessie() ?? defaultSessie())
  const [resumeChoice, setResumeChoice] = useState<'pending' | 'done'>(() => {
    if (mode === 'presenter') return 'done'
    const s = loadSessie()
    return s && s.stepIndex > 0 ? 'pending' : 'done'
  })
  const steps = useMemo(() => buildStepList(sessie.variant), [sessie.variant])
  const step = steps[Math.min(sessie.stepIndex, steps.length - 1)]
  const [openBrillen, setOpenBrillen] = useState<string[]>([])
  const [brillenPanelOpen, setBrillenPanelOpen] = useState(false)
  const [stoplichtOpen, setStoplichtOpen] = useState(false)
  const [sfeerAan, setSfeerAan] = useState(() => localStorage.getItem(SFEER_KEY) === '1')
  const [faseOverview, setFaseOverview] = useState(false)
  const [escalatieIdx, setEscalatieIdx] = useState<number | null>(null)
  const [stilteProgress, setStilteProgress] = useState(100)
  const [stilteDone, setStilteDone] = useState(false)
  const [now, setNow] = useState(Date.now())
  const [timerPanelOpen, setTimerPanelOpen] = useState(false)
  const [showWissenConfirm, setShowWissenConfirm] = useState(false)
  const [presenterFallbackOpen, setPresenterFallbackOpen] = useState(false)

  const persist = useCallback((next: SessiePersist) => {
    setSessie(next)
    saveSessie(next)
  }, [])

  const timerMs = timerRemaining(sessie, now)
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const timerLastMinute = sessie.timer.running && timerMs > 0 && timerMs <= 60_000

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 250)
    return () => window.clearInterval(id)
  }, [])

  const broadcast = useCallback(() => {
    postSync({
      sessie,
      step,
      openBrillen,
      brillenPanelOpen,
      stoplichtOpen,
      timerDisplayMs: timerMs,
      sfeerAan,
    })
  }, [sessie, step, openBrillen, brillenPanelOpen, stoplichtOpen, timerMs, sfeerAan])

  useEffect(() => {
    broadcast()
  }, [broadcast])

  useEffect(() => {
    return listenSync((p) => {
      setSessie(p.sessie)
      setOpenBrillen(p.openBrillen)
      setBrillenPanelOpen(p.brillenPanelOpen)
      setStoplichtOpen(p.stoplichtOpen ?? false)
      setSfeerAan(p.sfeerAan)
    })
  }, [])

  useEffect(() => {
    setSfeerEnabled(sfeerAan)
    localStorage.setItem(SFEER_KEY, sfeerAan ? '1' : '0')
    if (sfeerAan) void startSfeerlaag()
    else stopSfeerlaag()
  }, [sfeerAan])

  useEffect(() => {
    if (step.kind === 'pauze') {
      setSessie((s: SessiePersist) => {
        if (s.pauzeEndsAt) return s
        const next = { ...s, pauzeEndsAt: Date.now() + PAUZE_MS }
        saveSessie(next)
        return next
      })
    }
  }, [step.kind])

  useEffect(() => {
    if (step.kind === 'fase' && step.panel === 'stilte' && !stilteDone) {
      if (sfeerAan) stilteRuis()
      const sec = getFase(3)?.stilte?.seconden ?? 30
      setStilteProgress(100)
      const start = Date.now()
      const tick = window.setInterval(() => {
        const elapsed = (Date.now() - start) / 1000
        setStilteProgress(Math.max(0, 100 - (elapsed / sec) * 100))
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

  const go = useCallback(
    (delta: number) => {
      const nextIdx = Math.max(0, Math.min(steps.length - 1, sessie.stepIndex + delta))
      if (step.kind === 'fase' && step.panel === 'teruglees' && delta > 0) {
        if (sessie.terugleesTeamIndex < sessie.teamCount - 1) {
          persist({ ...sessie, terugleesTeamIndex: sessie.terugleesTeamIndex + 1 })
          return
        }
        persist({ ...sessie, terugleesTeamIndex: 0, stepIndex: nextIdx })
        return
      }
      let nextSessie: SessiePersist = { ...sessie, stepIndex: nextIdx, terugleesTeamIndex: 0 }
      const nextStep = steps[nextIdx]
      if (nextStep.kind === 'fase' && nextStep.panel === 'verhaalBeeld') {
        const standaard = getFase(nextStep.faseNummer)?.timer?.standaardMin
        if (standaard) {
          nextSessie = {
            ...nextSessie,
            defaultTimerMin: standaard,
            timer: {
              ...nextSessie.timer,
              durationMs: standaard * 60_000,
              endsAt: null,
              pausedRemainingMs: null,
              running: false,
            },
          }
        }
      }
      persist(nextSessie)
      setStilteDone(false)
      setEscalatieIdx(null)
    },
    [sessie, step, steps, persist],
  )

  useEffect(() => {
    function onKey(ev: KeyboardEvent) {
      if (isFormFieldFocused()) return
      if (ev.key === 'ArrowRight' || ev.key === ' ' || ev.key === 'PageDown') {
        ev.preventDefault()
        go(1)
      }
      if (ev.key === 'ArrowLeft' || ev.key === 'PageUp') {
        ev.preventDefault()
        go(-1)
      }
      if (ev.key.toLowerCase() === 'f') void document.documentElement.requestFullscreen?.()
      if (ev.key === 'Escape') setFaseOverview((v) => !v)
      if (ev.key.toLowerCase() === 't') setTimerPanelOpen((v) => !v)
      if (ev.key.toLowerCase() === 's') setSfeerAan((v) => !v)
      if (ev.key.toLowerCase() === 'b') setBrillenPanelOpen((v) => !v)
      if (ev.key.toLowerCase() === 'l') setStoplichtOpen((v) => !v)
      if (ev.key.toLowerCase() === 'p' && mode === 'beamer') {
        openPresenterWindow()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  function openPresenterWindow() {
    const base = import.meta.env.BASE_URL.replace(/\/$/, '')
    const path = `${base}/sessie?presentator=1`
    const url = `${window.location.origin}${path}`
    const w = window.open(url, 'ark-presentator', 'width=520,height=960')
    if (!w) setPresenterFallbackOpen(true)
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
    updateTeamConfig(team, { waarden: swapWaarden(cfg.waarden, from, to) })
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

  function applyTimerPreset(min: number) {
    persist({
      ...sessie,
      defaultTimerMin: min,
      timer: { ...sessie.timer, durationMs: min * 60_000, endsAt: null, pausedRemainingMs: null, running: false },
    })
  }

  return {
    mode,
    sessie,
    persist,
    resumeChoice,
    setResumeChoice,
    steps,
    step,
    openBrillen,
    setOpenBrillen,
    toggleBril: (kernvraag: string) =>
      setOpenBrillen((prev) =>
        prev.includes(kernvraag) ? prev.filter((x) => x !== kernvraag) : [...prev, kernvraag],
      ),
    brillenPanelOpen,
    setBrillenPanelOpen,
    stoplichtOpen,
    setStoplichtOpen,
    sfeerAan,
    setSfeerAan,
    faseOverview,
    setFaseOverview,
    escalatieIdx,
    stilteProgress,
    stilteDone,
    setStilteDone,
    timerMs,
    timerPanelOpen,
    setTimerPanelOpen,
    timerLastMinute,
    reducedMotion,
    showWissenConfirm,
    setShowWissenConfirm,
    presenterFallbackOpen,
    setPresenterFallbackOpen,
    go,
    teamConfig,
    updateTeamConfig,
    moveWaarde,
    trekEscalatie,
    openPresenterWindow,
    applyTimerPreset,
    timerPresets: TIMER_PRESETS,
    onOpnieuw: () => {
      persist(resetVoortgang(sessie))
      setShowWissenConfirm(false)
    },
    onWissen: () => {
      clearSessie()
      window.location.reload()
    },
  }
}