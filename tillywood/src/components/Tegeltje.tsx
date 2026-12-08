import { useId } from 'react'

interface Props {
  tekst: string
  bijschrift?: string
}

/** Delfts blauw tegeltje met een visgraatrand, voor de spreuk van het bedrijf. */
export function Tegeltje({ tekst, bijschrift }: Props) {
  const id = useId().replace(/:/g, '')
  const zinnen = tekst.match(/[^.!?]+[.!?]+/g)?.map((z) => z.trim()) ?? [tekst]
  const blauw = '#1e3f8f'

  return (
    <figure className="tegeltje-figuur">
      <div className="tegeltje">
        <svg
          className="tegeltje__svg"
          viewBox="0 0 320 320"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <pattern
              id={`${id}-visgraat`}
              width="12"
              height="12"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 6 L6 0 L12 6 M0 12 L6 6 L12 12"
                fill="none"
                stroke="#7f9bd0"
                strokeWidth="1.6"
              />
            </pattern>
            <g id={`${id}-bloem`}>
              <circle r="3.2" fill={blauw} />
              {[0, 90, 180, 270].map((hoek) => (
                <ellipse
                  key={hoek}
                  cx="0"
                  cy="-9"
                  rx="3.2"
                  ry="5.4"
                  fill="none"
                  stroke={blauw}
                  strokeWidth="1.4"
                  transform={`rotate(${hoek})`}
                />
              ))}
            </g>
          </defs>
          <rect x="2" y="2" width="316" height="316" rx="8" fill="#fbfcff" stroke="#c3d0e8" strokeWidth="2" />
          <rect x="14" y="14" width="292" height="292" fill={`url(#${id}-visgraat)`} />
          <rect x="34" y="34" width="252" height="252" fill="#fbfcff" />
          <rect x="14" y="14" width="292" height="292" fill="none" stroke={blauw} strokeWidth="3" />
          <rect x="34" y="34" width="252" height="252" fill="none" stroke={blauw} strokeWidth="2" />
          <rect x="41" y="41" width="238" height="238" fill="none" stroke={blauw} strokeWidth="0.8" />
          {[
            [60, 60],
            [260, 60],
            [60, 260],
            [260, 260],
          ].map(([x, y]) => (
            <use key={`${x}-${y}`} href={`#${id}-bloem`} x={x} y={y} />
          ))}
          <path d="M118 98 H147 M173 98 H202" stroke={blauw} strokeWidth="1.6" fill="none" />
          <path d="M160 91 L167 98 L160 105 L153 98 Z" fill={blauw} />
          <path d="M118 222 H147 M173 222 H202" stroke={blauw} strokeWidth="1.6" fill="none" />
          <path d="M160 215 L167 222 L160 229 L153 222 Z" fill={blauw} />
        </svg>
        <blockquote className="tegeltje__tekst">
          {zinnen.map((zin, i) => (
            <p
              key={zin}
              className={
                i === zinnen.length - 1
                  ? 'tegeltje__zin tegeltje__zin--sterk'
                  : 'tegeltje__zin'
              }
            >
              {zin}
            </p>
          ))}
        </blockquote>
      </div>
      {bijschrift ? <figcaption>{bijschrift}</figcaption> : null}
    </figure>
  )
}
