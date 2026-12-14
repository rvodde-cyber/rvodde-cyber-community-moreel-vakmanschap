import type { SessiePersist, Step } from '../types/ark'

export const CHANNEL = 'ark-sessie-sync'

export type SyncPayload = {
  sessie: SessiePersist
  step: Step
  openBrillen: string[]
  brillenPanelOpen: boolean
  stoplichtOpen: boolean
  timerDisplayMs: number
  sfeerAan: boolean
  from: string
}

let tabId =
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `tab-${Math.random()}`

export function getTabId(): string {
  return tabId
}

export function postSync(payload: Omit<SyncPayload, 'from'>): void {
  try {
    const bc = new BroadcastChannel(CHANNEL)
    bc.postMessage({ ...payload, from: tabId } satisfies SyncPayload)
    bc.close()
  } catch {
    /* geen BroadcastChannel */
  }
}

export function listenSync(
  handler: (payload: SyncPayload) => void,
  acceptForeign = true,
): () => void {
  try {
    const bc = new BroadcastChannel(CHANNEL)
    bc.onmessage = (ev: MessageEvent<SyncPayload>) => {
      if (!acceptForeign) return
      if (ev.data?.from === tabId) return
      handler(ev.data)
    }
    return () => bc.close()
  } catch {
    return () => undefined
  }
}