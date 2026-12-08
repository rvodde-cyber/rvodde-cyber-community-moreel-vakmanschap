import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import imageSize from 'image-size'

const root = join(import.meta.dirname, '..', 'public', 'images')
const sleutels = [
  'proloog',
  'jaar-1',
  'jaar-2',
  'jaar-3',
  'jaar-4',
  'jaar-5',
  'epiloog',
]
const prefixes = ['tillywood', 'tillywood-eindejaar']
const minBreedte = 1200

let heeftFout = false

for (const prefix of prefixes) {
  console.log(`\n${prefix}:`)
  for (const sleutel of sleutels) {
    const bestand = `${prefix}-${sleutel}.webp`
    const pad = join(root, bestand)
    if (!existsSync(pad)) {
      console.log(`  ✗ ${bestand} — ontbreekt`)
      heeftFout = true
      continue
    }
    try {
      const dim = imageSize(readFileSync(pad))
      const w = dim.width ?? 0
      const teSmal = w < minBreedte
      if (teSmal) heeftFout = true
      console.log(
        `  ${teSmal ? '✗' : '✓'} ${bestand} — ${w}px breed${teSmal ? ` (minimaal ${minBreedte}px)` : ''}`,
      )
    } catch {
      console.log(`  ✗ ${bestand} — kon niet worden gelezen`)
      heeftFout = true
    }
  }
}

if (heeftFout) {
  console.log(
    'Let op: sommige beelden ontbreken of zijn te smal. De app werkt door met een neutrale beeldplek.',
  )
}
console.log('')
process.exit(0)