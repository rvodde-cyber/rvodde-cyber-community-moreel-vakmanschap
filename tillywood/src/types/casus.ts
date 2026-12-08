export type StapSleutel = 'zien' | 'voelen' | 'wegen' | 'handelen' | 'volhouden'
export type InvoerType = 'tekst' | 'labels' | 'keuze'
export type Variant = 'standaard' | 'eindejaar'
export type Fase = 'intro' | 'werkkaart' | 'tafel' | 'reveal' | 'klaar'

export interface Stap {
  sleutel: StapSleutel
  vraag: string
  invoertype: InvoerType
  labels?: string[]
  opties?: string[]
  /** Optionele aanwijzing onder de vraag (bijv. Wegen/Handelen). */
  aanwijzing?: string
  /** Genummerde invulrijen (afdeling + gevolgen) in plaats van één toelichtingsveld. */
  rijen?: { aantal: number; labelEen: string; labelTwee: string }
}

export interface BeeldMeta {
  url?: string
  firefly_prompt?: string
  alt: string
}

export interface Deel {
  sleutel: string
  volgnr: number
  titel: string
  beeld: BeeldMeta
  verhaal: string
  rol: string
  werkkaart: Stap[]
  reveal?: string
  drukscenario?: string
  /** Korte scène + besluitvraag na het vastleggen (standaardversie). */
  jaarvergadering?: { titel: string; scene: string; vraag: string }
  is_proloog: boolean
}

export interface Epiloog {
  tekst: string
  bronnen: string[]
}

export interface Casus {
  id: string
  titel: string
  ondertitel: string
  taal: string
  organisatie: {
    naam: string
    kernwaarde: string
    beschrijving: string
  }
  ankerpersonages: Array<{
    naam: string
    rol: string
    type: 'kompas' | 'tegenkracht'
  }>
  delen: Deel[]
  epiloog: Epiloog
}

export interface StapAntwoord {
  waarde: string
  labels?: string[]
  keuze?: string
  motivatie?: string
  rijen?: Array<{ een: string; twee: string }>
  vergrendeld: boolean
}

export interface DeelVoortgang {
  fase: Fase
  huidigeStap: StapSleutel | null
  stapAntwoorden: Partial<Record<StapSleutel, StapAntwoord>>
  gecommit: boolean
  tafelnotitie?: string
}

export interface SessieState {
  versie: 1
  casusId: string
  variant: Variant
  teamnaam: string
  gestartOp: string
  bijgewerktOp: string
  huidigDeelVolgnr: number
  delen: Record<number, DeelVoortgang>
  afgerond: boolean
}

export interface EindejaarDeel {
  sleutel: string
  titel: string
  eindejaar: {
    beeld: BeeldMeta
    scene_titel?: string
    scene?: string
    tafelvraag?: string
  }
}

export interface EindejaarContent {
  casus_id: string
  variant: string
  versie: string
  delen: EindejaarDeel[]
}