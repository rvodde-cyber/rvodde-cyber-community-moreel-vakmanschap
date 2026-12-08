import { getTaal, tx } from './taal'
import { casus, sortedDelen, stapLabel, getEindejaarDeel } from './content'
import type { SessieState } from '../types/casus'

export function buildAntwoordenMarkdown(state: SessieState): string {
  const lines: string[] = [
    `# Tillywood — ${tx('antwoorden van', 'answers of')} ${state.teamnaam}`,
    '',
    `${tx('Variant', 'Edition')}: ${state.variant === 'eindejaar' ? tx('Eindejaarsversie', 'Year-end edition') : tx('Standaard', 'Standard')}`,
    `${tx('Gestart', 'Started')}: ${state.gestartOp}`,
    '',
  ]

  for (const deel of sortedDelen()) {
    if (deel.is_proloog) continue
    const voortgang = state.delen[deel.volgnr]
    lines.push(`## ${deel.titel}`, '')
    for (const stap of deel.werkkaart) {
      const a = voortgang?.stapAntwoorden[stap.sleutel]
      lines.push(`### ${stapLabel(stap.sleutel)}`, '', stap.vraag, '')
      if (!a) {
        lines.push(`_${tx('Geen antwoord', 'No answer')}_`, '')
        continue
      }
      if (stap.invoertype === 'labels' && a.labels?.length) {
        lines.push(`**${tx('Gekozen waarden:', 'Chosen values:')}**`, ...a.labels.map((l) => `- ${l}`), '')
      }
      if (stap.invoertype === 'keuze' && a.keuze) {
        lines.push(`**${tx('Keuze:', 'Choice:')}** ${a.keuze}`, '')
        if (a.motivatie) lines.push(`**${tx('Onderbouwing:', 'Rationale:')}** ${a.motivatie}`, '')
      }
      if (a.waarde.trim()) {
        lines.push(a.waarde, '')
      }
      if (
        stap.invoertype === 'keuze' &&
        a.keuze &&
        !a.motivatie?.trim() &&
        !a.waarde.trim()
      ) {
        lines.push('')
      }
    }
    if (deel.sleutel !== 'proloog') {
      const isEj = state.variant === 'eindejaar'
      const ej = isEj ? getEindejaarDeel(deel.sleutel) : undefined
      const titel = isEj
        ? (ej?.eindejaar.scene_titel ?? tx('Tafelgesprek', 'Table conversation'))
        : (deel.jaarvergadering?.titel ?? tx('Jaarvergadering', 'Annual meeting'))
      lines.push(
        `### ${isEj ? tx('Tafelgesprek', 'Table conversation') : tx('Jaarvergadering', 'Annual meeting')} — ${titel}`,
        '',
      )
      if (voortgang?.tafelnotitie?.trim()) {
        lines.push(voortgang.tafelnotitie, '')
      } else {
        lines.push(`_${tx('Geen notitie', 'No note')}_`, '')
      }
    }
  }

  lines.push(
    '---',
    '',
    `_${tx('Dit overzicht is bedoeld voor het nagesprek. De app oordeelt niet over morele keuzes.', 'This overview is meant for the follow-up discussion. The app does not judge moral choices.')}_`,
  )
  return lines.join('\n')
}

function markdownToHtmlBody(md: string): string {
  return md
    .split('\n')
    .map((line) => {
      if (line.startsWith('### ')) {
        return `<h3>${escapeHtml(line.slice(4))}</h3>`
      }
      if (line.startsWith('## ')) {
        return `<h2>${escapeHtml(line.slice(3))}</h2>`
      }
      if (line.startsWith('# ')) {
        return `<h1>${escapeHtml(line.slice(2))}</h1>`
      }
      if (line.startsWith('**') && line.endsWith('**')) {
        return `<p><strong>${escapeHtml(line.slice(2, -2))}</strong></p>`
      }
      if (line === '---') return '<hr />'
      if (line.startsWith('- ')) {
        return `<li>${escapeHtml(line.slice(2))}</li>`
      }
      if (line.trim() === '') return ''
      if (line.startsWith('_') && line.endsWith('_')) {
        return `<p><em>${escapeHtml(line.slice(1, -1))}</em></p>`
      }
      return `<p>${escapeHtml(line)}</p>`
    })
  .join('\n')
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/** Bestandsnaam zonder padtekens of stuurtekens (teamnaam kan alles bevatten). */
export function sanitizeDownloadSlug(teamnaam: string): string {
  const slug = teamnaam
    .trim()
    .normalize('NFKD')
    .replace(/\s+/g, '-')
    .replace(/[^a-zA-Z0-9_-]+/g, '')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase()
    .slice(0, 80)
  return slug || 'team'
}

export function triggerDownloadMarkdown(state: SessieState): void {
  const md = buildAntwoordenMarkdown(state)
  const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `tillywood-${sanitizeDownloadSlug(state.teamnaam)}-${tx('antwoorden', 'answers')}.md`
  a.click()
  URL.revokeObjectURL(url)
}

export function triggerPrintAntwoorden(state: SessieState): void {
  const md = buildAntwoordenMarkdown(state)
  const body = markdownToHtmlBody(md)
  const html = `<!DOCTYPE html>
<html lang="${getTaal()}">
<head>
  <meta charset="utf-8" />
  <title>Tillywood — ${tx('antwoorden', 'answers')}</title>
  <style>
    @page { size: A4; margin: 18mm; }
    body { font-family: system-ui, sans-serif; font-size: 11pt; line-height: 1.5; color: #111; }
    h1 { font-size: 16pt; } h2 { font-size: 13pt; margin-top: 1.2em; } h3 { font-size: 11pt; }
    hr { margin: 1.5em 0; border: none; border-top: 1px solid #ccc; }
  </style>
</head>
<body>${body}</body>
</html>`
  const w = window.open('', '_blank', 'noopener')
  if (!w) return
  w.document.write(html)
  w.document.close()
  w.focus()
  w.print()
}

export function casusTitel(): string {
  return casus.titel
}