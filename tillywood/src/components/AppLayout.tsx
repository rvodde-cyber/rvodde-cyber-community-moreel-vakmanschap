import { Link, Outlet } from 'react-router-dom'
import { useSessie } from '../context/SessieContext'
import { casus, sortedDelen } from '../lib/content'
import {
  triggerDownloadMarkdown,
  triggerPrintAntwoorden,
} from '../lib/download'
import { tx } from '../lib/taal'

export function AppLayout() {
  const { sessie, wisGegevens, storageFout, clearStorageFout } = useSessie()

  if (!sessie) {
    return (
      <>
        {storageFout && (
          <div className="storage-melding" role="alert">
            <p>{storageFout}</p>
            <button type="button" className="btn-link" onClick={clearStorageFout}>
              {tx("Sluiten", "Close")}
            </button>
          </div>
        )}
        <Outlet />
      </>
    )
  }

  const delen = sortedDelen()
  const afgerondCount = delen.filter(
    (d) =>
      sessie.delen[d.volgnr]?.fase === 'klaar' ||
      (d.is_proloog && sessie.huidigDeelVolgnr > 0),
  ).length

  const variantLabel =
    sessie.variant === 'eindejaar'
      ? tx("Eindejaarsversie", "Year-end edition")
      : tx("Standaardversie", "Standard edition")

  return (
    <div
      className="app-shell"
      data-variant={sessie.variant === 'eindejaar' ? 'eindejaar' : undefined}
    >
      <a href="#hoofdinhoud" className="skip-link">
        {tx("Ga naar hoofdinhoud", "Skip to main content")}
      </a>
      {storageFout && (
        <div className="storage-melding" role="alert">
          <p>{storageFout}</p>
          <button type="button" className="btn-link" onClick={clearStorageFout}>
            Sluiten
          </button>
        </div>
      )}
      <header className="app-header">
        <p className="site-title">{casus.titel}</p>
        <span className="meta">
          {sessie.teamnaam} · {variantLabel} · {tx("Voortgang", "Progress")}{' '}
          {Math.min(afgerondCount, delen.length)}/{delen.length}
        </span>
        <button
          type="button"
          className="btn-link"
          onClick={() => triggerDownloadMarkdown(sessie)}
        >
          {tx("Download jullie antwoorden", "Download your answers")}
        </button>
        <button
          type="button"
          className="btn-link"
          onClick={() => triggerPrintAntwoorden(sessie)}
        >
          {tx("Afdrukken", "Print")}
        </button>
        <button
          type="button"
          className="btn-link"
          onClick={() => {
            if (
              window.confirm(
                tx("Weet je het zeker? Jullie antwoorden, tafelnotities en voortgang worden gewist en komen niet terug.", "Are you sure? Your answers, table notes and progress will be erased and cannot be recovered."),
              )
            ) {
              wisGegevens()
              window.location.href = '/'
            }
          }}
        >
          {tx("Wis jullie gegevens", "Erase your data")}
        </button>
        <Link to="/voortgang" className="btn-link">
          {tx("Jullie voortgang", "Your progress")}
        </Link>
      </header>
      <main id="hoofdinhoud" className="app-main">
        <div
          className="sr-only"
          aria-live="polite"
          aria-atomic="true"
          id="voortgang-live"
        />
        <Outlet />
      </main>
    </div>
  )
}