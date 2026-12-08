import { useTaal } from '../lib/taal'

export function TaalKeuze() {
  const { taal, setTaal } = useTaal()
  return (
    <div className="taal-keuze" role="group" aria-label="Taal / Language">
      <button
        type="button"
        className="taal-keuze__knop"
        aria-pressed={taal === 'nl'}
        lang="nl"
        onClick={() => setTaal('nl')}
      >
        NL
      </button>
      <button
        type="button"
        className="taal-keuze__knop"
        aria-pressed={taal === 'en'}
        lang="en"
        onClick={() => setTaal('en')}
      >
        EN
      </button>
    </div>
  )
}
