import { eersteAlinea, verhaalNaEersteAlinea } from '../lib/content'
import { tx } from '../lib/taal'

function paragraphs(text: string) {
  if (!text.trim()) return null
  return text.split('\n\n').map((p) => <p key={p.slice(0, 24)}>{p}</p>)
}

/** Volledig verhaal, of intro zonder eerste alinea + inklapbaar besluit (deel ≥ 2). */
export function VerhaalIntro({
  verhaal,
  toonBesluitBlok,
}: {
  verhaal: string
  toonBesluitBlok: boolean
}) {
  if (!toonBesluitBlok) {
    return <div className="story-text">{paragraphs(verhaal)}</div>
  }

  const besluit = eersteAlinea(verhaal)
  const rest = verhaalNaEersteAlinea(verhaal)

  return (
    <>
      <details className="besluit-details">
        <summary>{tx("Wat er besloten werd", "What was decided")}</summary>
        <div className="story-text">
          <p>{besluit}</p>
        </div>
      </details>
      <div className="story-text">{paragraphs(rest)}</div>
    </>
  )
}