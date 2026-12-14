import { useEffect, useState } from 'react'

type Props = {
  text: string
  onComplete?: () => void
}

export function Typewriter({ text, onComplete }: Props) {
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [visible, setVisible] = useState(reduced ? text.length : 0)

  useEffect(() => {
    if (reduced) {
      setVisible(text.length)
      onComplete?.()
      return
    }
    setVisible(0)
    let i = 0
    const id = window.setInterval(() => {
      i += 1
      setVisible(i)
      if (i >= text.length) {
        window.clearInterval(id)
        onComplete?.()
      }
    }, 18)
    return () => window.clearInterval(id)
  }, [text, reduced, onComplete])

  return (
    <span>
      {text.slice(0, visible)}
      {!reduced && visible < text.length ? <span className="typewriter-cursor">▌</span> : null}
    </span>
  )
}