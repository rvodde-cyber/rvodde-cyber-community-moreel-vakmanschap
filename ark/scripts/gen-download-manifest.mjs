import { readFileSync, writeFileSync, statSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '../..')
const dir = join(root, 'public/downloads/werkbladen/MV_106')

const groups = [
  {
    titel: 'Printsets',
    items: [
      { file: 'ARK_Printset_Studenten_v5.3.pdf', label: 'Printset studenten (PDF)' },
      { file: 'ARK_Printset_Docent_v5.3.pdf', label: 'Printset docent (PDF)' },
    ],
  },
  {
    titel: 'Werkbladen 1 tot en met 4, studentenversie (PDF en Word)',
    items: [
      { file: 'ARK_Werkblad1_DeLaatstePoort_studentenversie.docx', label: 'Werkblad 1 — De Laatste Poort (Word)' },
      { file: 'ARK_Werkblad1_DeLaatstePoort_studentenversie.pdf', label: 'Werkblad 1 — De Laatste Poort (PDF)' },
      { file: 'ARK_Werkblad2_Drukverlies_studentenversie.docx', label: 'Werkblad 2 — Drukverlies (Word)' },
      { file: 'ARK_Werkblad2_Drukverlies_studentenversie.pdf', label: 'Werkblad 2 — Drukverlies (PDF)' },
      { file: 'ARK_Werkblad3_HetGewichtVanNamen_studentenversie.docx', label: 'Werkblad 3 — Het Gewicht van Namen (Word)' },
      { file: 'ARK_Werkblad3_HetGewichtVanNamen_studentenversie.pdf', label: 'Werkblad 3 — Het Gewicht van Namen (PDF)' },
      { file: 'ARK_Werkblad4_DeFoundersSelectie_studentenversie.docx', label: 'Werkblad 4 — De Founders-selectie (Word)' },
      { file: 'ARK_Werkblad4_DeFoundersSelectie_studentenversie.pdf', label: 'Werkblad 4 — De Founders-selectie (PDF)' },
    ],
  },
  {
    titel: 'Alle werkbladen in één document, studentenversie (PDF en Word)',
    items: [
      { file: 'ARK_Werkbladen_1-4_studentenversie.docx', label: 'Alle werkbladen student (Word)' },
      { file: 'ARK_Werkbladen_1-4_studentenversie.pdf', label: 'Alle werkbladen student (PDF)' },
    ],
  },
  {
    titel: 'Docentenversie met docentnotities (PDF en Word)',
    items: [
      { file: 'ARK_Werkbladen_1-4_docentenversie.docx', label: 'Docentenversie (Word)' },
      { file: 'ARK_Werkbladen_1-4_docentenversie.pdf', label: 'Docentenversie (PDF)' },
    ],
  },
  {
    titel: 'Docentenhandleiding met observatorformulier (PDF en Word)',
    items: [
      { file: 'ARK_Docentenhandleiding.docx', label: 'Docentenhandleiding (Word)' },
      { file: 'ARK_Docentenhandleiding.pdf', label: 'Docentenhandleiding (PDF)' },
    ],
  },
]

function fmtSize(bytes) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} MB`
}

function typeLabel(file) {
  return file.endsWith('.pdf') ? 'PDF' : 'Word'
}

const out = groups.map((g) => ({
  titel: g.titel,
  items: g.items.map(({ file, label }) => {
    const full = join(dir, file)
    const size = statSync(full).size
    return {
      href: `/downloads/werkbladen/MV_106/${file}`,
      label,
      type: typeLabel(file),
      size: fmtSize(size),
      sizeBytes: size,
    }
  }),
}))

const target = join(dirname(fileURLToPath(import.meta.url)), '../src/data/downloadsManifest.json')
writeFileSync(target, JSON.stringify(out, null, 2) + '\n')
console.log('downloadsManifest.json geschreven')