let ctx: AudioContext | null = null
let humOsc: OscillatorNode | null = null
let humGain: GainNode | null = null
let noiseNode: AudioBufferSourceNode | null = null
let sfeerEnabled = false

export function setSfeerEnabled(enabled: boolean): void {
  sfeerEnabled = enabled
  if (!enabled) {
    stopSfeerlaag()
    stopStilteRuis()
  }
}

export function isSfeerEnabled(): boolean {
  return sfeerEnabled
}

function getCtx(): AudioContext | null {
  if (!sfeerEnabled) return null
  if (!ctx) ctx = new AudioContext()
  return ctx
}

export async function startSfeerlaag(): Promise<void> {
  if (!sfeerEnabled) return
  const c = getCtx()
  if (!c) return
  if (c.state === 'suspended') await c.resume()

  if (!humOsc) {
    humGain = c.createGain()
    humGain.gain.value = 0
    humOsc = c.createOscillator()
    humOsc.type = 'sine'
    humOsc.frequency.value = 42
    humOsc.connect(humGain)
    humGain.connect(c.destination)
    humOsc.start()
    humGain.gain.linearRampToValueAtTime(0.12, c.currentTime + 1.5)
  }
}

export function stopSfeerlaag(): void {
  const c = ctx
  if (humGain && c) {
    humGain.gain.linearRampToValueAtTime(0, c.currentTime + 1)
  }
  setTimeout(() => {
    humOsc?.stop()
    humOsc?.disconnect()
    humGain?.disconnect()
    humOsc = null
    humGain = null
  }, 1100)
  if (!sfeerEnabled) {
    ctx?.close().catch(() => undefined)
    ctx = null
  }
}

export function intercomRuis(): void {
  if (!sfeerEnabled) return
  const c = getCtx()
  if (!c) return
  const bufferSize = c.sampleRate * 0.5
  const buffer = c.createBuffer(1, bufferSize, c.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) {
    data[i] = (Math.random() * 2 - 1) * 0.35
  }
  const src = c.createBufferSource()
  const g = c.createGain()
  g.gain.value = 0.2
  src.buffer = buffer
  src.connect(g)
  g.connect(c.destination)
  src.start()
}

export function stilteRuis(): void {
  if (!sfeerEnabled) return
  const c = getCtx()
  if (!c) return
  const bufferSize = c.sampleRate * 2
  const buffer = c.createBuffer(1, bufferSize, c.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) {
    data[i] = (Math.random() * 2 - 1) * 0.04
  }
  noiseNode?.stop()
  noiseNode = c.createBufferSource()
  const noiseGain = c.createGain()
  noiseGain.gain.value = 0.08
  noiseNode.buffer = buffer
  noiseNode.loop = true
  noiseNode.connect(noiseGain)
  noiseGain.connect(c.destination)
  noiseNode.start()
}

export function stopStilteRuis(): void {
  noiseNode?.stop()
  noiseNode = null
}