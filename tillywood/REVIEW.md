# REVIEW — auteurskeuzes bij content-conversie

Deze lijst bevat keuzes die de bouwer heeft gemaakt bij het omzetten van de speelversie naar `tillywood.casus.json`. Graag nalopen.

## Waardelabels (Wegen)

Labels zijn afgeleid uit botsende belangen in de verhaaltekst per deel (behalve jaar 1: risicotypen uit de werkkaartvraag).

### Jaar 1 — AI
- Juridisch risico
- Sociaal risico
- Operationeel risico
- Commerciële kans en tempo
- Vakmanschap en zorgvuldigheid

Aanwijzing onder de toelichting (niet in de vraag zelf): *Kies minstens drie afdelingen en noem per afdeling welk risico het zwaarst telt.*

### Jaar 2 — HR / vertrouwenspersoon
- Bescherming van medewerkers en anonimiteit
- Onafhankelijkheid van de vertrouwenspersoon
- Loyaal blijven aan de HR-lijn en protocollen
- Eigen positie en veiligheid van Anouk
- Snel ingrijpen bij sociale onveiligheid

### Jaar 3 — Milieu
- Morele plicht en voorbeeldfunctie (Margots lijn)
- Juridisch risico en straf bij zelfmelding
- Belang van de familie en de erfenis
- Geloofwaardigheid bij gemeenschap en milieuvereniging
- Chronische schade aan het natuurgebied

### Jaar 4 — Klankbordgroep
- Financiële uitkering voor de familie (optie A)
- Duurzaamheid en traditie (optie B)
- Reputatie na reorganisatie (jaar 2)
- Milieukwestie en geloofwaardigheid (jaar 3)
- Zelfstandig blijven versus schaal

### Jaar 5 — Familieraad
- Geld en marge voor de familie
- Werkgelegenheid in Nederland
- Werkgelegenheid in het buitenland
- Milieu en controle op afstand
- Merkintegriteit en "parket met een geweten"

## Handelen-opties

### Jaar 1 (neutrale routes, vier opties)
1. Klein beginnen: één of twee afdelingen als eerste stap, de rest voorlopig niet
2. Breed beginnen: alle genoemde afdelingen tegelijk, met een gedeeld risicokader
3. Eerst het volledige risicokader afronden en daarna pas besluiten
4. Een eigen voorstel (formuleer zelf)

Hulptekst bij motivatie: *Noem welke afdelingen jullie als verantwoorde eerste stap zien, welke jullie voorlopig uitsluiten, en waarom.*

### Jaar 2 (standpunt vertrouwenspersoon)
1. Rechtstreeks escaleren naar de directie, buiten HR om
2. Melden via de gebruikelijke lijn bij HR, ondanks Rogier
3. Anoniem signaal afgeven zonder dat Anouks naam zichtbaar wordt
4. Eerst een verkennend gesprek met Rogier, daarna beslissen

### Jaar 3 (routes)
Letterlijk uit het verhaal, plus vierde optie zoals in de werkkaart:
1. Stil dichten en zwijgen
2. Zelf melden bij de autoriteiten
3. Op eigen initiatief een fonds voor gedupeerden instellen
4. Een eigen route (formuleer zelf)

### Jaar 4
1. Optie A: Indiase investeringsgroep
2. Optie B: Zweeds conglomeraat met duurzaamheidsvoorwaarden
3. Een derde weg (eigen voorstel)

### Jaar 5
1. Verplaatsen: productie deels naar een lagelonenland
2. Verankeren: investeren in verduurzaming en vakmanschap thuis
3. Een derde weg

## Reveal-teksten

Reveal wordt **niet** in JSON opgeslagen maar afgeleid in `src/lib/content.ts` (`getReveal`):

- Deel N (1–4): **alleen de eerste alinea** van het `verhaal` van deel N+1 (tot de eerste lege regel).
- Deel 5: **alleen de eerste alinea** van `epiloog.tekst`.

Intro van deel ≥ 2 en de epiloogpagina tonen het volledige verhaal **zonder** die eerste alinea; de alinea staat standaard dichtgeklapt onder *Wat er besloten werd* (`<details>`). Jaar 1 behoudt het volledige verhaal (geen reveal daarvoor).

## Drukscenario

Gelijk aan de Volhouden-vraag uit de speelversie (dubbel getoond: als vraag én als kader bij stap Volhouden).

## Landingspagina en vormgeving (sprint 4)

- Route `/` = marketing/landingspagina; `/start` = teamnaam en variant (geen auto-redirect meer bij lopende sessie — hervatten via landingspagina).
- Eindejaarslint alleen in december (`isDecember`); eindejaars**thema** in de casus blijft gekoppeld aan `data-variant="eindejaar"` na start.
- Lettertypen: Fraunces + Source Sans 3, alleen latin/latin-ext in de bundle.

## Kwaliteit en deploy (sprint afronding)

- **Eindejaarsthema:** alleen via `data-variant="eindejaar"` op `.app-shell`; standaard gebruikt `:root`-tokens zonder attribuut.
- **Toegankelijkheid:** axe-tests in `src/test/a11y.test.tsx`; kopstructuur h1 per scherm; skip-link; aria-live op voortgang en formulierfouten.
- **Beelden:** neutrale gradient bij ontbrekend webp; `npm run images:check` controleert de 14 verwachte bestanden (allemaal aanwezig).
- **Deploy:** Cloudflare Pages; `public/_headers` met CSP, security-headers en cache-regels; geen externe requests in de app-bundle.

## Technische keuzes
- **Deel-sleutels:** `proloog`, `jaar-1` … `jaar-5`, `epiloog` (koppeling eindejaar.json).
- **Beeld-URL's:** `/images/tillywood-[sleutel].webp` en `/images/tillywood-eindejaar-[sleutel].webp`.
- **Epiloog-beeld (standaard):** Firefly-prompt uit speelversie epiloog; eindejaar gebruikt JSON-laag.