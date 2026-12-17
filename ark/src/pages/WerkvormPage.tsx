import { CONTACT_EMAIL, FASE_ALT, WERKVORM_VOLUIT } from '../config'
import { werkvormPagina as p } from '../data/werkvormPagina'
import downloadGroups from '../data/downloadsManifest.json'
import { resolveDownloadHref } from '../lib/resolveDownloadHref'
import { imageUrl } from '../lib/content'
import { variantDetails } from '../lib/flow'

const HOME = 'https://moreelvakmanschap.nl'

export function WerkvormPage() {
  return (
    <div className="site-root">
      <header className="site-header">
        <a href={HOME}>← Moreel Vakmanschap</a>
        <span>{WERKVORM_VOLUIT}</span>
      </header>
      <main className="site-main">
        <section className="site-hero">
          <img src={imageUrl('fase-1.webp')} alt={FASE_ALT[1]} width={1600} height={900} loading="lazy" decoding="async" />
          <h1>{p.titel}</h1>
          <p>{p.pitch}</p>
        </section>

        <section className="site-card" aria-labelledby="fiche-titel">
          <h2 id="fiche-titel">Werkvormfiche</h2>
          <table className="site-table">
            <tbody>
              <tr>
                <th>Doel</th>
                <td>{p.fiche.doel}</td>
              </tr>
              <tr>
                <th>Doelgroep</th>
                <td>{p.fiche.doelgroep}</td>
              </tr>
              <tr>
                <th>Groepsgrootte</th>
                <td>{p.fiche.groep}</td>
              </tr>
              <tr>
                <th>Duur</th>
                <td>{p.fiche.duur}</td>
              </tr>
              <tr>
                <th>Benodigdheden</th>
                <td>{p.fiche.benodigdheden}</td>
              </tr>
              <tr>
                <th>Voorbereiding</th>
                <td>{p.fiche.voorbereiding}</td>
              </tr>
              <tr>
                <th>Model</th>
                <td>{p.fiche.model}</td>
              </tr>
            </tbody>
          </table>
          <h3 style={{ marginTop: '1.25rem' }}>Varianten</h3>
          <ul>
            {Object.entries(p.varianten).map(([key, v]) => (
              <li key={key}>
                <strong>{v.label}</strong>
                <br />
                <span className="site-muted">{variantDetails(key as keyof typeof p.varianten)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="site-card">
          <h2>Leerdoelen</h2>
          <p>De student kan:</p>
          <ul>
            {p.leerdoelen.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </section>

        <section className="site-card">
          <h2>Verloop</h2>
          <div className="fase-kaarten">
            {p.verloop.map((row, i) => (
              <article key={row.fase} className="fase-kaart">
                <img src={imageUrl(row.beeld)} alt={FASE_ALT[i + 1]} loading="lazy" />
                <p className="model">{row.model}</p>
                <h3>{row.fase}</h3>
                <p>{row.zin}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="site-card">
          <h2>Rol van de gespreksleider</h2>
          <p>{p.gespreksleider}</p>
        </section>

        <section className="site-card">
          <h2>Veiligheid</h2>
          <p>{p.veiligheidIntro}</p>
          <p>
            <strong>Inhoudswaarschuwing:</strong> {p.inhoudswaarschuwing}
          </p>
          <h3>{p.veiligheidsafspraken.titel}</h3>
          <ul>
            {p.veiligheidsafspraken.stoplicht.map((s) => (
              <li key={s.kleur}>
                <strong>{s.label.endsWith('?') ? s.label : `${s.label}:`}</strong> {s.tekst}
              </li>
            ))}
            <li>
              <strong>{p.veiligheidsafspraken.lookDown.label}:</strong> {p.veiligheidsafspraken.lookDown.tekst}
            </li>
          </ul>
          <p>{p.veiligheidsafspraken.herkomst}</p>
        </section>

        <section className="site-card">
          <h2>Downloads</h2>
          {downloadGroups.map((group) => (
            <div key={group.titel} style={{ marginTop: '1rem' }}>
              <h3>{group.titel}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item.href}>
                    <a href={resolveDownloadHref(item.href)}>
                      {item.label} — {item.type} · {item.size}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="site-card">
          <h2>Sessie-app</h2>
          <p>{p.sessieApp}</p>
          <a className="site-cta" href="/ark/sessie" target="_blank" rel="noopener noreferrer">
            Start de sessie-app
          </a>
        </section>

        <section className="site-card">
          <h2>Verantwoording</h2>
          <p>{p.verantwoording.tekst}</p>
          <p>
            <a href={p.verantwoording.licentieUrl} target="_blank" rel="noopener noreferrer">
              CC BY-SA 4.0
            </a>
          </p>
          <p>{p.verantwoording.browserNote}</p>
        </section>

        <section className="site-card">
          <h2>Terugkoppeling</h2>
          <p>
            {p.terugkoppeling}{' '}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        </section>
      </main>
    </div>
  )
}