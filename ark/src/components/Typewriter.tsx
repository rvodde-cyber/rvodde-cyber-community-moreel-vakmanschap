import { useEffect, useRef, useState } from 'react'

type Props = {
  text: string
  onComplete?: () => void
}

export function Typewriter({ text, onComplete }: Props) {
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [visible, setVisible] = useState(reduced ? text.length : 0)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  useEffect(() => {
    if (reduced) {
      setVisible(text.length)
      onCompleteRef.current?.()
      return
    }
    setVisible(0)
    let i = 0
    const id = window.setInterval(() => {
      i += 1
      setVisible(i)
      if (i >= text.length) {
        window.clearInterval(id)
        onCompleteRef.current?.()
      }
    }, 18)
    return () => window.clearInterval(id)
  }, [text, reduced])

  return (
    <span>
      {text.slice(0, visible)}
      {!reduced && visible < text.length ? <span className="typewriter-cursor">▌</span> : null}
    </span>
  )
}