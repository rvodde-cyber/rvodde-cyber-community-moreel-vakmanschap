import { useEffect, useRef } from 'react'
import { intercomRuis } from '../lib/audio'
import { Typewriter } from './Typewriter'

type Props = {
  text: string
  sfeerAan: boolean
}

export function ArkTerminal({ text, sfeerAan }: Props) {
  const afterPlayed = useRef(false)

  useEffect(() => {
    afterPlayed.current = false
    if (sfeerAan) intercomRuis()
  }, [text, sfeerAan])

  const afterComplete = () => {
    if (sfeerAan && !afterPlayed.current) {
      intercomRuis()
      afterPlayed.current = true
    }
  }

  return (
    <div className="sessie-terminal" aria-live="polite">
      <Typewriter text={text} onComplete={afterComplete} />
    </div>
  )
}