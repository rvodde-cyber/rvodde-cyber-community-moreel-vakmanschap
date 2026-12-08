import { Link } from 'react-router-dom'
import { TaalKeuze } from './TaalKeuze'

export function PublicHeader() {
  return (
    <header className="public-header">
      <Link to="/" className="public-header__brand">
        Tillywood
      </Link>
      <TaalKeuze />
    </header>
  )
}
