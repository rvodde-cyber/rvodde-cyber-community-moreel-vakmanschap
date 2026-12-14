import type { SessiePersist, Step } from '../types/ark'

export const CHANNEL = 'ark-sessie-sync'

export type SyncPayload = {
  sessie: SessiePersist
  step: Step
  openBrillen: string[]
  timerDisplayMs: number
  sfeerAan: boolean
}

export function postSync(payload: SyncPayload): void {
  try {
    const bc = new BroadcastChannel(CHANNEL)
    bc.postMessage(payload)
    bc.close()
  } catch {
    /* geen BroadcastChannel */
  }
}

export function listenSync(handler: (payload: SyncPayload) => void): () => void {
  try {
    const bc = new BroadcastChannel(CHANNEL)
    bc.onmessage = (ev: MessageEvent<SyncPayload>) => handler(ev.data)
    return () => bc.close()
  } catch {
    return () => undefined
  }
}