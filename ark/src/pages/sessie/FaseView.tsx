import { FASE_ALT } from '../../config'
import { ArkTerminal } from '../../components/ArkTerminal'
import { content, getFase, imageUrl } from '../../lib/content'
import type { Fase, FasePanel, SessiePersist, TeamConfig } from '../../types/ark'
import { emptyTeamConfig } from '../../lib/storage'

type Props = {
  fase: Fase
  panel: FasePanel
  sessie: SessiePersist
  sfeerAan: boolean
  teamConfig: (i: number) => TeamConfig
  updateTeamConfig: (i: number, c: TeamConfig) => void
  moveWaarde: (team: number, from: number, dir: -1 | 1) => void
  terugleesTeamIndex: number
  brillenHighlight: string[]
  escalatieIdx: number | null
  onTrekEscalatie: () => void
  stilteProgress: number
  stilteDone: boolean
  onSkipStilte: () => void
  onEpiloog: () => void
  epiloogGetoond: boolean
}

export function FaseView(props: Props) {
  const { fase, panel } = props
  const alt = FASE_ALT[fase.nummer] ?? ''

  if (panel === 'verhaalBeeld') {
    return (
      <div className="sessie-panel">
        <img className="sessie-beeld" src={imageUrl(fase.beeld)} alt={alt} />
        {fase.verhaal.map((p) => (
          <p key={p.slice(0, 32)}>{p}</p>
        ))}
      </div>
    )
  }
  if (panel === 'verhaalStem') {
    return (
      <div className="sessie-panel">
        {fase.systeemStem && (
          <ArkTerminal text={fase.systeemStem.join(' ')} sfeerAan={props.sfeerAan} />
        )}
        {fase.sfeer?.map((s) => (
          <p key={s} className="sessie-muted">
            {s}
          </p>
        ))}
      </div>
    )
  }
  if (panel === 'verhaalSlot') {
    const hasSlot =
      (fase.verhaalVervolg && fase.verhaalVervolg.length > 0) ||
      (fase.verhaalSlot && fase.verhaalSlot.length > 0) ||
      fase.verhaalKlok ||
      fase.label
    if (!hasSlot) {
      return <p className="sessie-muted">Geen aanvullend verhaal op dit scherm.</p>
    }
    return (
      <div className="sessie-panel">
        {fase.verhaalVervolg?.map((p) => (
          <p key={p.slice(0, 32)}>{p}</p>
        ))}
        {fase.verhaalSlot?.map((p) => (
          <p key={p}>{p}</p>
        ))}
        {fase.verhaalKlok && (
          <p>
            {fase.verhaalKlok.label}: {fase.verhaalKlok.uren} uur
          </p>
        )}
        {fase.label && <p>{fase.label}</p>}
      </div>
    )
  }
  if (panel === 'kandidaten' && fase.kandidaten?.length) {
    return (
      <div className="sessie-panel">
        <p>{fase.kandidatenIntro}</p>
        <div className="kandidaten-grid">
          {fase.kandidaten.map((k) => (
            <KandidaatCard key={k.nr} k={k} />
          ))}
        </div>
        {'mensenGeenDossiers' in fase && fase.mensenGeenDossiers && (
          <p className="sessie-muted">{fase.mensenGeenDossiers}</p>
        )}
      </div>
    )
  }
  if (panel === 'configuratie' && fase.configuratie) {
    return (
      <ConfigPanel
        titel={fase.configuratie.titel}
        uitleg={fase.configuratie.uitleg}
        sessie={props.sessie}
        teamConfig={props.teamConfig}
        updateTeamConfig={props.updateTeamConfig}
        moveWaarde={props.moveWaarde}
      />
    )
  }
  if (panel === 'teruglees' && fase.terugleesbeurt) {
    const team = props.terugleesTeamIndex
    const cfg = props.teamConfig(team).waarden
    const stem = fase.terugleesbeurt.systeemStem
      .replace('{w1}', (cfg[0]?.tekst || '…').toUpperCase())
      .replace('{w2}', (cfg[1]?.tekst || '…').toUpperCase())
      .replace('{w3}', (cfg[2]?.tekst || '…').toUpperCase())
    return (
      <div className="sessie-panel">
        <p>{fase.terugleesbeurt.intro}</p>
        <p>
          <strong>{props.sessie.teamNames[team] ?? `Team ${team + 1}`}</strong>
        </p>
        <ArkTerminal text={stem} sfeerAan={props.sfeerAan} />
      </div>
    )
  }
  if (panel === 'stilte' && fase.stilte) {
    return (
      <div className="sessie-panel">
        <p>{fase.stilte.tekst}</p>
        <div className="stilte-balk" aria-hidden="true">
          <span style={{ width: `${props.stilteProgress}%` }} />
        </div>
        {!props.stilteDone && (
          <button type="button" className="btn-nav" onClick={props.onSkipStilte}>
            Overslaan
          </button>
        )}
      </div>
    )
  }
  if (panel === 'opdracht') {
    return (
      <OpdrachtPanel fase={fase} escalatieIdx={props.escalatieIdx} onTrekEscalatie={props.onTrekEscalatie} />
    )
  }
  if (panel === 'ethischeKern' && fase.ethischeKern) {
    const ek = fase.ethischeKern
    return (
      <div className="sessie-panel">
        {'tekst' in ek && ek.tekst && <p>{ek.tekst}</p>}
        {'vragen' in ek &&
          ek.vragen?.map((q) => (
            <p key={q}>{q}</p>
          ))}
        {'slot' in ek && ek.slot && <p>{ek.slot}</p>}
        <div className="brillen-highlight">
          {content.denkbrillen.map((b) => {
            const on = props.brillenHighlight.includes(b.kort)
            return (
              <span key={b.kort} className={on ? 'brillen-on' : 'brillen-off'}>
                {b.kort}
              </span>
            )
          })}
        </div>
      </div>
    )
  }
  if (panel === 'reflectie') {
    return (
      <ul className="sessie-panel">
        {fase.reflectievragen.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
    )
  }
  if (panel === 'epiloog' && fase.epiloog) {
    if (!props.epiloogGetoond) {
      return (
        <button type="button" className="btn-nav btn-nav-primary" onClick={props.onEpiloog}>
          Epiloog
        </button>
      )
    }
    return <p>{fase.epiloog.tekst}</p>
  }
  return null
}

function KandidaatCard({
  k,
}: {
  k: { nr: number; naam: string; rol?: string; beschrijving?: string; bijzonderheden?: string }
}) {
  return (
    <div className="kandidaat">
      <strong>
        {k.nr}. {k.naam}
      </strong>
      <div>{k.rol ?? k.beschrijving}</div>
      {k.bijzonderheden && <div>{k.bijzonderheden}</div>}
    </div>
  )
}

function ConfigPanel({
  titel,
  uitleg,
  sessie,
  teamConfig,
  updateTeamConfig,
  moveWaarde,
}: {
  titel: string
  uitleg: string
  sessie: SessiePersist
  teamConfig: (i: number) => TeamConfig
  updateTeamConfig: (i: number, c: TeamConfig) => void
  moveWaarde: (team: number, from: number, dir: -1 | 1) => void
}) {
  return (
    <div className="sessie-panel">
      <h2>{titel}</h2>
      <p>{uitleg}</p>
      {Array.from({ length: sessie.teamCount }, (_, ti) => (
        <ConfigTeam
          key={ti}
          name={sessie.teamNames[ti] ?? `Team ${ti + 1}`}
          cfg={teamConfig(ti)}
          onChange={(c) => updateTeamConfig(ti, c)}
          move={(from, dir) => moveWaarde(ti, from, dir)}
        />
      ))}
    </div>
  )
}

function ConfigTeam({
  name,
  cfg,
  onChange,
  move,
}: {
  name: string
  cfg: TeamConfig
  onChange: (c: TeamConfig) => void
  move: (from: number, dir: -1 | 1) => void
}) {
  return (
    <div className="config-team">
      <h3>{name}</h3>
      {cfg.waarden.map((w, wi) => (
        <div key={wi} className="config-row">
          <div>
            <button type="button" aria-label="Omhoog" onClick={() => move(wi, -1)}>
              ↑
            </button>
            <button type="button" aria-label="Omlaag" onClick={() => move(wi, 1)}>
              ↓
            </button>
            <span> Waarde {wi + 1}</span>
          </div>
          <input
            value={w.tekst}
            onChange={(ev) => {
              const waarden = [...cfg.waarden] as TeamConfig['waarden']
              waarden[wi] = { ...waarden[wi], tekst: ev.target.value }
              onChange({ waarden })
            }}
            placeholder="Waarde"
          />
          <textarea
            rows={2}
            value={w.waarom}
            onChange={(ev) => {
              const waarden = [...cfg.waarden] as TeamConfig['waarden']
              waarden[wi] = { ...waarden[wi], waarom: ev.target.value }
              onChange({ waarden })
            }}
            placeholder="In één zin: waarom"
          />
        </div>
      ))}
    </div>
  )
}

function OpdrachtPanel({
  fase,
  escalatieIdx,
  onTrekEscalatie,
}: {
  fase: NonNullable<ReturnType<typeof getFase>>
  escalatieIdx: number | null
  onTrekEscalatie: () => void
}) {
  return (
    <div className="sessie-panel">
      {fase.opdracht?.map((p) => (
        <p key={p.slice(0, 30)}>{p}</p>
      ))}
      {fase.opdrachtLijst && (
        <ul>
          {fase.opdrachtLijst.map((li) => (
            <li key={li}>{li}</li>
          ))}
        </ul>
      )}
      {fase.opdrachtSlot && <p>{fase.opdrachtSlot}</p>}
      {fase.vastePlekken && <p>{fase.vastePlekken}</p>}
      {fase.nummer === 2 && fase.kandidaten && fase.kandidaten.length > 0 && (
        <>
          <div className="kandidaten-grid kandidaten-grid--2col">
            {fase.kandidaten.map((k) => (
              <KandidaatCard key={k.nr} k={k} />
            ))}
          </div>
          {'mensenGeenDossiers' in fase && fase.mensenGeenDossiers && (
            <p className="sessie-muted">{fase.mensenGeenDossiers}</p>
          )}
          <button type="button" className="btn-nav" onClick={onTrekEscalatie}>
            Trek escalatiekaart
          </button>
          {escalatieIdx != null && fase.escalatiekaarten && (
            <p className="sessie-terminal">{fase.escalatiekaarten[escalatieIdx]}</p>
          )}
        </>
      )}
    </div>
  )
}

export function DebriefView({
  sessie,
  onOpnieuw,
  onWissen,
  showWissenConfirm,
  setShowWissenConfirm,
}: {
  sessie: SessiePersist
  onOpnieuw: () => void
  onWissen: () => void
  showWissenConfirm: boolean
  setShowWissenConfirm: (v: boolean) => void
}) {
  return (
    <div className="sessie-panel">
      <h2>Nabespreking</h2>
      <p>{content.debrief.intro}</p>
      <div className="debrief-teams">
        {Array.from({ length: sessie.teamCount }, (_, i) => (
          <div key={i} className="config-team">
            <h3>{sessie.teamNames[i] ?? `Team ${i + 1}`}</h3>
            {(sessie.teamConfigs[i]?.waarden ?? emptyTeamConfig().waarden).map((w, wi) => (
              <p key={wi}>
                {wi + 1}. {w.tekst || '…'}
              </p>
            ))}
          </div>
        ))}
      </div>
      <p>
        <strong>{content.debrief.slotvraag}</strong>
      </p>
      <ul>
        {content.debrief.vragen.map((v) => (
          <li key={v}>{v}</li>
        ))}
      </ul>
      <p>{content.debrief.checkout}</p>
      <div className="debrief-actions">
        <button type="button" className="btn-nav" onClick={onOpnieuw}>
          Opnieuw beginnen
        </button>
        {!showWissenConfirm ? (
          <button type="button" className="btn-nav" onClick={() => setShowWissenConfirm(true)}>
            Sessie wissen
          </button>
        ) : (
          <div className="wissen-bevestig">
            <p>Alle teams, voortgang en instellingen worden gewist.</p>
            <button type="button" className="btn-nav btn-nav-primary" onClick={onWissen}>
              Ja, wis alles
            </button>
            <button type="button" className="btn-nav" onClick={() => setShowWissenConfirm(false)}>
              Annuleren
            </button>
          </div>
        )}
      </div>
    </div>
  )
}