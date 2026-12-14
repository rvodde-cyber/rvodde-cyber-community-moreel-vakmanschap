import { MV_ID, WERKVORM_VOLUIT } from '../config'
import { werkvormPagina as p } from '../data/werkvormPagina'
import { imageUrl } from '../lib/content'

const HOME = 'https://moreelvakmanschap.nl'
const CONTACT = 'https://moreelvakmanschap.nl/contact'

function downloadFiles(): { name: string; href: string }[] {
  const base = `/downloads/werkbladen/${MV_ID}/`
  const names = [
    'ARK_Printset_Studenten_v5.2.pdf',
    'ARK_Printset_Docent_v5.2.pdf',
    'ARK_Werkblad1_DeLaatstePoort_studentenversie.docx',
    'ARK_Werkblad1_DeLaatstePoort_studentenversie.pdf',
    'ARK_Werkblad2_Drukverlies_studentenversie.docx',
    'ARK_Werkblad2_Drukverlies_studentenversie.pdf',
    'ARK_Werkblad3_HetGewichtVanNamen_studentenversie.docx',
    'ARK_Werkblad3_HetGewichtVanNamen_studentenversie.pdf',
    'ARK_Werkblad4_DeFoundersSelectie_studentenversie.docx',
    'ARK_Werkblad4_DeFoundersSelectie_studentenversie.pdf',
    'ARK_Werkbladen_1-4_studentenversie.docx',
    'ARK_Werkbladen_1-4_studentenversie.pdf',
    'ARK_Werkbladen_1-4_docentenversie.docx',
    'ARK_Werkbladen_1-4_docentenversie.pdf',
    'ARK_Docentenhandleiding.docx',
    'ARK_Docentenhandleiding.pdf',
  ]
  return names.map((name) => ({ name, href: base + name }))
}

export function WerkvormPage() {
  const downloads = downloadFiles()

  return (
    <div className="site-root">
      <header className="site-header">
        <a href={HOME}>← Moreel Vakmanschap</a>
        <span>{WERKVORM_VOLUIT}</span>
      </header>
      <main className="site-main">
        <section className="site-hero">
          <img src={imageUrl('fase-1.jpg')} alt="" width={1600} height={900} />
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
            {p.verloop.map((row) => (
              <article key={row.fase} className="fase-kaart">
                <img src={imageUrl(row.beeld)} alt="" loading="lazy" />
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
        </section>

        <section className="site-card">
          <h2>Downloads</h2>
          <ul>
            {p.downloadsIntro.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <ul style={{ marginTop: '1rem' }}>
            {downloads.map((f) => (
              <li key={f.name}>
                <a href={f.href}>{f.name}</a>
              </li>
            ))}
          </ul>
        </section>

        <section className="site-card">
          <h2>Sessie-app</h2>
          <p>{p.sessieApp}</p>
          <a className="site-cta" href="sessie" target="_blank" rel="noopener noreferrer">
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
            <a href={CONTACT} target="_blank" rel="noopener noreferrer">
              Contactformulier
            </a>
          </p>
        </section>
      </main>
    </div>
  )
}