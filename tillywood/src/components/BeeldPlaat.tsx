import { useState } from 'react'
import type { BeeldMeta, Variant } from '../types/casus'
import { beeldForDeel, onBeeldError } from '../lib/images'

interface Props {
  sleutel: string
  variant: Variant
  standaardBeeld: BeeldMeta
  eindejaarBeeld?: BeeldMeta
}

export function BeeldPlaat({
  sleutel,
  variant,
  standaardBeeld,
  eindejaarBeeld,
}: Props) {
  const resolved = beeldForDeel(
    sleutel,
    variant,
    standaardBeeld,
    eindejaarBeeld,
  )
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <figure
      className="beeld-frame"
      aria-label={resolved.alt}
      data-firefly-prompt={resolved.firefly_prompt}
    >
      {!imgFailed ? (
        <img
          src={resolved.src}
          alt={resolved.alt}
          loading="lazy"
          decoding="async"
          width={1600}
          height={900}
          onError={(e) => {
            onBeeldError(e, sleutel, resolved.usesEindejaar)
            if (e.currentTarget.style.display === 'none') {
              setImgFailed(true)
            }
          }}
        />
      ) : (
        <div className="beeld-placeholder-neutral" aria-hidden="true" />
      )}
    </figure>
  )
}